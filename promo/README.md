# STARGATE V19.13 宣推包与发布记录

> 主口号：**同一场比赛，两种赛车梦 / ONE GAME. TWO SOULS.**
> 核心叙事：一个 35 MB 的单文件 HTML，既有 160 辆车、9 个级别、81 条路线的纯竞速生涯，也有 22 件武器、十车混战的地狱赛事；而每一辆车都可以精研升级、都可以调操控。

## 1. 官方入口

| 平台 | 地址 | 状态（2026-12-21） |
| --- | --- | --- |
| GitHub Pages（主站，手机推荐） | https://nurburgring-zhang.github.io/stargate-hd-racing/ | ✅ 在线，V19.13 原文件，SHA-256 一致 |
| ModelScope 魔搭创空间（国内） | https://www.modelscope.cn/studios/Nurburgring/stargate-hd-racing | ✅ Running；项目主页首屏为展示落地页（静音自动播放主展示视频 + 「进入游戏」），原游戏 `stargate-v19.13.html` SHA-256 一致，主展示视频 SHA-256 与源文件一致 |
| GitHub 仓库 | https://github.com/Nurburgring-Zhang/stargate-hd-racing | ✅ V19.13，文档/截图/录像/宣推物料齐全 |
| GitHub Release v19.13 | https://github.com/Nurburgring-Zhang/stargate-hd-racing/releases/tag/v19.13 | ✅ 已发布（非草稿），13 个附件（含 `main-showcase.mp4` 与海报） |
| GitHub Discussions #1（发布公告与反馈帖） | https://github.com/Nurburgring-Zhang/stargate-hd-racing/discussions/1 | ✅ 已发布 Announcement，公开可访问 |
| Hugging Face Space（海外镜像） | https://nurburgring-stargate-hd-racing.static.hf.space/（直接应用地址） | ✅ RUNNING / public / static；项目主页首屏为展示落地页（静音自动播放主展示视频 + 「进入游戏」），原游戏与主展示视频字节均与源文件一致；外层 Space 页已可内嵌访问 |

## 2. 视觉物料（`promo/assets/`）

| 文件 | 尺寸 / 规格 | 用途 |
| --- | --- | --- |
| `cover-dual-1920x1080.jpg` | 1920×1080 | 双模式主视觉；YouTube 缩略图/公众号头图/B 站封面/Release 主图 |
| `cover-career-1920x1080.jpg` | 1920×1080 | 竞速生涯章节封面、X 线程配图 2、微博/小红书配图 |
| `cover-hell-1920x1080.jpg` | 1920×1080 | 地狱赛事章节封面、短视频封面、X 线程配图 4 |
| `og-1200x630.jpg` | 1200×630 | Open Graph / X Card / 链接预览图 |
| `story-hell-1080x1920.jpg` | 1080×1920 | 抖音/视频号封面、小红书首图、Stories |
| `square-1080x1080.jpg` | 1080×1080 | Instagram / 朋友圈 / 方形轮播 |
| `trailer-stargate-v19.13-720p.mp4` | 1280×720，30 fps，43.40 s，H.264 + AAC 立体声，约 14.3 MB | **宣推成片**：实机画面 + 模式卡 + 原创合成电子配乐（120 BPM） |
| `trailer-poster.jpg` / `trailer-00-intro.jpg` | 1280×720 | 宣传片封面帧 |
| `trailer-theme-120bpm.mp3` | 立体声 160 kbps | 原创配乐单独分发（用于二创/轮播背景音乐） |
| **主展示视频** `repo/media/videos/main-showcase.mp4` + `repo/media/videos/posters/main-showcase-poster.jpg` | 960×544，120.67 s，约 29.7 fps，H.264 + AAC 单声道，29,084,709 B；SHA-256 `9AB8A1BF…C7FF`（与用户源文件逐字节一致） | 用户提供并指定为主展示视频；已置于 GitHub README 首屏、ModelScope 与 Hugging Face 项目主页首屏自动播放。**片中口播的「一百四十辆赛车／八十多条赛道」为早期版本数据，页面已标注 V19.13 实际为 160 辆 / 9 级、81+6 条路线** |

