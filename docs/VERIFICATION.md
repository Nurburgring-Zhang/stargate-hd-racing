# V19.13 验证记录（2026-12-21）

所有结果均为本次实际运行所得；复跑脚本与原始 JSON 位于工作机 `D:\stargate-release-20261221\probe\` 与 `evidence\`（不随仓库分发，以免与媒体混淆）。

## 1. 文件身份

| 项目 | 值 |
| --- | --- |
| 源文件 | `StarGate-V19.13(竞速生涯+地狱赛事).html` |
| 大小 | 35,221,504 字节 |
| SHA-256 | `9b8fa79c5dcedc849ae2f031a986cb9aa7354cb81aad4af4b067f90d7cdbf745` |
| 仓库 `index.html` | 与源文件逐字节一致（复制后重新计算 SHA-256 相同） |
| GitHub `main` | 提交 `4fa3108c2cec4e340525c8014f4cd09fcc598f8b`（Release V19.13 career and hell racing with media） |
| GitHub Pages | 构建状态 `built`，匿名 HTTPS 拉取首页 35,221,504 B，SHA-256 一致 |
| ModelScope 创空间 | `Nurburgring/stargate-hd-racing`，`static`，`public`，状态 `Running`（`DeployedTime=1797794107`，2026-12-21 03:15 完成主展示视频改版）。项目主页 `/` 为 8,894 B 展示落地页（首屏自动播放主展示视频 + 「进入游戏」按钮）；原游戏文件 `/stargate-v19.13.html` 实测 35,221,504 B、SHA-256 与原件一致；`/main-showcase.mp4` 29,084,709 B、SHA-256 与用户源文件一致；`/main-showcase-poster.jpg` 149,501 B |
| ModelScope 网页提交 | `8fb163d9`（README + 10 张截图）→ `3f7b7dcb`（旧版直接托管 index.html）→ 主展示视频改版：上传 `main-showcase.mp4`、`main-showcase-poster.jpg`、README（部署 `DeployedTime=1797793588`），再上传展示落地页 `index.html` + `stargate-v19.13.html`（部署 `DeployedTime=1797794107`，03:15:35 Running） |
| GitHub Release | `v19.13`（2026-12-20T17:50:18Z 发布，后追加附件），现 13 个附件：离线 `index.html`、**主展示视频 `main-showcase.mp4` + 海报**、3 段 V19.13 实录、43.4 s 宣推成片、5 张宣推海报；链接 `https://github.com/Nurburgring-Zhang/stargate-hd-racing/releases/tag/v19.13` |
| Hugging Face Space | `Nurburgring/stargate-hd-racing`，`sdk: static`，public，API `runtime.stage=RUNNING`；`https://nurburgring-stargate-hd-racing.static.hf.space/` 匿名打开为展示落地页（自动播放主展示视频 + 「进入游戏」按钮）；点击后流式加载 `stargate-v19.13.html`，`resolve/main/stargate-v19.13.html` 实测 35,221,504 B、SHA-256 一致；`resolve/main/main-showcase.mp4` 实测 29,084,709 B、SHA-256 与用户源文件一致 |
| GitHub 推广提交 | `8787fa6`（验证记录 + 宣推物料：海报、43.4 s 宣传片、原创配乐、全部中英文文案） |
| GitHub Discussions | 已启用并发布 Announcement #1：`https://github.com/Nurburgring-Zhang/stargate-hd-racing/discussions/1`（匿名 HTTP 200，含 V19.13 宣推正文、主视觉、玩法与反馈入口） |
| ModelScope 标签 | Studio 标签更新为 `Three.js`、`WebGL`、`3D游戏`、`竞速`；`GET /api/v1/studio/Nurburgring/stargate-hd-racing` 返回 `Status=Running`、`Tags` 四项，保存请求 PUT 200 |

## 2. 内容事实核对（来自游戏内 UI/DOM，不是推测）

- 选车面板：`160 辆赛车 / 9 个级别`；逐级点击统计可见卡片数 `evidence/car-counts.json`：
  `业余 20、高手 20、顶尖 20、专业 20、大师 20、Hypercar 20、原型车 20、F1 10、E1 10`，合计 160。
