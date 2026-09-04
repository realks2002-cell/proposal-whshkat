"""
공사장 비산먼지 모니터링 — 수집기
  측정 → 로컬 저장 → 서버 전송.  전송 실패해도 값을 잃지 않는다.
  윈도우(개발) · 라즈베리파이(운영) 공용.

  실행:  python collector.py            (config.ini 사용)
         python collector.py --once     (1회 측정 후 종료, 배선 확인용)
"""
import argparse, configparser, json, sqlite3, sys, threading, time, urllib.error, urllib.request
from datetime import datetime, timezone

try:
    import serial
    from serial.tools import list_ports
except ImportError:
    sys.exit("pyserial이 없습니다.  pip install pyserial")

if sys.platform == "win32":
    try: sys.stdout.reconfigure(encoding="utf-8")
    except Exception: pass

BAUD, FRAME, HEAD = 9600, 32, b"\x42\x4d"
FIELDS = [("pm1_0_cf",4),("pm2_5_cf",6),("pm10_cf",8),
          ("pm1_0",10),("pm2_5",12),("pm10",14),
          ("n0_3",16),("n0_5",18),("n1_0",20),("n2_5",22),("n5_0",24),("n10",26)]


def log(*a):
    print(f"[{datetime.now():%H:%M:%S}]", *a, flush=True)


# ── 센서 ──────────────────────────────────────────────
def parse(buf):
    if len(buf) != FRAME or buf[:2] != HEAD: return None
    if sum(buf[:30]) != int.from_bytes(buf[30:32], "big"): return None
    return {k: int.from_bytes(buf[o:o+2], "big") for k, o in FIELDS}


def read_frame(ser):
    pending = b""
    while True:
        b, pending = (pending, b"") if pending else (ser.read(1), b"")
        if not b: return None
        if b != HEAD[0:1]: continue
        b2 = ser.read(1)
        if not b2: return None
        if b2 != HEAD[1:2]:
            pending = b2       # 다음 헤더의 시작일 수 있으므로 버리지 않는다
            continue
        rest = ser.read(FRAME - 2)
        if len(rest) < FRAME - 2: return None
        return parse(HEAD + rest)


def find_port():
    for dev in [p.device for p in list_ports.comports()]:
        try:
            with serial.Serial(dev, BAUD, timeout=2) as s:
                s.reset_input_buffer()
                for _ in range(3):
                    if read_frame(s): return dev
        except Exception:
            continue
    return None


def read_th():
    """온습도 — 라즈베리파이에서만 동작. 없으면 None."""
    try:
        import board, adafruit_bme280.basic as bme280   # noqa
        s = bme280.Adafruit_BME280_I2C(board.I2C())
        return round(s.temperature, 1), round(s.relative_humidity, 1)
    except Exception:
        return None, None


# ── 로컬 버퍼 ─────────────────────────────────────────
class Buffer:
    """측정 즉시 여기에 먼저 쓴다. 전송 성공한 것만 sent=1."""

    def __init__(self, path):
        self.db = sqlite3.connect(path, check_same_thread=False)
        self.lock = threading.Lock()
        self.db.execute("""create table if not exists q(
            t text primary key, payload text not null, sent int not null default 0)""")
        self.db.execute("create index if not exists i_sent on q(sent, t)")
        self.db.commit()

    def save(self, t, row):
        with self.lock:
            self.db.execute("insert or ignore into q(t,payload) values(?,?)",
                            (t, json.dumps(row, separators=(",", ":"))))
            self.db.commit()

    def unsent(self, limit):
        with self.lock:
            return self.db.execute(
                "select t,payload from q where sent=0 order by t limit ?", (limit,)).fetchall()

    def mark(self, ts):
        with self.lock:
            self.db.executemany("update q set sent=1 where t=?", [(t,) for t in ts])
            self.db.commit()

    def stats(self):
        with self.lock:
            n, = self.db.execute("select count(*) from q where sent=0").fetchone()
            return n

    def purge(self, days):
        with self.lock:
            self.db.execute("delete from q where sent=1 and t < datetime('now', ?)",
                            (f"-{days} days",))
            self.db.commit()