设计：深海军蓝底（#06131f 系）、竞速青 `#82F3E6`（生涯）与警示金 `#FFBF62`（地狱）；中文标题用微软雅黑粗体，数字/英文用 Bahnschrift / Segoe UI Bold。所有底图均来自 V19.13 实机截图，无 AI 生成图、无伪造画面。原始海报/宣传片制作脚本保留在本机 `D:\stargate-release-20261221\promo\`（`make_posters.py`、`make_trailer_assets.py`）。

宣传片时间轴：`0:00` 双模式开场 → `0:02.8` 蒙扎生涯实机 → `0:12.2` 生涯模式卡 → `0:14.6` 夜港断流实机（击毁 +5 分）→ `0:25.4` 地狱模式卡 → `0:27.8` 九级车库 → `0:34` DRIVER SETUP 操控调节 → `0:39.8` 片尾三链接。

## 3. 文案清单（`promo/copy/`）

| 文件 | 平台/语言 | 状态 |
| --- | --- | --- |
| `x-thread-en.md` | X/Twitter 英文 8 帖线程 | 📦 已就绪，**未发布**（无登录态/API） |
| `weibo-zh.md` | 微博中文主帖 + 评论 | 📦 已就绪，**未发布**（会话未登录） |
| `bilibili-zh.md` | B 站视频标题/简介/动态/标签/时间轴 | 📦 已就绪，**未发布**（B 站未登录） |
| `youtube-en.md` | YouTube 标题/简介/标签/章节/置顶评论 | 📦 已就绪，**未发布**（无已授权频道上传入口） |
| `xiaohongshu-zh.md` | 小红书图文标题/正文/配图顺序 | 📦 已就绪，**未发布**（未验证登录） |
| `douyin-zh.md` | 抖音/视频号 25 s 竖屏口播脚本 + 文案 | 📦 已就绪，**未发布**（未验证登录） |
| `zhihu-article-zh.md` | 知乎专栏/回答长文（约 4000 字） | 📦 已就绪，**未发布**（跳转登录） |
| `reddit-en.md` | Reddit（r/WebGames、r/ThreeJS 等）+ Show HN | 📦 已就绪，**未发布**（未验证登录） |
| `press-release-zh.md` | 中文新闻稿 + 英文媒体 pitch 邮件 | 📦 可对外发送 |
| `github-release-v19.13.md` | GitHub Release 说明 | ✅ 已发布 |
| `huggingface-space-README.md` | Hugging Face Space 说明页（含 Main showcase video） | ✅ 已发布到 Space |
| `modelscope-studio-README.md` | ModelScope Studio 说明页（含主展示视频） | ✅ 已发布到 Studio |
| `../landing/index.html` | Hugging Face / ModelScope 项目主页展示落地页源文件（主展示视频自动播放 +「进入游戏」按钮；ModelScope 版仅页脚文案不同） | ✅ 已部署到 ModelScope 与 Hugging Face |

## 4. 实际发布记录（均为本次真实执行）

