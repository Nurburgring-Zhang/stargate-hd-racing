# media/ — 截图与录像索引

所有媒体均集中在 `media/` 下，仓库其余位置不再散落截图或视频文件。

- **来源**：36 张截图、3 段 V19.13 实录与宣推成片来自 `index.html`（`StarGate-V19.13(竞速生涯+地狱赛事).html`，SHA-256 `9b8fa79c5dcedc849ae2f031a986cb9aa7354cb81aad4af4b067f90d7cdbf745`）在本地 Firefox/WebGL2 的真实运行；**主展示视频** `videos/main-showcase.mp4` 为用户提供并指定为主展示的成片，原文件原样入库。
- **截图为直接画面**：1600×1000 桌面（JPEG q88），手机为 390×844 @2x（780×1688）；只做 JPEG 编码，无 AI 生成、无合成假画面。
- **录像为真实操作录屏**：1280×720、30 fps、H.264 MP4，无声；无后期特效或替换画面。原始 WebM 为 Playwright Firefox 录屏，仅裁掉加载前段并转码。
- **复现**：截图与录像由 `D:\stargate-release-20261221\probe\capture_media.mjs` 与 `record_videos.mjs` 生成；清单见 `evidence/screenshots-manifest.json`、`evidence/video-recording-log*.json`。

## 截图（36 张）

### career/ — 竞速生涯入口与赛事模式（4）
| 文件 | 内容 |
| --- | --- |
| `career/01-home-career.jpg` | V19.13 车库首页，竞速生涯 / 地狱赛事双模式切换 |
| `career/02-event-modes.jpg` | 赛事模式面板：地狱赛事入口、越野远征、赛事设定、单站竞速、特殊挑战、锦标赛入口 |
| `career/03-event-modes-challenges.jpg` | 赛事模式向下滚动：CUP 13–27 锦标赛列表（场地越野、传奇长途、荒野穿越、极限爬山） |
| `career/04-track-categories.jpg` | 选择赛道：六类赛道及数量（18/18/18/3/12/12） |

### garage/ — 九级赛车与调校操控（7）
| 文件 | 内容 |
| --- | --- |
| `garage/05-cars-nine-classes.jpg` | 160 辆赛车 / 9 个级别选择面板（业余页） |
| `garage/06-cars-hypercar.jpg` | Hypercar 级别（GT 101–120） |
| `garage/07-cars-prototype.jpg` | 原型车级别（GT 121–140） |
| `garage/08-cars-f1.jpg` | F1 级别（GT 141–150，2026 造型参考） |
| `garage/09-cars-e1.jpg` | E1 电动方程式级别（GT 151–160） |
| `garage/10-tuning-overview.jpg` | 调校升级：均衡/弯道/极速、精研、规格与试车数据 |
| `garage/11-tuning-handling.jpg` | DRIVER SETUP 操控调节：转向响应、前后轮四向摩擦、总抓地、制动力分配、试车对比 |

### tracks/ — 五类特色赛道实选（10）
每组包含路线列表与选中后的车库预览：
`12-rally-routes.jpg` / `13-rally-home.jpg`（拉力赛段）、`14-offroad-routes.jpg` / `15-offroad-home.jpg`（场地越野）、`16-legend-routes.jpg` / `17-legend-home.jpg`（传奇长途）、`18-raid-routes.jpg` / `19-raid-home.jpg`（荒野穿越）、`20-summit-routes.jpg` / `21-summit-home.jpg`（极限爬山）。

### racing/ — 竞速生涯实战（2）
| 文件 | 内容 |
| --- | --- |
| `racing/22-career-race-nitro.jpg` | 蒙扎 10 车同场，氮气推进、星门与 HUD |
| `racing/23-career-race-steer.jpg` | 转向追近对手，车损与名次 HUD |

