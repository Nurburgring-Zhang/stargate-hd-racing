# 星门竞速 · 世界巡回赛 V19.13 | STARGATE

> **单文件、零外部依赖、打开即玩的 Three.js 3D 竞速网页游戏。**
> 160 辆赛车 · 9 个级别 · 6 类 81 条世界巡回路线 · 竞速生涯 × 地狱赛事 双模式。

**🏁 在线试玩**

- [ModelScope 魔搭创空间（国内直连）](https://www.modelscope.cn/studios/Nurburgring/stargate-hd-racing) — 项目主页首屏自动播放主展示视频，点击「▶ 进入游戏」加载 V19.13 游戏。
- [GitHub Pages（桌面/手机独立页面）](https://nurburgring-zhang.github.io/stargate-hd-racing/) — 直接进入游戏，手机触屏实测通过。
- [Hugging Face Space 镜像（海外）](https://nurburgring-stargate-hd-racing.static.hf.space/) — 项目主页首屏自动播放主展示视频，点击「▶ 进入游戏」加载游戏；`?play=1` 可跳过展示页直达游戏。
- 离线运行：下载仓库根目录 [`index.html`](index.html) 或 [Release v19.13](https://github.com/Nurburgring-Zhang/stargate-hd-racing/releases/tag/v19.13) 的 `index.html` 附件双击打开即可（单个 HTML 内嵌全部代码、模型、贴图与音效）。
- 反馈与讨论：[GitHub Discussions #1 · V19.13 发布公告](https://github.com/Nurburgring-Zhang/stargate-hd-racing/discussions/1)。

[![ModelScope Studio](https://img.shields.io/badge/ModelScope_Studio-在线试玩-624aff?style=for-the-badge)](https://www.modelscope.cn/studios/Nurburgring/stargate-hd-racing)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-在线试玩-1f6feb?style=for-the-badge)](https://nurburgring-zhang.github.io/stargate-hd-racing/)
[![Release V19.13](https://img.shields.io/badge/Release-V19.13-d97706?style=for-the-badge)](docs/CHANGELOG.md)

![星门竞速 V19.13 车库首页](media/screenshots/career/01-home-career.jpg)

## 🎬 主展示视频

[![主展示视频：地狱赛事越野狂战与武器展示（02:00，点击播放）](media/videos/posters/main-showcase-poster.jpg)](media/videos/main-showcase.mp4)

▶ **[点击播放主展示视频（main-showcase.mp4，120.7 秒，960×544，H.264 + AAC，含旁白字幕与配乐）](media/videos/main-showcase.mp4)**
也可在 [ModelScope 项目主页](https://www.modelscope.cn/studios/Nurburgring/stargate-hd-racing)、[Hugging Face Space](https://huggingface.co/spaces/Nurburgring/stargate-hd-racing) 或 [Release v19.13](https://github.com/Nurburgring-Zhang/stargate-hd-racing/releases/tag/v19.13) 观看／下载。

> 说明：本片为用户提供并指定为主展示视频（源文件 29,084,709 B，SHA-256 `9AB8A1BFF831B862648BBABF00E0AB45211DD6143CF106298EC2E33D511CC7FF`，原样入库）。片中口播的「一百四十辆赛车／八十多条赛道」为早期版本数据；当前 **V19.13 实际为 160 辆 / 9 级、81 条常规路线 + 6 条地狱环线**，最新规格与实机画面以本页文档、36 张截图及下方 3 段 V19.13 实录为准。

## 🎮 两种模式，一分钟选你想要的

| | **竞速生涯** | **地狱赛事** |
| --- | --- | --- |
| 一句话 | 纯粹的驾驶与速度：走线、氮气、冲线，拿星章与奖杯 | 把武器架上车顶：十车混战，边竞速边开火，积分定胜负 |
| 赛道 | 6 类 81 条世界巡回路线 | 6 条地狱专属环道 + 任意常规站 |
| 赛车 | 160 辆 / 9 个级别，全部可调校升级、可调操控 | 同一车库，额外「武器装配」+ 武装涂装 |
| 胜负 | 冲线名次、圈速/分段、赛道星章、27 座巡回锦标赛奖杯 | 竞速名次积分 + 每击毁 1 辆 +5 分，同分按竞速名次 |
| 武装 | 不启用（E 只用于击毁赛道灵核） | 22 件装备 / 4 大类别 / 3 挂点 / 6 点载荷 |

### 🏁 竞速生涯：六类赛道，九级赛车

- **六类赛道（81 条常规路线）**：场地竞速 18、拉力赛段 18、场地越野 18、传奇长途 3、荒野穿越 12、极限爬山 12。从蒙扎、斯帕、银石、勒芒·萨尔特、纽博格林北环、曼岛 TT，到 21 km 的芬兰拉力赛段、荒野穿越与极限爬山。
- **九个级别（160 辆）**：业余 20、高手 20、顶尖 20、专业 20、大师 20、Hypercar 20、原型车 20、F1 10、E1 10。每辆车都有独立参数与造型参考，支持中英文搜索与「同底盘」查看。
- **生涯赛事**：单站竞速（10 辆同级 AI）、冲刺/耐力、自定义比赛（1–20 圈）、27 座三站制巡回锦标赛、24 站越野远征、6 种特殊挑战（星门合拍/漂移挑战/星门穿线/极速猎手/逐门对决/能量接力）、81×3=243 颗赛道星章。
- **每辆车都能调校升级**：均衡/弯道/极速三套工程设定；车辆精研 0–5 级（每级动力 +0.6%，抓地与限速各 +0.18%）；单车熟练度 0–10 级；试车数据对比 0–60 km/h、80–0 km/h 制动与 100 km/h 入弯半径。
- **操控手感自己调（DRIVER SETUP）**：标准 / 灵活入弯 / 稳定巡航 / 可控甩尾四个预设，或直接拖动转向响应、前后轮纵/横向摩擦力、总抓地力与制动力分配；自动保存并适用于你驾驶的所有车型。

### 🔥 地狱赛事：十车武装竞速

- **十车混战**：你与 9 辆带武装的 AI 同场，选 6 条地狱环线或任意常规站开战。被击毁会短暂停驶并在原路复位获得保护；你冲线时锁定战果。
- **积分规则**：竞速名次得 `25/20/16/13/10/8/6/4/2/1` 分，每击毁 1 辆 **+5 分**，同分按竞速名次排序；地狱战绩单独记录，普通赛与联机不启用武器。
- **武器装配**：3 个挂点、共用 6 点载荷；22 件装备分 4 类——近战防具（装甲尖刺、侧翼电锯、流星锤、钉带）、枪炮战术（连发机枪、火箭弹、感应地雷、电磁脉冲、霰射炮、连珠炮）、能量武器（激光枪、激光炮、等离子炮、电磁炮、高速自爆无人机、异形武器）、特种武装（霜冻弹、弧电枪、日冕炮、星爆弹、光盾、汲能枪）。
- **六大快捷预设**：突击 / 重装 / 追猎 / 破阵 / 冰雷 / 续航；例如连发机枪按住 E 连射并自动修正，火箭弹预判前车、激光炮蓄力重型光束、星爆弹延迟范围引爆、光盾回盾、汲能枪削敌盾转己用。
- **操作**：`E`（或 `J/K`）按住攻击、`Q` 切换武器、`1–3` 直选挂点、`G` 防御（持续 1.6 s，前 0.32 s 完美格挡，随后减伤 80%，冷却 4.5 s）。未受击 2.1 s 后每秒回盾 15，仍被瞄准时每秒回 1。
- **六条地狱环线**：夜港断流 2.320 km、赤焰熔炉 2.738 km、冰脊回旋 2.666 km、翡翠涡心 2.120 km、霜叶矛尖 2.927 km、天穹裂隙 3.241 km。

> 完整规则、数值、装备说明与战术见 **[docs/GAMEPLAY.md](docs/GAMEPLAY.md)**。

## 📸 画面与实录

| 竞速生涯 · 蒙扎氮气冲刺 | 地狱赛事 · 夜港断流连发机枪击毁 +5 分 |
| --- | --- |
| ![竞速生涯实战](media/screenshots/racing/22-career-race-nitro.jpg) | ![地狱赛事实战](media/screenshots/hell/30-combat-machinegun.jpg) |

| 160 辆 / 9 级赛车 | 调校升级 |
| --- | --- |
| ![九级赛车](media/screenshots/garage/05-cars-nine-classes.jpg) | ![调校升级](media/screenshots/garage/10-tuning-overview.jpg) |

| 操控调节 DRIVER SETUP | 地狱武器装配 |
| --- | --- |
| ![操控调节](media/screenshots/garage/11-tuning-handling.jpg) | ![武器装配](media/screenshots/hell/25-loadout-guns.jpg) |

| 六种赛道类别（拉力赛段） | 地狱环线 6 条专属环道 |
| --- | --- |
| ![拉力赛段](media/screenshots/tracks/13-rally-home.jpg) | ![地狱环线](media/screenshots/hell/28-hell-arenas.jpg) |

## 🎬 视频合集（主展示视频 + V19.13 实录 + 宣推成片）

| 录像 | 内容 | 时长 | 封面 |
| --- | --- | --- | --- |
| [main-showcase.mp4](media/videos/main-showcase.mp4) | **主展示视频（用户提供）**：地狱赛事越野混战、武器装配与追踪、经典竞速/拉力/曼岛 TT/绿色地狱等旁白展示；含字幕与配乐 | 120.7 s | ![poster](media/videos/posters/main-showcase-poster.jpg) |
| [01-career-race.mp4](media/videos/01-career-race.mp4) | 竞速生涯 · 蒙扎：发车、W 加速、F 氮气、转向追车、暂停面板 | 16.9 s | ![poster](media/videos/posters/01-career-race-poster.jpg) |
| [02-hell-combat.mp4](media/videos/02-hell-combat.mp4) | 地狱赛事 · 夜港断流：环线选择、武器装配、连发机枪击毁、Q 切换、G 完美格挡 | 29.3 s | ![poster](media/videos/posters/02-hell-combat-poster.jpg) |
| [03-garage-tuning-tour.mp4](media/videos/03-garage-tuning-tour.mp4) | 九级赛车：Hypercar / 原型车 / F1 / E1 切换，调校升级与操控调节四预设 | 21.2 s | ![poster](media/videos/posters/03-garage-tuning-tour-poster.jpg) |
| [trailer-stargate-v19.13-720p.mp4](promo/assets/trailer-stargate-v19.13-720p.mp4) | **宣推成片**：实机剪辑 + 模式卡 + 九级车库 + DRIVER SETUP + 原创电子配乐 | 43.4 s | ![poster](promo/assets/trailer-poster.jpg) |

**线上观看/下载**：点击上方文件名即可播放或下载；主展示视频为 960×544、约 29.7 fps、120.7 秒、H.264 + AAC 单声道（含旁白字幕）；V19.13 实录为 1280×720、30 fps、H.264 MP4（无声）；宣推成片含原创合成配乐（AAC 立体声）。完整截图与录像索引见 **[media/README.md](media/README.md)**（36 张精选截图 + 主展示视频 + 3 段 V19.13 实录 + 宣推成片）；宣推主视觉、竖版/方形海报与全套中英文发布文案见 **[promo/README.md](promo/README.md)**。

## ⌨️ 操作速查

| 输入 | 竞速生涯 | 地狱赛事追加 |
| --- | --- | --- |
| `W` / `↑` | 加速 | 同左 |
| `S` / `↓` | 制动 | 同左 |
| `A` `D` / `←` `→` | 转向 | 同左 |
| `空格` | 手刹 | 同左 |
| `F` | 氮气（击破灵核 +12、穿过星门 +16，备用氮气上限 300） | 同左 |
| `E` | 射击赛道灵核（无车载武器） | 按住攻击 / 连射 / 蓄力锁定（也可 `J`/`K`） |
| `Q` / `1` `2` `3` | — | 切换武器 / 直选对应挂点 |
| `G` | — | 防御（1.6 s，前 0.32 s 完美格挡，随后减伤 80%，冷却 4.5 s） |
| `R` / `C` | 复位 / 切换镜头 | 同左 |
| `Esc` | 暂停 / 关闭面板（车库内打开设置） | 同左 |
| 鼠标/触屏 | 环视 / 缩放；触屏自动显示转向滑杆、油门、刹车、氮气与（地狱）攻击/防御/换武器按钮 | 同左 |

手柄：`A/RB` 攻击、`Y` 切换武器、`LB` 防御。

## 📂 项目结构

```text
.
├── index.html                # V19.13 游戏本体（35,221,504 B，单文件零依赖）
├── README.md                 # 本文件
├── docs/
│   ├── GAMEPLAY.md           # 双模式/81 条赛道/9 级 160 车/调校与武器全解
│   ├── VERIFICATION.md       # 本地+线上实测证据与复跑入口
│   └── CHANGELOG.md          # 版本更新记录
├── media/
│   ├── README.md             # 媒体清单与说明
│   ├── screenshots/          # 36 张截图，按 career/garage/tracks/racing/hell/mobile 分类
│   └── videos/               # 主展示视频 + 3 段 V19.13 实录（MP4）+ posters/ 封面帧
└── promo/                    # 宣推物料：文案、海报、短视频与发布清单
```

## ✅ 实测摘要（2026-12-21）

- 发布文件与原始附件逐字节一致：`35,221,504 B`，SHA-256 `9b8fa79c5dcedc849ae2f031a986cb9aa7354cb81aad4af4b067f90d7cdbf745`。
- 本地 Firefox + WebGL2 实测（桌面 1440×900/1600×1000）：首页加载 `window.ready === true` 约 3.7 s；竞速生涯 3-2-1-GO → 加速 17→37→61→79 km/h → 氮气继续推进到 96 km/h；地狱赛事按住 E 实际击毁 5 车（`+25`），G 键显示 `完美格挡窗口 · 1.3 s` / `减伤 80%`，Q 键切到火箭弹；0 页面异常、0 外部请求。
- 手机竖屏 390×844 触屏（独立打开 HTML）：无横向溢出；触屏油门按住 2.2 s 达 50 km/h；地狱模式触屏攻击/防御/换武器按钮可见。
- 线上地址（GitHub Pages / ModelScope / Hugging Face Space 直链）的匿名实测结果、已知平台限制与复跑命令见 [docs/VERIFICATION.md](docs/VERIFICATION.md)；真实发布记录与待发布平台见 [promo/README.md](promo/README.md)。

## 声明

- 本作是原创虚构概念竞速游戏；车辆名称/造型参考仅用于说明设计来源，游戏内注明「外观为游戏设计，规格沿用游戏设定」，与真实厂商无隶属或授权关系。
- 路线数据署名见游戏内说明：部分路线 © OpenStreetMap contributors（ODbL 1.0），GP 数据 Tomislav Bacinger。
- 上一版 V17/V2（140 车 / 66 赛道）保留在 Git 历史中；V19.13 在原架构上扩展为 160 车 / 9 级 / 81+6 赛道 / 双模式。