| 时间（UTC+8） | 平台/账号 | 动作 | 结果/URL | 证据 |
| --- | --- | --- | --- | --- |
| 2026-12-21 01:20 | GitHub `Nurburgring-Zhang` | 替换仓库为 V19.13（`index.html` 35,221,504 B）、清理旧 V2 文件、加入 36 图 3 视频与文档；提交 `4fa3108` | ✅ 推送 `main`；Pages 构建 `50656035169` 成功，匿名拉取 SHA-256 一致 | `evidence/live-verification.json`、`docs/VERIFICATION.md` |
| 2026-12-21 01:49 | GitHub | 新增 `docs/VERIFICATION.md` 与整套 `promo/`；提交 `8787fa6` | ✅ 已推送 | Git 历史 |
| 2026-12-21 01:50 | GitHub Releases | 创建 `v19.13`，附 `index.html`、3 段实拍、宣传片、5 张海报共 11 个附件；更新仓库描述/主页/话题 | ✅ https://github.com/Nurburgring-Zhang/stargate-hd-racing/releases/tag/v19.13 | `gh release view v19.13`（isDraft=false，11 assets） |
| 2026-12-21 02:03 | GitHub `Nurburgring-Zhang` | 启用 Discussions，在 Announcements 发布 V19.13 发布公告与反馈帖（配主视觉、三入口、Release、宣传片、玩法/验证文档、征集反馈） | ✅ https://github.com/Nurburgring-Zhang/stargate-hd-racing/discussions/1 （匿名 HTTP 200） | GraphQL `createDiscussion` 返回 `number=1` |
| 2026-12-21 02:01 | ModelScope `Nurburgring` | Studio 基础信息增加标签 `Three.js`、`WebGL`、`3D游戏`、`竞速`，提升站内可检索性 | ✅ PUT 200；管理接口返回 `Tags=[...]`、`Status=Running` | `evidence/ms-tags.json` |
| 2026-12-21 03:00–03:16 | GitHub / ModelScope / Hugging Face `Nurburgring` | 将用户提供的主展示视频 `main-showcase.mp4`（120.7 s）原样同步并置顶：GitHub 提交 `2dbaded`（README 首屏「主展示视频」+ `media/videos/main-showcase.mp4` + 海报），Release v19.13 追加视频/海报并更新说明（13 附件）；ModelScope 上传视频/海报/README，再把项目主页 `index.html` 改为展示落地页、原游戏移至 `stargate-v19.13.html`（03:15:35 Running）；Hugging Face 上传视频/海报/README，根 `index.html` 改为展示落地页 | ✅ 三平台项目主页均以主展示视频为首屏：ModelScope/HF 静音自动播放（duration 120.674 s、960×544、readyState 4），点「进入游戏」成功启动 V19.13（计时启动、W 加速 48/47 km/h、0 错误）；GitHub README 海报可点击播放；原游戏与视频哈希均一致 | `evidence/ms-showcase-verification.json`、`evidence/hf-showcase-verification.json`、`docs/VERIFICATION.md` |
| 2026-12-21 01:26–01:32 | ModelScope `Nurburgring`（张弛） | 更新标题/描述为 V19.13；上传 README、10 张精选截图（提交 `8fb163d9`）、`index.html`（提交 `3f7b7dcb`）；确认重新部署 | ✅ 01:32 状态 Running；独立域名返回 35,221,504 B，SHA-256 一致 | `docs/VERIFICATION.md` §4.2；`evidence/live-verification.json` |
| 2026-12-21 01:55–01:59 | Hugging Face `Nurburgring`（张弛） | 创建公开 static Space；上传原文件为 `stargate-v19.13.html` + 引导页 `index.html` + README；修正 LFS 属性使小引导页内联 | ✅ RUNNING；直链匿名试玩通过（竞速/氮气/暂停；地狱击毁 3 辆 +15、Q 切火箭；G 防御独立验证）；`resolve` 原文件 SHA-256 一致 | `evidence/live-huggingface.json`、`evidence/live-hf-guard-debug.json`、`docs/VERIFICATION.md` §4.4 |

> 注：GitHub Release 的 `publishedAt` 为 `2026-12-20T17:50:18Z`（UTC），即北京时间 2026-12-21 01:50。ModelScope 的 `DeployedTime` 为 `1797787919`（UTC 2026-12-20 17:31:59 = 北京 01:31:59）。

### 未发布平台与原因（如实记录）