### hell/ — 地狱赛事（10）
| 文件 | 内容 |
| --- | --- |
| `hell/24-home-hell.jpg` | 地狱赛事车库：武器装配入口、武器装配按钮、十车混战、挂点3/3 载荷6/6 |
| `hell/25-loadout-guns.jpg` | 武器装配 · 枪炮战术；默认连发机枪+火箭弹+装甲尖刺 |
| `hell/26-loadout-energy.jpg` | 武器装配 · 能量武器（激光枪…异形武器） |
| `hell/27-loadout-special.jpg` | 武器装配 · 特种武装（霜冻弹…汲能枪） |
| `hell/28-hell-arenas.jpg` | 选择赛道 · 地狱环线 6 条专属环道（总目录 87 ROUTES） |
| `hell/29-home-hell-arena.jpg` | 地狱赛事 · 夜港断流 2.320 km 车库预览 |
| `hell/30-combat-machinegun.jpg` | 夜港断流实战：连发机枪开火，击毁 +5 分提示 |
| `hell/31-combat-pursuit.jpg` | 持续交火与追近名次 |
| `hell/32-combat-secondary.jpg` | Q 切换副武器后的继续开火 |
| `hell/33-combat-guard.jpg` | G 防御：完美格挡窗口、护盾条、冷却与军械 HUD |

### mobile/ — 手机竖屏触屏（3）
`34-mobile-home.jpg`、`35-mobile-hell.jpg`、`36-mobile-hell-race.jpg`（390×844 触屏上下文独立打开 HTML，可见触屏滑杆与攻击/防御/切换按钮）。

## 主展示视频（用户提供，置于项目主页首屏）

| 文件 | 规格 | 大小 | SHA-256 | 封面 |
| --- | --- | --- | --- | --- |
| `videos/main-showcase.mp4` | 120.67 s，960×544，H.264 yuv420p（约 29.7 fps，1.87 Mbps）+ AAC 44.1 kHz 单声道；含旁白字幕与配乐，`moov` 前置可直接流播 | 29,084,709 B | `9AB8A1BFF831B862648BBABF00E0AB45211DD6143CF106298EC2E33D511CC7FF`（与源文件一致） | `videos/posters/main-showcase-poster.jpg`（960×544，封面帧取自视频 2.8 s，叠加「主展示视频 · 02:00 · 点击播放」） |

内容：越野赛道上十车武装混战、护盾/爆炸/武器追踪、武器自由装配，以及经典场地赛、拉力、曼岛 TT、绿色地狱、红牛环等口播展示。

> 说明：片中口播的「一百四十辆赛车／八十多条赛道」为早期版本数据；当前 V19.13 实际为 160 辆 / 9 级、81 条常规路线 + 6 条地狱环线，最新实机以 36 张截图与下方 3 段 V19.13 实录为准。原始文件位于 `C:\Users\Administrator\Documents\xwechat_files\qq94034661_08a9\msg\video\2026-12\7960790e6f0c0cdb8f7cfb28f1dd0d72.mp4`，未作转码或裁剪。

## V19.13 实机录像（3 段，1280×720 / 30 fps / H.264）

| 文件 | 时长 | 大小 | 内容 | 封面 |
| --- | --- | --- | --- | --- |
| `videos/01-career-race.mp4` | 16.87 s | 8.25 MB | 竞速生涯 蒙扎：首页、发车倒计时、W 加速、F 氮气、转向、暂停面板 | `videos/posters/01-career-race-poster.jpg` |
| `videos/02-hell-combat.mp4` | 29.30 s | 13.03 MB | 地狱赛事 夜港断流：选环线、武器装配（枪炮/能量切换）、开始出战、连发机枪击毁 +5、Q 换火箭弹、G 格挡 | `videos/posters/02-hell-combat-poster.jpg` |
| `videos/03-garage-tuning-tour.mp4` | 21.20 s | 2.11 MB | 九级赛车 Hypercar→原型车→F1→E1 切换、调校升级、操控调节与预设切换 | `videos/posters/03-garage-tuning-tour-poster.jpg` |

> 录像中的数值（击毁数、名次、速度、护盾）来自真实操作过程；截图与视频录制为一次性实机过程，随机对手行为可能每次不同。
