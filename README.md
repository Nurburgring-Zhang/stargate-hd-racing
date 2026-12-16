# 星门竞速 · 世界巡回赛 V17（V2 版） | STARGATE

> 单文件 3D 竞速网页游戏：140 辆赛车、66 条赛道、10 车同场竞速、分区车损、智能对手、摄影棚与涂装调校。
> 页面标题为「世界巡回赛 V17」（`StarGate-星门竞速-V2.html` 为 V2 迭代版附件）。Three.js WebGL2 渲染，全部代码、模型、贴图与音效内嵌于一个 HTML 文件，离线可运行。

**🏁 [在线试玩：https://nurburgring-zhang.github.io/stargate-hd-racing/](https://nurburgring-zhang.github.io/stargate-hd-racing/)** （GitHub Pages，打开即玩，无需下载）

![星门竞速 · 世界巡回赛 V17（V2 版）](screenshots/cover.jpg)

## 来源与本次改动

- 原始 V2 附件：`StarGate-星门竞速-V2.html`（24,104,642 B，SHA-256 `178674ddec5794faefa782fac510ad09ab38efab47d90cd55a49793b2d42869d`），**原样保存在本仓库根目录**，与微信源文件逐字节一致。
- 在线页面：`index.html`（24,105,807 B，SHA-256 `a3252eb144618295fe404630fd299d35b18c24366f6ff1cfcaa2a96d89e4a6e4`）。
- 对 V2 附件的**唯一改动**是在 `<head>` 追加 favicon、页面描述与 Open Graph / Twitter 分享元信息（+1,165 B）。游戏本体代码、模型、贴图、音效与全部资源与 V2 附件逐字节相同；`scripts/build_index.py` 可从 V2 附件重建 `index.html` 并校验原附件 SHA-256。
- 上一版 V1（`StarGate-星门竞速-HD.html` 与旧 `index.html`，commit `cd833d2`）保留在 git 历史中，当前发布分支已更新为 V2。

## V2 版本内容

| 维度 | 内容 |
| --- | --- |
| 车辆 | 140 辆赛车、7 个级别（业余 / 高手 / 顶尖 / 专业 / 大师 / Hypercar / 原型车）；V2 重做车身造型，车辆详情标注「造型参考」（如 BMW 3 Series G20 330i、Volkswagen Golf Mk8 等），并注明外观为游戏设计、规格沿用游戏设定 |
| 默认赛车 | 流火 · GT 001 B01「后驱三厢」：RWD、均衡、217 km/h、零百 5.08 s、176 kW |
| 赛道 | 66 条路线：场地竞速 18、拉力赛段 18、场地越野 18、传奇长途 3、荒野穿越 6、极限爬山 3；默认蒙扎 · 王园疾风（5.793 km，3 圈） |
| 分区车损（V2 新增） | 车头 / 车尾 / 左侧 / 右侧四区独立损伤（0–100）+ 总损伤分数（满分 100）；状态分无损 / 轻微 / 中等 / 严重 / 报废；碰撞留下可见外观车损；可开关「损伤影响操控」（影响动力、制动、转向与抓地，报废后可低速应急行驶） |
| 赛事规则（V2 新增） | 「智能对手」开关（随车距和赛程平滑调节节奏，关闭后固定难度）；「损伤影响操控」开关；暂停面板显示实测 FPS / 帧率 / P95 帧间隔并提供「导出帧率」 |
| 赛事模式（V2 扩展） | 赛事类型 自动 / 冲刺 / 耐力；圈数 1–20；自定义比赛；赛季与锦标赛（CUP 01 起多站赛程）；特殊挑战（星门合拍、漂移挑战、穿线、测速、对决、接力等） |
| 沉浸鉴赏 / 摄影棚（V2 新增） | 独立摄影棚场景：摄影、返回车库、前侧 / 侧面 / 正后 / 俯视 / 轮组 / 尾部机位、上一辆 / 下一辆、日光 / 听声 / 转向 / 环绕 |
| 驾驶与 HUD | 10 车发车格、3-2-1-GO 倒计时、名次/计时、星门 0/8、灵核 0/15、小地图、对手压力（领先/落后 X 秒）、车损分区 HUD、氮气 N₂O、脉冲（F）、手刹、抓地与 G 值遥测 |
| 设置（V2 扩展） | 智能对手、损伤影响操控、驾驶辅助、转向与轮胎、方向盘行程（直接/稳健）、ABS、TCS、对手强度（新秀/劲敌/巅峰）、画质（流畅/均衡/精细）、分段成绩、静音、设置导出/导入 |
| 交付形态 | 单个 HTML（24 MB，零外部请求）；GitHub Pages 直接托管 |

## 操作方式

| 输入 | 动作 |
| --- | --- |
| `W` / `↑` | 加速 |
| `S` / `↓` | 制动 |
| `A` `D` / `←` `→` | 转向 |
| `空格` | 手刹 |
| `Shift` | 氮气 |
| `F` | 脉冲 |
| `R` | 归位 |
| `C` | 切换镜头（自动记住选择） |
| `Esc` | 暂停 / 关闭面板；在车库界面打开设置 |
| 鼠标 / 触屏 | 拖动环视、滚轮或双指缩放；车库界面左右方向键换车 |
| 触屏（`pointer:coarse`） | 底部转向滑杆与手刹 / 脉冲 / 氮气 / 刹车 / 油门按钮，按住生效（油门键上划可同时开启氮气） |

## 视觉展示

| V2 车库首页 | 比赛实况（氮气冲刺，94 km/h） |
| :---: | :---: |
| ![home](screenshots/cover.jpg) | ![race](screenshots/race.jpg) |

| 选择赛车（140 辆 / 7 个级别，含造型参考） | 赛事模式（自定义 / 赛季 / 特殊挑战） |
| :---: | :---: |
| ![cars](screenshots/cars.jpg) | ![mode](screenshots/mode.jpg) |

| 沉浸鉴赏 · 摄影棚 | 调校升级 |
| :---: | :---: |
| ![studio](screenshots/studio.jpg) | ![tune](screenshots/tune.jpg) |

| 选择赛道（66 条） | 暂停面板（赛事规则 / 分区车损 / 帧率） |
| :---: | :---: |
| ![routes](screenshots/routes.jpg) | ![pause](evidence/game-04-pause.png) |

| 手机竖屏首页（390 × 844） | 手机触屏驾驶（含车损 HUD） |
| :---: | :---: |
| ![mobile](screenshots/mobile.jpg) | ![mobile-drive](screenshots/mobile-drive.jpg) |

## 运行与调试

直接双击 `index.html` 即可离线运行；也可在本地起静态服务器：

```powershell
python -m http.server 8080
# 打开 http://127.0.0.1:8080/index.html
```

- `window.ready === true` 表示加载完成；路线/赛车跳转支持 `#route=<序号>&car=<序号>`（见源码末尾 URL hash 解析）。
- 查询参数包含 `capture` 时不启动实时循环，并暴露 `window.testDrive`（`frame()`、`read()`、`select()`、`sample()` 等）供确定性截图/回放使用。
- 页面适配桌面鼠标键盘与 `pointer:coarse` 触屏环境，无外部 CDN、字体或接口依赖。

## 验证记录（2026-12-17，V2 版实测）

- **桌面全流程（Firefox 无头，1440×900，WebGL2，V2 `index.html`）**：`scripts/verify_interactive.mjs` **20/20 通过**，`pageerror=0`、外部请求 `0`（原始输出 `evidence/verify.log`，结构化结果 `evidence/verify.json`）。以下速度为单次实测，随机器负载有 ±5 km/h 左右波动。
  - 车库：标题「世界巡回赛 V17」、V2 描述与 favicon 生效；选择赛车面板显示「140 辆赛车 / 7 个级别」，切换「流火 → 绅蓝」成功；调校、涂装、选择赛道（66 ROUTES）、赛事模式、设置与操作面板均可打开/关闭；天气循环「干地 → 降雨 → 干地」；沉浸鉴赏/摄影棚进入与 `Esc` 退出正常。
  - 比赛：发车信号 `3 → 2 → 1 → GO`；按住 `W` 3 秒车速 `23 → 47 → 69 km/h`（2 挡）；转向 + `Shift` 氮气后 `82 km/h`（氮气槽 `58.3%`）；制动 1.3 秒降至 `31 km/h`；暂停面板可打开并「继续驾驶」恢复；退出比赛回到车库。
- **V2 新特性实测**：`scripts/explore_game.mjs`（V2 附件）显示 `W` 3 秒 66 km/h，转向 + 氮气后 `94 km/h` 并驶过星门；暂停面板展示「赛事规则」（智能对手、损伤影响操控开关）与分区车损，碰撞后实测 `轻微 14/100`（车头 13）；`scripts/explore_v2_home.mjs` 验证 140 辆车 / 66 条赛道、赛事模式含自定义比赛/赛季与锦标赛/特殊挑战、摄影棚按钮（摄影、返回车库、前侧/侧面/正后/俯视/轮组/尾部、上一辆/下一辆、日光/听声/转向/环绕），页面错误 0。
- **手机端（Firefox 390×844，`pointer:coarse` 触屏上下文）**：无横向溢出（`scrollWidth = innerWidth = 390`）；车库与赛道面板完整可用；进入比赛后底部触屏按键显示（`flex`）且 HUD 显示「车损 无损」分区；触屏油门按住 2.0 秒达 `46 km/h`（1 挡，`gas pressed`），暂停按钮可打开 PIT LANE 面板，`pageerror=0`。无头环境用合成 `pointerdown` 验证按住逻辑（测试桩跳过合成 `pointerId` 的 `setPointerCapture` 限制），真实设备使用浏览器原生指针捕获。
- **Chromium 无头（1440×900）**：V2 首页加载 `ready=true` 耗时约 `3 s`，页面错误 0；本机 headless Chromium 在进入长时间比赛会话后出现页面目标丢失（环境级 GPU 会话不稳定，V1/V0 同样复现），因此长时玩法与截图验收使用 Firefox WebGL2 完成。
- **构建可复现**：`python -X utf8 scripts/build_index.py index.html` 退出码 0，重建产物 SHA-256 与已发布 `index.html` 一致（`a3252eb1…a6e4`）。
- **线上 GitHub Pages（HTTPS，V2）**：`scripts/live_verify.mjs` 实测首页 HTTP 200、加载 `16.5 s`（24 MB 单文件，受网络与机器负载波动）、`pageerror=0`、外部请求 `0`；车库选择面板显示 140 辆赛车；`W` 2.8 秒 + `Shift` 1.2 秒达 `88 km/h`（3 挡，计时 `00:04.02`，第 6 名）；`Esc` 暂停面板展示 V2「赛事规则」并可「继续驾驶」恢复；390×844 触屏上下文无横向溢出，触屏油门按住 2.0 秒达 `46 km/h`。线上 `index.html`（24,105,807 B）与原附件 URL（24,104,642 B）的 SHA-256 均与仓库文件一致。

### 复跑验证

仓库已包含验证脚本与对应证据文件（`scripts/verify_interactive.mjs`、`scripts/live_verify.mjs`、`scripts/mobile_touch2.mjs`、`scripts/explore_game.mjs`、`scripts/explore_v2_home.mjs`；证据 `evidence/verify.log`、`evidence/verify.json`、`evidence/live-verify.json`、`evidence/sheet-game.jpg`、`evidence/sheet-mobile.jpg`、`evidence/live-home.png`、`evidence/live-race.png`、`evidence/game-04-pause.png`）。验证脚本依赖 Node、`playwright`/`playwright-core` 1.57.0 与 Playwright Firefox：

```powershell
npm install
npx playwright install firefox
python -X utf8 scripts/build_index.py index.html
node scripts/verify_interactive.mjs   # 桌面 20 项真实浏览器验证，期望 exit 0
node scripts/mobile_touch2.mjs        # 390×844 触屏按住验证
node scripts/explore_game.mjs         # V2 新特性基线探针（车损/赛事规则/94 km/h）
node scripts/explore_v2_home.mjs      # V2 车库/赛事模式/摄影棚面板探针
node scripts/live_verify.mjs          # 线上 HTTPS 桌面 + 移动端验证
```

## 声明

- 本展品为原创虚构概念竞速游戏；车辆名称、品牌与赛道均为程序化/虚构游戏内容，车辆详情中「造型参考」仅用于说明游戏外形设计来源，游戏内已注明「外观为游戏设计，规格沿用游戏设定」，与任何真实厂商无隶属或授权关系。路线数据署名见游戏内说明（OpenStreetMap contributors, ODbL 1.0）。
- 原始附件版权归其原作者所有；本仓库仅做原样归档与发布适配。