- 选赛道面板六个常规标签：`场地竞速18、拉力赛段18、场地越野18、传奇长途3、荒野穿越12、极限爬山12`，合计 81；选地狱模式后出现第七标签 `地狱环线6`，总标题显示 `87 ROUTES`。
- 六条地狱环线名称/长度/特征从 `SGArenas194` 实际数据与选赛道面板核对：夜港断流 2.320 km、赤焰熔炉 2.738 km、冰脊回旋 2.666 km、翡翠涡心 2.120 km、霜叶矛尖 2.927 km、天穹裂隙 3.241 km。
- 武器装配面板实际装备 22 件，扫描源码 `weapon()` 定义 22 条；分类与 UI 截图 `media/screenshots/hell/25…27` 一致。
- 地狱规则/积分/防御数值直接读自游戏内说明（`十车规则与积分`、`tips197`）与实机 HUD，见 `docs/GAMEPLAY.md`。

## 3. 本地实测（Playwright Firefox headless，WebGL2）

### 3.1 桌面 1440×900 / 1600×1000

- 加载 `window.ready === true` 约 3.7 s（单次实测，随机器负载波动）；控制台/页面错误 0，外部请求 0。
- **竞速生涯**（`probe_modes.mjs`，1440×900）：
  - 首页文案包含「竞速生涯」「赛事模式」「开始比赛」；点击开始后 `3 / 2 / 1 / GO`，计时从 `00:00.02` 起。
  - 按住 W 4 秒：速度 `17 → 37 → 61 → 79 km/h`；继续加速/氮气到 `96 km/h`（计时 `00:05.28`，第 6 名）。
- **地狱赛事**（同探针 + `capture_media.mjs`）：
  - 点击「地狱赛事」后车库文案变为 `武器装配`、`十车混战`、`挂点 3/3 载荷 6/6`、`开始出战`；`aria-pressed=true`。
  - 武器装配面板显示 `载荷 6 / 6`、`挂点 3/3 · 耐久 153 · 护盾 69 · 装甲 20% · 动力 96%`；默认已装 01 连发机枪、02 火箭弹、03 装甲尖刺。
  - 进入夜港断流实战，按住 W+E：HUD 状态从 `保护 … 击毁 0 (+0)` 变为 `敌车 越岭 · 击毁 2 (+10)`、`瞄准车头前方 · 击毁 5 (+25)`（探针实测 5 车 +25）。
  - 按 Q：HUD 武器名从 `连发机枪` 变为 `火箭弹 5/6`（之后回到机枪）；按 G：`hftimer1911=格挡`、`hfstate=完美格挡窗口 · 1.3 s`、护盾条宽度变化；录屏后段 `减伤 80% · 0.7 s`。
  - 1600×1000 截图采集时同一地狱流程状态记录：`timer=格挡 / state=完美格挡窗口 · 1.3 s / health=耐 148 盾 9 / kit=火箭弹 5/6 / rank=02 / km=135 / time=00:10.03`（`evidence/screenshot-hell-state.json`）。
- **探针说明**：早期 `probe_modes.mjs` 中两条自写断言因匹配词过窄（只认「开火/冷却」等字样，实际 HUD 文案为「敌车 XX · 击毁 n (+5n)」与防御倒计时）报 FAIL；同一轮原始数据已经显示击毁 5 (+25)、Q 切火箭弹。随后用 `screenshot-hell-state.json`、`ms_guard_debug.mjs` 与上线验证脚本复核了 G 按下后的实际 HUD 状态，最终判定以实际状态为准，保留原始探针 JSON 供审计。

### 3.2 本地录屏记录（`evidence/video-recording-log*.json`）

- `01-career-race`：W 2.4 s 后速度 47 km/h、N₂O 68.95%；按住 F 1.6 s 后 80 km/h、N₂O 53.67%；结束 159 km/h、`00:10.41`、第 5 名、车损「无损」。
- `02-hell-combat`：E 连射过程出现 `击毁 1 (+5)`、`击毁 2 (+10)`，名次从第 6 升至第 1 附近；Q 后 `kit=火箭弹 5/6`；G 后 `hftimer1911=格挡`、`hfstate=减伤 80% · 0.7 s`。
- `03-garage-tuning-tour`：Hypercar→原型车→F1→E1 切换、调校升级、DRIVER SETUP 预设切换（可控甩尾→稳定巡航→标准），结束处于 `DRIVER SETUP 转向与轮胎`，`active=标准`。
- 三段均 0 页面错误。

### 3.3 手机竖屏 390×844 触屏（独立打开 HTML）