# ── 전송 ──────────────────────────────────────────────
class Uploader(threading.Thread):
    """백그라운드로 미전송분을 밀어 넣는다. 실패하면 그냥 다음 주기에 재시도."""

    def __init__(self, cfg, buf):
        super().__init__(daemon=True)
        self.buf, self.stop = buf, threading.Event()
        self.url = f"{cfg['server']['url'].rstrip('/')}/rest/v1/rpc/ingest"
        self.key = cfg["server"]["anon_key"]
        self.dev, self.dkey = cfg["device"]["id"], cfg["device"]["key"]
        self.batch = cfg.getint("server", "batch")
        self.every = cfg.getint("server", "flush")
        self.timeout = cfg.getint("server", "timeout")
        self.enabled = bool(cfg["server"]["url"] and self.key)

    def post(self, rows):
        body = json.dumps({"p_device": self.dev, "p_key": self.dkey,
                           "p_rows": [json.loads(p) for _, p in rows]}).encode()
        req = urllib.request.Request(self.url, data=body, method="POST", headers={
            "Content-Type": "application/json",
            "apikey": self.key, "Authorization": f"Bearer {self.key}"})
        with urllib.request.urlopen(req, timeout=self.timeout) as r:
            return r.status == 200

    def run(self):
        if not self.enabled:
            log("서버 설정이 비어 있어 전송을 건너뜁니다 (로컬 저장만)")
            return
        while not self.stop.wait(self.every):
            try:
                rows = self.buf.unsent(self.batch)
                if not rows:
                    continue
                if self.post(rows):
                    self.buf.mark([t for t, _ in rows])
                    log(f"전송 {len(rows)}건 · 대기 {self.buf.stats()}건")
            except urllib.error.HTTPError as e:
                log(f"전송 실패 HTTP {e.code} — 버퍼에 보관, 재시도합니다")
            except Exception as e:
                log(f"전송 실패 ({type(e).__name__}) — 버퍼에 보관, 재시도합니다")


# ── 메인 ──────────────────────────────────────────────
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--config", default="config.ini")
    ap.add_argument("--once", action="store_true", help="1회 측정 후 종료 (배선 확인용)")
    args = ap.parse_args()

    cfg = configparser.ConfigParser(inline_comment_prefixes=(";", "#"))
    if not cfg.read(args.config, encoding="utf-8"):
        sys.exit(f"설정 파일을 찾을 수 없습니다: {args.config}")

    port = cfg["serial"]["port"].strip() or find_port()
    if not port:
        sys.exit("센서를 찾지 못했습니다.\n"
                 " · 어댑터가 USB에 꽂혀 있는지\n"
                 " · TX↔RX 를 엇갈리게 연결했는지\n"
                 " · 어댑터 전압이 3.3V 인지 확인하세요.")
    log(f"포트 {port} · 장치 {cfg['device']['id']}")

    ser = serial.Serial(port, BAUD, timeout=3)
    buf = Buffer(cfg["buffer"]["path"])

    if args.once:
        d = read_frame(ser)
        t, h = read_th()
        log("측정:", d, f"온도 {t} 습도 {h}")
        return

    warm = cfg.getint("serial", "warmup")
    if warm:
        log(f"워밍업 {warm}초")
        time.sleep(warm)

    up = Uploader(cfg, buf)
    up.start()

    interval = cfg.getint("device", "interval")
    ok = bad = 0
    log(f"수집 시작 · 주기 {interval}초 (Ctrl+C 종료)")
    try:
        while True:
            cycle = time.time()
            d = read_frame(ser)
            if not d:
                bad += 1
                time.sleep(1)
                continue
            ok += 1
            t, h = read_th()
            row = {"t": datetime.now(timezone.utc).isoformat(timespec="seconds"),
                   **d, "temp": t, "humid": h}
            buf.save(row["t"], row)          # ← 보내기 전에 먼저 저장한다

            log(f"PM1.0 {d['pm1_0']:3d}  PM2.5 {d['pm2_5']:3d}  PM10 {d['pm10']:3d} ㎍/m³"
                + (f"  {t}℃ {h}%" if t is not None else "")
                + f"   대기 {buf.stats()}건")

            if ok % 360 == 0:
                buf.purge(cfg.getint("buffer", "keep_days"))
            time.sleep(max(0, interval - (time.time() - cycle)))
    except KeyboardInterrupt:
        pass
    finally:
        up.stop.set()
        ser.close()
        log(f"종료 — 측정 {ok}건 / 수신오류 {bad}건 / 미전송 {buf.stats()}건")


if __name__ == "__main__":
    main()
