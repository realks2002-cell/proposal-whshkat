#!/usr/bin/env python3
import json, os, glob, ssl, urllib.request, concurrent.futures
from urllib.parse import quote

SITE = "/Users/kenny/Desktop/Task/Proposal/wishket-portfolio-site"
SHOTS = os.path.join(SITE, "public", "shots")
PROJ = os.path.join(SITE, "lib", "projects.json")
RES = "/Users/kenny/Desktop/Task/Proposal/wishket-rescrape.json"

proj = json.load(open(PROJ))
res = json.load(open(RES))

# 기존 스크린샷 전부 삭제 후 재다운로드 (인덱스 정합성)
for f in glob.glob(os.path.join(SHOTS, "*.jpg")):
    os.remove(f)

jobs = []
for p in proj:
    r = res.get(p["id"])
    if not r or "error" in r:
        print("skip", p["id"], r.get("error") if r else "missing")
        continue
    p["content"] = r["content"]
    imgs = []
    for i, im in enumerate(r["images"]):
        fn = f"shot-{p['id']}-{i}.jpg"
        imgs.append({"src": "/shots/" + fn, "caption": im.get("caption", "")})
        jobs.append((im["url"], os.path.join(SHOTS, fn)))
    p["images"] = imgs

def dl(a):
    url, path = a
    url = quote(url, safe="%/:=&?~#+!$,;'@()*[]")
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=40, context=ssl.create_default_context()) as r:
            d = r.read()
        with open(path, "wb") as f:
            f.write(d)
        return ("ok", len(d))
    except Exception as e:
        return ("ERR " + str(e), 0)

print(f"이미지 {len(jobs)}개 다운로드...")
ok = err = 0
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
    for status, _ in ex.map(dl, jobs):
        if status.startswith("ERR"):
            err += 1; print("  ", status)
        else:
            ok += 1

json.dump(proj, open(PROJ, "w"), ensure_ascii=False, indent=2)
print(f"다운로드 ok {ok} / err {err}")
print(f"projects.json 갱신: {len(proj)}개")
for p in proj:
    print(f"  {p['id']} | img {len(p['images']):2d} | content {len(p['content']):4d}자")