- `scrollWidth = innerWidth = 390`，`matchMedia('(pointer:coarse)') = true`，无横向溢出。
- 触屏油门按住 2.2 s：`km=50`、`timer=00:03.27`、按钮 `gas pressed`；0 页面错误。
- 地狱模式触屏截图可见：驾驶滑杆、油门/制动/氮气与攻击/防御/换武器圆形按钮（`media/screenshots/mobile/36-mobile-hell-race.jpg`）。
- 注意：这是直接打开游戏 HTML 的结果；经 ModelScope 展示页外框时见 §4.3。

## 4. 线上验证（匿名，无 Cookie，Firefox headless）

脚本：`probe/live_both.mjs`；原始 JSON：`evidence/live-verification.json`。

### 4.1 GitHub Pages — ✅ 通过

- `https://nurburgring-zhang.github.io/stargate-hd-racing/` 返回 V19.13 原文件，35,221,504 B，SHA-256 一致；Pages API `status=built`，构建 run `50656035169` 成功。
- 匿名桌面 1440×900：
  - **竞速生涯 PASS**：首页 V19.13 就绪；发车计时 `00:00.00`→`00:04.60`；按住 W 3.4 s 速度升至 87 km/h，按住 F 1.1 s 氮气槽从 61.70%（此处记录为采样时值）继续推进，名次第 06；Esc 暂停打开。
  - **地狱赛事 PASS**：车库出现 `武器装配`/`十车混战`；按住 W+E 6–7 s 实测 **击毁 3 辆（+15 分）**；Q 后 HUD `火箭弹 6/6`；G 后 `hftimer1911=格挡`、`hfstate=减伤 80% · 1.3 s`；`pageerror=0`、外部请求 `0`、失败请求 `0`。
- 匿名手机 390×844（`hasTouch`，`pointer:coarse=true`）：
  - **PASS**：`innerWidth=390 / scrollWidth=390`；点击地狱赛事后车库出现武器相关入口；点击开始出战并按住触屏油门 2.2 s：`49 km/h`、`00:04.43`、`gas pressed`；`pageerror=0`。
  - 线上截图：`evidence/live-github-career.png`、`live-github-hell.png`、`live-github-mobile-hell.png`。

### 4.2 ModelScope 创空间 — ✅ 主展示视频落地页 + 游戏入口匿名通过

- 公开页 `https://www.modelscope.cn/studios/Nurburgring/stargate-hd-racing`：匿名访问；管理接口 `/api/v1/studio/Nurburgring/stargate-hd-racing`：`Status=Running`、`SdkType=static`、`Visibility=5`、`DeployedTime=1797794107`、`FailedMessage=""`、`Tags=["Three.js","WebGL","3D游戏","竞速"]`。
- 独立域名 `https://nurburgring-stargate-hd-racing.ms.show` 实测：
  - `/`：HTTP 200，8,894 B，`text/html`，内容为展示落地页（`STARGATE_SHOWCASE` / `playGame` 标记存在；画面见 `evidence/ms-showcase-home.png`）。
  - `/stargate-v19.13.html`：HTTP 200，35,221,504 B，SHA-256 `9b8fa79c…cdbf745` 与原件一致（`evidence/ms-host-game.sha256`）。
  - `/main-showcase.mp4`：HTTP 200，29,084,709 B，`video/mp4`，`Accept-Ranges: bytes`，SHA-256 `9ab8a1bf…c7ff` 与用户源文件一致。
  - `/main-showcase-poster.jpg`：HTTP 200，149,501 B，`image/jpeg`。
  - `/README.md`：HTTP 200，9,545 B，包含「主展示视频」、`main-showcase.mp4`、`main-showcase-poster.jpg`、`120.7`。
- 匿名 Firefox/WebGL2 1440×950，从公开页进入真实 iframe（`probe/ms_showcase_verify.mjs`，`evidence/ms-showcase-verification.json`）：
  - **展示页 PASS**：iframe 内标题/正文含「主展示视频」「进入游戏」；`<video id="showcase">` 的 `currentSrc=https://nurburgring-stargate-hd-racing.ms.show/main-showcase.mp4`、`poster=…/main-showcase-poster.jpg`、`duration=120.674081 s`、`videoWidth=960`、`videoHeight=544`、`readyState=4`、`paused=false`（静音自动播放，采样时 `currentTime=4.05 s`）、`controls=true`。
  - **进入游戏 PASS**：点击 `#playGame` → 原游戏流式载入，`window.ready=true`，`document.title` 为 V19.13 完整标题；点击 `#start` 发车，计时 `00:00.08`，按住 W 2.4 s 后 48 km/h，N₂O 标注 68.99%；`pageerror=0`；`MS_SHOWCASE_PASS=true`。截图 `evidence/ms-showcase-home.png`、`evidence/ms-showcase-game.png`。
