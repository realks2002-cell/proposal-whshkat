#!/usr/bin/env python3
import json, os, re, urllib.request, concurrent.futures, ssl

SRC = "/Users/kenny/Desktop/Task/Proposal/wishket-portfolios.json"
SITE = "/Users/kenny/Desktop/Task/Proposal/wishket-portfolio-site"
SHOTS = os.path.join(SITE, "public", "shots")
os.makedirs(SHOTS, exist_ok=True)

raw = json.load(open(SRC))

CAPSRC = "/Users/kenny/Desktop/Task/Proposal/portfolio-captions.json"
cap_map = {}
try:
    caps = json.load(open(CAPSRC))
    for pid, pairs in caps.items():
        cap_map[pid] = {pr["src"]: pr.get("caption", "") for pr in pairs if "src" in pr}
except FileNotFoundError:
    pass

WORK = ["개발", "디자인", "기획", "제작"]
PLAT = ["웹", "안드로이드", "iOS", "PC프로그램", "임베디드", "기타"]

def clean_title(t):
    t = re.sub(r"클립보드에 복사되었습니다\.?$", "", t).strip()
    return t

def parse_meta(meta):
    # meta = "{workscope}{platform}{field}" with ' · ' between same-group tokens,
    # but no separator across groups (textContent concatenation).
    parts = meta.split(" · ")
    work, plat = [], []
    field_str = ""
    plat_sorted = sorted(PLAT, key=len, reverse=True)
    for part in parts:
        s = part
        # strip leading workscope tokens
        while True:
            t = next((w for w in WORK if s.startswith(w)), None)
            if not t:
                break
            work.append(t)
            s = s[len(t):]
        # strip ONE platform token (longest match), remainder is field
        t = next((p for p in plat_sorted if s.startswith(p)), None)
        if t:
            plat.append(t)
            s = s[len(t):]
        if s.strip():
            field_str = s.strip()
    fields = [f.strip() for f in re.split(r"[,]", field_str) if f.strip()]
    return {
        "workscope": list(dict.fromkeys(work)),
        "platforms": list(dict.fromkeys(plat)),
        "fields": fields,
    }

def extract_rate(p):
    return "100%" if "100%" in p.get("rate", "") else (p.get("rate", "").strip()[:6])

def clean_content(c):
    # normalize: drop the long rate disclaimer if leaked, collapse 3+ newlines
    c = re.sub(r"\n{3,}", "\n\n", c).strip()
    return c

def download(args):
    url, path = args
    if os.path.exists(path) and os.path.getsize(path) > 1000:
        return (path, "skip")
    try:
        ctx = ssl.create_default_context()
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, context=ctx, timeout=30) as r:
            data = r.read()
        with open(path, "wb") as f:
            f.write(data)
        return (path, "ok %d" % len(data))
    except Exception as e:
        return (path, "ERR %s" % e)

projects = []
jobs = []
for p in raw:
    if "error" in p:
        continue
    pid = p["id"]
    meta = parse_meta(p.get("meta", ""))
    imgs = []
    pcaps = cap_map.get(pid, {})
    for i, url in enumerate(p.get("images", [])):
        fname = f"shot-{pid}-{i}.jpg"
        imgs.append({"src": "/shots/" + fname, "caption": pcaps.get(url, "")})
        jobs.append((url, os.path.join(SHOTS, fname)))
    projects.append({
        "id": pid,
        "title": clean_title(p.get("title", "")),
        "workscope": meta["workscope"],
        "platforms": meta["platforms"],
        "fields": meta["fields"],
        "period": p.get("period", "").strip(),
        "rate": extract_rate(p),
        "client": p.get("client", "").strip(),
        "role": p.get("role", "").strip(),
        "tech": p.get("tech", []),
        "resultUrl": p.get("resultUrl", "").strip(),
        "images": imgs,
        "content": clean_content(p.get("content", "")),
    })

# download images in parallel
print(f"이미지 {len(jobs)}개 다운로드 중...")
ok = err = 0
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
    for path, status in ex.map(download, jobs):
        if status.startswith("ERR"):
            err += 1; print("  ", os.path.basename(path), status)
        else:
            ok += 1
print(f"다운로드: 성공 {ok} / 실패 {err}")

out = os.path.join(SITE, "lib", "projects.json")
json.dump(projects, open(out, "w"), ensure_ascii=False, indent=2)
print(f"projects.json 저장: {len(projects)}개")

# 요약 출력
for p in projects:
    print(f"  {p['id']} | {p['title'][:40]:40s} | {'/'.join(p['platforms']) or '-':12s} | {','.join(p['fields'][:2])[:30]} | img {len(p['images'])}")
