# STARGATE V19.13 — 竞速生涯 + 地狱赛事

**Play now (free, no install):**
- GitHub Pages: https://nurburgring-zhang.github.io/stargate-hd-racing/
- ModelScope Studio: https://www.modelscope.cn/studios/Nurburgring/stargate-hd-racing
- Offline: download `index.html` from this release or the repository and open it in a modern desktop browser.

![STARGATE V19.13 – Career × Hell](https://raw.githubusercontent.com/Nurburgring-Zhang/stargate-hd-racing/main/promo/assets/cover-dual-1920x1080.jpg)

## 🎬 Main showcase video

[![主展示视频：地狱赛事越野狂战与武器展示（02:00，点击播放）](https://raw.githubusercontent.com/Nurburgring-Zhang/stargate-hd-racing/main/media/videos/posters/main-showcase-poster.jpg)](https://github.com/Nurburgring-Zhang/stargate-hd-racing/blob/main/media/videos/main-showcase.mp4)

▶ **[Watch the main showcase video — `main-showcase.mp4` (120.7 s, 960×544, H.264 + AAC, narrated subtitles & soundtrack)](https://github.com/Nurburgring-Zhang/stargate-hd-racing/blob/main/media/videos/main-showcase.mp4)** — also attached to this release and embedded prominently on the GitHub, ModelScope and Hugging Face project pages.

> Note: this user-provided showcase film is stored unchanged (29,084,709 bytes, SHA-256 `9AB8A1BFF831B862648BBABF00E0AB45211DD6143CF106298EC2E33D511CC7FF`). Its narration quotes earlier-version figures ("140 cars / 80+ tracks"); the current V19.13 build actually has **160 cars / 9 classes and 81 regular routes + 6 Hell arenas** — see the docs, 36 screenshots and the three V19.13 gameplay clips for current footage.

## What's new in V19.13

### Two ways to race
- **Career — pure racing.** 160 cars across 9 classes (Amateur, Expert, Top, Pro, Master, Hypercar, Prototype, 2026 F1, E1), 81 routes in 6 categories (18 circuit races, 18 rally stages, 18 off-road circuits, 3 endurance legends — Le Mans, Nordschleife, Isle of Man TT — 12 raids, 12 hillclimbs). 27 three-round championship cups, 243 track stars, 6 challenge types including the new Star Gate Beat, a 24-stage off-road expedition, custom races with 1–20 laps. No car-to-car weapons in career.
- **Hell — 10-car armed racing.** You + 9 weaponised local AI rivals on 6 exclusive arenas (Night Harbor, Ember Canyon, Ice Ridge, Jade Vortex, Frostleaf Ridge, Skyrift) or any regular route. 22 weapons in 4 families, 3 hardpoints, 6 load points, 6 quick presets, per-car weapon liveries. Score = 25/20/16/13/10/8/6/4/2/1 by race position + 5 per takedown; ties go to the better finisher; results lock when you cross the line; destroyed cars reset on-route with brief protection; separate records. Normal and online modes stay weapon-free.

### Tune every car, shape every input
- Refinement Lv 0–5 per car: +0.6% power, +0.18% grip & top speed per level; separate car proficiency Lv 0–10.
- **DRIVER SETUP:** Standard / Agile Entry / Stable Cruise / Controllable Oversteer presets, plus steering turn-in (120–600 ms), return speed (100–440 ms), four tyre grip sliders (front/rear × longitudinal/lateral, 60–140%), total grip and brake bias. Autosaves and applies to every car you drive.

### V19.13 extras
- Split timing, personal bests, highlight moments and combat replay ("分段计时与精彩回放").
- 22 weapons with stat readouts, damage/defense indicators and attack prompts for Hell mode.
- Touch controls for mobile portrait play.

## Verified in this build
- Source / repo / GitHub Pages / ModelScope host: 35,221,504 bytes, SHA-256 `9b8fa79c5dcedc849ae2f031a986cb9aa7354cb81aad4af4b067f90d7cdbf745`.
- Anonymous Firefox/WebGL2 end-to-end checks passed on GitHub Pages and ModelScope (career start, accelerate, nitro, Esc pause; Hell loadout UI, machine-gun takedowns `击毁 3 (+15)`, Q swap to rockets, G guard `减伤 80%` / `完美格挡窗口 · 1.3 s`; 0 page errors).
- GitHub Pages mobile 390×844 touch: no horizontal overflow, touch throttle reached 49 km/h, Hell touch controls present, 0 page errors.

## Media & docs
- 36 curated screenshots: `media/screenshots/`
- Main showcase video (user-provided, 120.7 s with narration): `media/videos/main-showcase.mp4`
- 3 gameplay clips (1280×720 / 30 fps, H.264): `media/videos/`
- 43 s trailer with original synth soundtrack: `promo/assets/trailer-stargate-v19.13-720p.mp4`
- Full gameplay & rules: `docs/GAMEPLAY.md`
- Verification log: `docs/VERIFICATION.md`
- Campaign kit & copy: `promo/`

## Notes
- STARGATE is a fictional racing game. Vehicle names/styling references describe design inspiration only; appearances are game designs and specifications follow the game's own settings. Not affiliated with or endorsed by any manufacturer.
- Some route data © OpenStreetMap contributors (ODbL 1.0); GP data Tomislav Bacinger.
- Hell opponents are local AI; online play does not enable weapons.
- Known platform limitation: ModelScope's Studio wrapper uses a fixed desktop iframe on simulated narrow screens (1276×756, coarse pointer off, touch controls hidden). For phone play, use the GitHub Pages standalone page.