- 历史实测（改版前直接托管游戏时，同一原文件）：匿名桌面 1440×900 竞速生涯 PASS（计时到 `00:04.54`、86 km/h、氮气 61.47%、Esc 暂停打开）；地狱赛事 PASS（击毁 3 辆 +15、Q 后 `火箭弹 6/6`、G 显示完美格挡 1.3 s 与减伤 80%、0 页面错误）。记录见 `evidence/live-verification.json`。

### 4.3 已知限制：ModelScope 展示页的手机外框

- 改版前实测：用 390×844 触屏上下文访问 ModelScope 公开页时，外层展示页给游戏 iframe 的尺寸是 **1276×756**（不是 390 宽），iframe 内 `pointer:coarse=false`、`#touch` 的 `display:none`。即：**游戏独立页面在手机上触屏控件工作正常（§3.3 与 §4.1 GitHub Pages 手机 PASS），但经 ModelScope 展示页外框时不会触发手机布局**。主展示视频改版后本次只做了桌面匿名复验，未重测手机外框。
- 这是 ModelScope 外层展示页行为，不是游戏代码缺陷；游戏原文件未作任何修改。**手机用户建议打开 GitHub Pages 直链**：`https://nurburgring-zhang.github.io/stargate-hd-racing/`（或用 Hugging Face 直链进入展示页后点「进入游戏」）。
- 该限制如实登记，未标记为通过。

### 4.4 Hugging Face Space 镜像 — ✅ 展示落地页（自动播放主展示视频）+ 进入游戏匿名通过

- 公开页：`https://huggingface.co/spaces/Nurburgring/stargate-hd-racing`（`sdk: static`、public、`runtime.stage=RUNNING`）；直接应用地址：`https://nurburgring-stargate-hd-racing.static.hf.space/`。
- 文件核验：
  - `resolve/main/stargate-v19.13.html`：HTTP 200，35,221,504 B，SHA-256 与原件一致；`resolve/main/main-showcase.mp4`：HTTP 200，29,084,709 B，`video/mp4`，`Content-Disposition: inline`，`Accept-Ranges: bytes`，SHA-256 与用户源文件一致；`resolve/main/main-showcase-poster.jpg`：149,501 B，`image/jpeg`，哈希一致；`resolve/main/README.md`：6,512 B，含 `Main showcase video`、`main-showcase.mp4`、`main-showcase-poster.jpg`。
  - 根 `index.html` 是展示落地页（非游戏本体）：顶部 `<video id="showcase" controls autoplay muted loop playsinline poster="main-showcase-poster.jpg">` 以主展示视频作为首屏主视觉，提供「▶ 进入游戏」按钮；点击后 `fetch('stargate-v19.13.html')` 再用 `document.write` 注入原文件运行；`?play=1` 可直接进入游戏。**游戏字节未修改**；ModelScope 使用同一落地页结构；GitHub 仓库/Release/Pages 仍直接托管原 `index.html`。
- 匿名 Firefox/WebGL2 1440×950（`probe/hf_landing_verify.mjs`，`evidence/hf-showcase-verification.json`）：
  - **直链展示页 PASS**：标题/正文含「主展示视频」「进入游戏」；video 的 `currentSrc=https://nurburgring-stargate-hd-racing.static.hf.space/main-showcase.mp4`、`poster=…/main-showcase-poster.jpg`、`duration=120.674081 s`、`videoWidth=960`、`videoHeight=544`、`readyState=4`、`paused=false`（采样 `currentTime=2.61 s`）、`muted=true`、`controls=true`；`errors=[]`。
  - **进入游戏 PASS**：点击 `#playGame` → `window.ready=true`，title 为 V19.13 完整标题；点击 `#start` → 计时 `00:00.03`；按住 W 2.4 s 后 47 km/h；`errors=[]`。截图 `evidence/hf-showcase-home.png`、`evidence/hf-showcase-game.png`。
  - **外层 Space 页 PASS**：匿名打开 `https://huggingface.co/spaces/Nurburgring/stargate-hd-racing` 等待 9 s：`downloads=[]`（改版后不再触发文件下载），iframe 内 `hasVideo=true`、`hasHeading=true`、`hasEnter=true`；截图 `evidence/hf-space-outer.png`。
  - 改版前对同一原游戏文件的实测：`live-huggingface.json`（生涯：W 3.3 s 达 66 km/h，F 1.1 s 后 85 km/h，Esc 暂停打开；地狱：击毁 3 辆 +15，Q 后 `火箭弹 6/6`）；`live-hf-guard-debug.json`（按住 G 300 ms：`格挡` / `完美格挡窗口 · 1.3 s` / `hfguard width=100%`，600 ms `减伤 80% · 1.0 s`，1800 ms 进入冷却 `防 2.6s`；0 页面错误）。