| 平台 | 探测到的状态 | 结论 / 下一步 |
| --- | --- | --- |
| X / Twitter | Firefox、Chrome（便携版）、Edge 均无有效 `x.com` / `twitter.com` 登录 Cookie；环境无 X API Key/CLI 会话 | **未发布**。需账号本人登录浏览器后，按 `copy/x-thread-en.md` 上传 `cover-dual-1920x1080.jpg` 等图片发布线程 |
| YouTube | Chrome 有 `youtube.com`/`google.com` Cookie 名称，但在克隆校验环境打开 `studio.youtube.com` 跳转登录页；无 OAuth 上传授权 | **未发布**。需账号本人确认频道并授权 YouTube Studio/API；上传包见 `copy/youtube-en.md`，成片为 `assets/trailer-stargate-v19.13-720p.mp4` |
| Bilibili | 用本机 Chrome Cookie 校验 `api.bilibili.com/x/web-interface/nav` 返回 `isLogin:false`，创作中心跳登录 | **未发布**。登录后按 `copy/bilibili-zh.md` 投递宣传片或动态 |
| 微博 | Firefox 会话访问 `weibo.com` 重定向 `/newlogin` | **未发布**。登录后按 `copy/weibo-zh.md` 发布 |
| 知乎 | Chrome Cookie 校验访问 `/` 重定向 `/signin` | **未发布**。登录后可按 `copy/zhihu-article-zh.md` 发专栏文章 |
| CSDN | 首页显示「未登录」 | **未发布**。登录后可以后发技术复盘（Three.js 单文件/程序化生成），当前未发 |
| 小红书 / 抖音 / TikTok / LinkedIn / Instagram / Facebook / Reddit / Discord | 本地仅存在未登录 Cookie 或无可用登录态；无发帖授权/API | **未发布**。文案已按平台风格写好，登录对应账号后可复制发布 |
| 微信公众号 / 视频号 | 无公众号后台登录态 | **未发布**。长文可用知乎稿改写投递 |

**执行原则**：未创建任何新平台账号，未绕过验证码/风控，未购买流量，未伪造「已发布」截图或链接；未打印/写入任何 Cookie/Token 值到仓库或日志。

## 5. 推荐发布节奏（拿到登录授权后即可执行）

1. **Day 1（主阵地）**：GitHub Release 已上线；ModelScope 已上线；HF 直链已上线。用个人 X 发英文 8 帖线程（首帖配双模式主视觉，末帖配 43 s 宣传片）；同步发微博主帖 + 评论自留链接。
2. **Day 2（视频）**：B 站投 43 s 宣传片或重剪 02 地狱实录；YouTube 用 `youtube-en.md` 上传同一成片；抖音发 25 s 竖屏口播；小红书发 8 图图文笔记（首图 `story-hell-1080x1920.jpg`）。
3. **Day 3（深度）**：知乎发长文；Reddit r/WebGames 发开发者自荐、r/ThreeJS 发技术向拆解；Hacker News Show HN（先参与社区再自荐）。
4. **Day 4–7（互动素材二次分发）**：截取评论区问题做短答；用 `media/screenshots/hell/33-combat-guard.jpg`（完美格挡）做第二张单图帖「0.32 秒是什么概念」；用 `media/screenshots/garage/11-tuning-handling.jpg` 做调校向技术帖。
5. **数据复盘**：记录各平台曝光/点击/涨星/可玩链接转化；不要在数据未取到时写「爆火」「10w+」。

## 6. 对外表述边界（务必遵守）

- 已实测：160 辆 / 9 级 / 81 条常规路线 + 6 条地狱环线 / 22 件武器 / 3 挂点 / 6 点载荷 / 27 杯 / 243 星 / 43.4 s 宣传片 / 36 张截图 / 3 段剪辑。未实测帧率上限、未做大规模并发压测——不要写「60fps 稳」「零延迟」。
- 地狱赛事是**本地 AI 对手**，不是真人在线匹配；普通赛与联机不启用武装。
- 车辆是虚构游戏设定＋造型参考，不宣称获得任何车厂授权。
- 游戏画面与声音：实机为真实 Firefox/WebGL2 运行；宣传片配乐为原创程序合成；未使用他人音乐、素材或盗录画面。
- 手机建议直接开 GitHub Pages / HF 直链；ModelScope 展示页外框在模拟窄屏上是桌面 iframe（已实测并如实登记）。
