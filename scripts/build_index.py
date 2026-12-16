"""Build the published interactive page (index.html) from the untouched V2 attachment.

The original V2 attachment is preserved byte-for-byte at:
  StarGate-星门竞速-V2.html

The only change for index.html is additive <head> metadata (favicon,
description, Open Graph/Twitter cards). All game code and assets stay
byte-identical to the V2 attachment. The rebuild is hash-checked against
the original attachment.
"""
import hashlib
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "StarGate-星门竞速-V2.html"
DST = ROOT / "index.html"
ORIGINAL_SHA = "178674ddec5794faefa782fac510ad09ab38efab47d90cd55a49793b2d42869d"
SITE_URL = "https://nurburgring-zhang.github.io/stargate-hd-racing/"

FAVICON = (
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E"
    "%3Crect width='48' height='48' rx='10' fill='%2308141f'/%3E"
    "%3Cpath fill='%23ffbd60' d='M5 15 33 9l-10 8-9 2 17 2-16 17 8-12L2 22Z'/%3E"
    "%3Cpath fill='%23fff4d8' d='M27 20 46 9 28 39l8-18-10 5Z'/%3E%3C/svg%3E"
)

HEAD_EXTRA = f'''<meta name="description" content="星门竞速 · 世界巡回赛 V17（V2 版）：单文件 3D 竞速网页游戏。140 辆赛车、66 条赛道、分区车损与损伤影响操控、智能对手、摄影棚、涂装调校与赛季挑战，打开浏览器即可游玩。"/>
<link rel="icon" href="{FAVICON}"/>
<meta property="og:type" content="website"/>
<meta property="og:title" content="星门竞速 · 世界巡回赛 V17 | STARGATE"/>
<meta property="og:description" content="打开即玩的单文件 3D 竞速游戏 V2：140 辆赛车、66 条赛道、分区车损、智能对手、星门合拍与摄影棚。"/>
<meta property="og:url" content="{SITE_URL}"/>
<meta property="og:image" content="{SITE_URL}screenshots/cover.jpg"/>
<meta name="twitter:card" content="summary_large_image"/>
'''

REPLACEMENTS = [
    (
        "<title>星门竞速 · 世界巡回赛 V17 | STARGATE</title>\n",
        "<title>星门竞速 · 世界巡回赛 V17 | STARGATE</title>\n" + HEAD_EXTRA,
    ),
]


def main():
    out = Path(sys.argv[1]) if len(sys.argv) > 1 else DST
    raw = SRC.read_bytes()
    got = hashlib.sha256(raw).hexdigest()
    if got != ORIGINAL_SHA:
        raise SystemExit(f"source attachment hash mismatch: {got} != {ORIGINAL_SHA}")
    s = raw.decode("utf-8")
    for i, (a, b) in enumerate(REPLACEMENTS, 1):
        n = s.count(a)
        if n != 1:
            raise SystemExit(f"replacement #{i} count={n} (expected 1): {a[:80]!r}")
        s = s.replace(a, b)
    data = s.encode("utf-8")
    out.write_bytes(data)
    print(f"wrote {out} bytes={len(data)} sha256={hashlib.sha256(data).hexdigest()}")


if __name__ == "__main__":
    main()
