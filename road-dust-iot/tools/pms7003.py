"""
PMS7003 미세먼지 센서 읽기
- 윈도우(COM)·라즈베리파이(/dev/serial0) 공용
- 실행: python pms7003.py            (포트 자동 탐색)
        python pms7003.py COM3       (포트 지정)
"""
import sys, csv, time, argparse
from datetime import datetime

try:
    import serial
    from serial.tools import list_ports
except ImportError:
    sys.exit("pyserial이 없습니다.  pip install pyserial  을 먼저 실행하세요.")

if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass

BAUD = 9600
FRAME_LEN = 32
HEAD = b"\x42\x4d"
WARMUP_SEC = 30

# (라벨, 시작 바이트 오프셋) — 헤더 4바이트 이후 13개 워드
FIELDS = [
    ("pm1_0_cf", 4), ("pm2_5_cf", 6), ("pm10_cf", 8),
    ("pm1_0", 10), ("pm2_5", 12), ("pm10", 14),
    ("n0_3", 16), ("n0_5", 18), ("n1_0", 20),
    ("n2_5", 22), ("n5_0", 24), ("n10", 26),
]

GRADE_PM25 = [(15, "좋음"), (35, "보통"), (75, "나쁨")]
GRADE_PM10 = [(30, "좋음"), (80, "보통"), (150, "나쁨")]


def grade(value, table):
    for limit, name in table:
        if value <= limit:
            return name
    return "매우나쁨"


def parse(buf):
    """32바이트 프레임 → dict. 체크섬 실패 시 None"""
    if len(buf) != FRAME_LEN or buf[0:2] != HEAD:
        return None
    if sum(buf[:30]) != int.from_bytes(buf[30:32], "big"):
        return None
    return {k: int.from_bytes(buf[o:o + 2], "big") for k, o in FIELDS}


def read_frame(ser):
    """헤더를 찾아 동기화한 뒤 한 프레임을 읽는다"""
    pending = b""
    while True:
        b, pending = (pending, b"") if pending else (ser.read(1), b"")
        if not b:
            return None
        if b != HEAD[0:1]:
            continue
        b2 = ser.read(1)
        if not b2:
            return None
        if b2 != HEAD[1:2]:
            # 버리지 않는다 — 이 바이트가 다음 헤더의 시작일 수 있다
            pending = b2
            continue
        rest = ser.read(FRAME_LEN - 2)
        if len(rest) < FRAME_LEN - 2:
            return None
        return parse(HEAD + rest)


def find_port():
    """센서가 실제로 데이터를 보내는 포트를 찾는다"""
    cands = [p.device for p in list_ports.comports()]
    if not cands:
        return None
    print(f"포트 탐색 중… {', '.join(cands)}")
    for dev in cands:
        try:
            with serial.Serial(dev, BAUD, timeout=2) as ser:
                ser.reset_input_buffer()
                for _ in range(3):
                    if read_frame(ser):
                        print(f"  → {dev} 에서 센서 응답 확인")
                        return dev
        except Exception:
            continue
    return None


def main():
    ap = argparse.ArgumentParser(description="PMS7003 미세먼지 센서 읽기")
    ap.add_argument("port", nargs="?", help="시리얼 포트 (예: COM3, /dev/serial0)")
    ap.add_argument("--csv", default="pms7003_log.csv", help="저장 파일명")
    ap.add_argument("--interval", type=float, default=1.0, help="출력 간격(초)")
    ap.add_argument("--no-warmup", action="store_true", help="워밍업 대기 건너뛰기")
    args = ap.parse_args()

    port = args.port or find_port()
    if not port:
        sys.exit("센서를 찾지 못했습니다.\n"
                 " - 어댑터가 USB에 꽂혀 있는지\n"
                 " - 센서 배선(VCC/GND/TX↔RX)이 맞는지\n"
                 " - 어댑터 전압이 3.3V로 설정됐는지 확인하세요.")

    print(f"포트: {port} / 속도: {BAUD}bps")

    try:
        ser = serial.Serial(port, BAUD, timeout=3)
    except Exception as e:
        sys.exit(f"포트를 열 수 없습니다: {e}")

    if not args.no_warmup:
        print(f"워밍업 {WARMUP_SEC}초 — 팬이 돌며 값이 안정될 때까지 기다립니다.")
        for left in range(WARMUP_SEC, 0, -1):
            print(f"\r  {left:2d}초 남음", end="", flush=True)
            time.sleep(1)
        print("\r  완료          ")

    f = open(args.csv, "a", newline="", encoding="utf-8-sig")
    w = csv.writer(f)
    if f.tell() == 0:
        w.writerow(["측정시각"] + [k for k, _ in FIELDS])

    ok = bad = 0
    print("\n측정 시작 (Ctrl+C 로 종료)\n" + "-" * 58)
    try:
        while True:
            d = read_frame(ser)
            if not d:
                bad += 1
                print("체크섬/수신 오류 — 무시하고 계속")
                continue
            ok += 1
            now = datetime.now()
            w.writerow([now.strftime("%Y-%m-%d %H:%M:%S")] + [d[k] for k, _ in FIELDS])
            f.flush()

            print(f"[{now:%H:%M:%S}]  "
                  f"PM1.0 {d['pm1_0']:3d}   "
                  f"PM2.5 {d['pm2_5']:3d} {grade(d['pm2_5'], GRADE_PM25):4s}  "
                  f"PM10 {d['pm10']:3d} {grade(d['pm10'], GRADE_PM10):4s}  "
                  f"㎍/m³   입자 0.3㎛↑ {d['n0_3']:5d}개/0.1L")
            time.sleep(max(0, args.interval - 0.05))
    except KeyboardInterrupt:
        pass
    finally:
        ser.close(); f.close()
        total = ok + bad
        rate = (ok / total * 100) if total else 0
        print("-" * 58)
        print(f"정상 {ok}건 / 오류 {bad}건 (수신 성공률 {rate:.1f}%)")
        print(f"저장: {args.csv}")


if __name__ == "__main__":
    main()