## 5. 媒体验证

- `media/screenshots/`：36 张 JPEG（`evidence/screenshots-manifest.json` 记录路径/说明/字节数；`errors=0`）。
- `media/videos/`：3 段 MP4（ffprobe 实测）：

| 文件 | 编码 | 分辨率 | 平均帧率 | 时长 | 大小 |
| --- | --- | --- | --- | --- | --- |
| 01-career-race.mp4 | h264 | 1280×720 | 30/1 | 16.8667 s | 8,247,703 B |
| 02-hell-combat.mp4 | h264 | 1280×720 | 30/1 | 29.3000 s | 13,025,981 B |
| 03-garage-tuning-tour.mp4 | h264 | 1280×720 | 30/1 | 21.2000 s | 2,108,345 B |
| main-showcase.mp4（用户提供的主展示视频） | h264 + aac（单声道 44.1 kHz） | 960×544 | 约 29.7 | 120.6741 s | 29,084,709 B |

- 主展示视频：`media/videos/main-showcase.mp4` 与用户源文件（`C:\Users\Administrator\Documents\xwechat_files\qq94034661_08a9\msg\video\2026-12\7960790e6f0c0cdb8f7cfb28f1dd0d72.mp4`）逐字节一致，SHA-256 `9AB8A1BFF831B862648BBABF00E0AB45211DD6143CF106298EC2E33D511CC7FF`；ffprobe 实测 h264 yuv420p 960×544、avg_frame_rate `10854000/361799`、AAC 44.1 kHz 单声道 48 kbps；MP4 原子顺序 `ftyp → moov → free → mdat`（已 faststart）；音轨 mean_volume -12.2 dB、max_volume 0.0 dB。海报 `media/videos/posters/main-showcase-poster.jpg` 取视频 2.8 s 帧并叠加播放按钮与「主展示视频 · 02:00 · 点击播放」。片中口播提及早期版本数据（「一百四十辆赛车／八十多条赛道」），已在 README / media/README 中如实标注；V19.13 当前规格为 160 辆 / 9 级、81+6 条路线。
- 主展示视频同步位置：GitHub `media/videos/main-showcase.mp4` + README 首屏「主展示视频」+ Release v19.13 附件；ModelScope Studio 根目录 `main-showcase.mp4`、`main-showcase-poster.jpg`、展示落地页 `index.html`（首屏自动播放）+ `stargate-v19.13.html` 原游戏 + README；Hugging Face Space 根目录同套展示落地页 + `main-showcase.mp4`、`main-showcase-poster.jpg`、`stargate-v19.13.html` 原游戏 + README。三平台项目主页均把主展示视频置于首屏。
- 原始录屏（`probe/raw_videos/*.webm`）保留在本地以便复核；发布版仅做无损前后裁剪与 H.264 转码。
- 说明：录屏无声（Playwright 截屏不采集音频）；如需要带解说/配乐的宣传片，见 `promo/`。

## 6. 复跑命令（本机）

```powershell
# 本地功能与双模式探针（1440×900）
node D:\stargate-release-20261221\probe\probe_modes.mjs
# 生产 36 张截图到 repo\media\screenshots
node D:\stargate-release-20261221\probe\capture_media.mjs
# 录制 3 段 1280×720 原始 WebM
node D:\stargate-release-20261221\probe\record_videos.mjs
node D:\stargate-release-20261221\probe\record_clip3.mjs
# 线上两个平台匿名桌面 + GitHub Pages 手机验证
node D:\stargate-release-20261221\probe\live_both.mjs
```
