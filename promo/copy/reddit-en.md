# Reddit / Hacker News / Indie 社区发布包

> 发帖前先读目标 subreddit 的规则（例如 r/WebGames、r/racinggames、r/IndieGaming、r/ThreeJS、r/WebGL、r/SideProject）。Reddit 对纯链接贴和未披露的推广非常敏感：**必须选择 self/text post、明确说明你是开发者、直接放可玩链接而不是只放链接**。r/WebGames 通常允许直接链接；r/ThreeJS、r/WebGL 更喜欢技术细节。

## r/WebGames（标题 + 正文）

**Title:** STARGATE V19.13 — a single-file 3D racing game with 160 cars, 81 routes, and a 10-car armed combat mode [Three.js / WebGL, free, no login]

**Body:**
Hi r/WebGames — I'm the developer (Nurburgring). STARGATE V19.13 is out, and the whole game is still one self-contained HTML file (~35 MB, no external CDN, desktop + touch controls).

Play: https://nurburgring-zhang.github.io/stargate-hd-racing/ (GitHub Pages)
Mirror: https://www.modelscope.cn/studios/Nurburgring/stargate-hd-racing

There are two modes:
- **Career:** pure racing. 160 cars across 9 classes (street → Hypercar → prototypes → 2026 F1 → E1), 81 routes in 6 categories (circuits, rally stages, off-road, 3 endurance legends incl. Le Mans/Nordschleife/Isle of Man TT, raids, hillclimbs). 27 three-round cups, 243 track stars, 6 challenge types, split timing and highlight replays.
- **Hell:** 10 cars on track, you + 9 weaponised local AI. 22 weapons over 4 families, 3 hardpoints / 6 load points, 6 presets, 6 exclusive arenas. Score = race position points (25/20/16/13/10/8/6/4/2/1) + 5 per takedown. G is a 1.6 s guard with a 0.32 s perfect-parry window; shields regen slower while targeted.

Every car can be refined (Lv 0–5: +0.6% power, +0.18% grip & top speed per level). Driver Setup lets you tune steering speed/return, four tyre grip sliders, total grip and brake bias; it autosaves and applies to every car you drive.

One honest caveat: career and online have no weapons — Hell is its own mode against local AI, not online PvP. Mobile Chrome/Firefox on the GitHub Pages link gives touch controls (the ModelScope wrapper is desktop-framed on phones).

I'd love feedback on driving feel, difficulty balance and the Hell loadout balance. What would you try first?

## r/ThreeJS / r/WebGL（偏技术向）

**Title:** I shipped a 35 MB single-HTML Three.js racing game — V19.13 adds a 10-car weapons mode and a global handling/tuning system

**Body outline:**
- One self-contained HTML: inline code, models, textures, audio; 0 external requests during gameplay (verified anonymously; 0 page errors).
- 160 cars / 9 classes / 81 routes + 6 armed arenas; 10-car local-AI races; career and Hell both playable on desktop and mobile.
- What's new in V19.13: 22-weapon loadout system (3 hardpoints, 6 load points, 6 presets), 6 custom arenas, split timing + replay/moments, DRIVER SETUP (steering/tyre friction/grip/brake bias presets), full garage tuning UI.
- Playable: https://nurburgring-zhang.github.io/stargate-hd-racing/
- Code/readme/docs (one HTML + docs + media): https://github.com/Nurburgring-Zhang/stargate-hd-racing
- Feedback welcome on rendering/load performance and UI polish.

## Hacker News (Show HN)

**Title:** Show HN: STARGATE – a 35 MB single-HTML 3D racing game with 160 cars and armed combat

**First comment:**
Author here. STARGATE V19.13 is a browser racing game built as one self-contained HTML file (Three.js/WebGL, no external CDN). Career mode is pure racing across 81 routes and 9 car classes; Hell mode puts 10 cars on track with 22 weapons and a position + takedown scoring system. Every car is tunable (refinement + driver setup that applies across cars). Playable on desktop and phones: https://nurburgring-zhang.github.io/stargate-hd-racing/ — docs and media: https://github.com/Nurburgring-Zhang/stargate-hd-racing. Happy to answer questions about the build, rendering or game balance.

## 发帖纪律

- 每个社区只发一次，先参与再自荐；不要跨 subreddit 复制粘贴同一链接轰炸。
- 明确披露开发者身份；不购买投票、不用小号。
- 把「链接 + 可验证数据 + 邀请反馈」放一起；遇到批评先谢谢并记录 bug。
- 时区：r/WebGames 等欧美社区优先北京时间 21:00–24:00（美东上午）发布。
