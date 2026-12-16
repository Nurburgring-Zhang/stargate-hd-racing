# 星门竞速 · 世界巡回赛 V8 | STARGATE

> 单文件 3D 竞速网页游戏：140 辆赛车、66 条赛道、10 车同场竞速、星门与灵核目标、天气切换、涂装与调校。
> Three.js WebGL2 渲染，全部代码、模型、贴图与音效内嵌于一个 HTML 文件，离线可运行。

**🏁 [在线游玩：https://nurburgring-zhang.github.io/stargate-hd-racing/](https://nurburgring-zhang.github.io/stargate-hd-racing/)** （GitHub Pages，打开即玩，无需下载）

![星门竞速 · 世界巡回赛 V8](screenshots/cover.jpg)

## 来源与本次改动

- 原始附件：`StarGate-星门竞速-HD.html`（22,510,160 B，SHA-256 `9e4544a7d159c81caf021d569801d723a71ebe04bd0c5f6a39f2a9c5cab8b3fb`），**原样保存在本仓库根目录**。
- 互动网页：`index.html`（22,511,275 B，SHA-256 `e61a613bf55d3f430701738c6ebe5e048d168c7a0ffce442cb861e36136ec261`）。
- 对附件的**唯一改动**是在 `<head>` 追加 favicon、页面描述与 Open Graph / Twitter 分享元信息（共 +1,115 B）。游戏本体代码、模型、贴图、音效与全部资源与附件逐字节相同；`scripts/build_index.py` 可从原附件重建 `index.html` 并校验原附件 SHA-256。

## 游戏内容

| 维度 | 内容 |
| --- | --- |
| 车辆 | 140 辆赛车、7 个级别（业余 / 高手 / 顶尖 / 专业 / 大师 / Hypercar / 原型车），默认「流火 · GT 001 B01」 |
| 赛道 | 66 条路线：场地竞速 18、拉力赛段 18、场地越野 18、传奇长途 3、荒野穿越 6、极限爬山 3 |
| 默认赛事 | 蒙扎 · 王园疾风（意大利，5.793 km，3 圈，柏油，单站竞速，10 辆同级赛车 + 劲敌） |
| 竞速玩法 | 10 车发车格、3-2-1-GO 倒计时、名次/计时/最快圈、星门 0/8 与灵核目标、小地图与赛程进度 |
| 驾驶手感 | 油门/制动/转向、手刹、氮气 N₂O、脉冲（F）、跟线辅助、抓地 G 值与轮胎/转向实时遥测 |
| 车库与定制 | 切换赛车、调校升级（均衡/弯道/极速、转向与轮胎、精研）、涂装工作室（12 色 + 自选车漆）、沉浸鉴赏 |
| 环境与界面 | 天气切换（干地 / 降雨等）、设置与操作、暂停菜单（转向与轮胎 / 安全与驾驶 / 静音 / 重新开始 / 退出比赛） |
| 渲染与交付 | Three.js WebGL2；22.5 MB 单文件；运行时不请求任何外部网络资源 |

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
| 触屏（`pointer:coarse`） | 底部出现转向滑杆与手刹 / 脉冲 / 氮气 / 刹车 / 油门按钮，按住生效 |

## 视觉展示

| 车库首页 | 比赛实况（氮气冲刺） |
| :---: | :---: |
| ![home](screenshots/cover.jpg) | ![race](screenshots/race.jpg) |

| 选择赛道（66 条） | 选择赛车（140 辆 / 7 个级别） |
| :---: | :---: |
| ![routes](screenshots/routes.jpg) | ![cars](screenshots/cars.jpg) |

| 手机竖屏首页（390 × 844） | 手机触屏驾驶 |
| :---: | :---: |
| ![mobile](screenshots/mobile.jpg) | ![mobile-drive](screenshots/mobile-drive.jpg) |

## 运行与调试

直接双击 `index.html` 即可离线运行；也可在本地起静态服务器：

```powershell
python -m http.server 8080
# 打开 http://127.0.0.1:8080/index.html
```

- `window.ready === true` 表示加载完成；路线/赛车跳转支持 `#route=<序号>&car=<序号>`（见源码末尾 URL hash 解析）。
- 查询参数包含 `capture` 时不启动实时循环，并暴露 `window.testDrive`（`frame()`、`read()`、`select()`、`sample()`、`frame(t,{render:true})` 等）供确定性截图/回放使用。
- 页面适配桌面鼠标键盘与 `pointer:coarse` 触屏环境，无外部 CDN、字体或接口依赖。

## 验证记录（2026-12-16，本机实测）

- **桌面全流程（Firefox 无头，1440×900，WebGL2，`index.html`）**：`scripts/verify_interactive.mjs` **20/20 通过**，`pageerror=0`、外部请求 `0`（原始输出 `evidence/verify.log`，结构化结果 `evidence/verify.json`）。以下速度均为单次实测，随机器负载有 ±5 km/h 左右波动。
  - 车库：页面就绪、标题/元信息生效；选择赛车面板显示「140 辆赛车 / 7 个级别」，切换「流火 → 绅蓝」成功；调校、涂装、选择赛道（66 ROUTES）、赛事模式、设置与操作面板均可打开/关闭；天气循环「干地 → 降雨 → 干地」；沉浸鉴赏进入与 `Esc` 退出正常。
  - 比赛：发车信号 `3 → 2 → 1 → GO`；按住 `W` 3 秒车速 `23 → 48 → 69 km/h`（2 挡）；转向 + `Shift` 氮气后 `77 km/h`（氮气槽 `57.7%`）；制动 1.3 秒降至 `20 km/h`；暂停面板可打开并「继续驾驶」恢复；退出比赛回到车库。
  - 另一次连续驾驶（`evidence/sheet-game.jpg`）：`W` 3 秒 66 km/h，转向 1.2 秒后氮气 1.5 秒达到 `98 km/h`，并驶过星门。
- **手机端（Firefox 390×844，`pointer:coarse` 触屏上下文）**：无横向溢出（`scrollWidth = innerWidth = 390`）；车库与 66 赛道面板完整可用；进入比赛后底部出现触屏按键与转向滑杆；触屏油门按住 2.0 秒达 `45 km/h`（1 挡，独立复核复测 `41 km/h`，属运行负载波动），暂停按钮可打开 PIT LANE 面板，`pageerror=0`。无头环境用合成 `pointerdown` 验证按住逻辑（测试桩跳过合成 `pointerId` 的 `setPointerCapture` 限制），真实设备使用浏览器原生指针捕获。
- **Chromium 无头（1440×900）**：首页加载 `ready=true` 耗时 `3.1 s`（独立复测 `5.8 s`，属机器负载波动），页面错误 0；本机 headless Chromium 在进入长时间比赛会话后出现页面目标丢失（环境级 GPU 会话不稳定，上一个项目同样复现），因此长时玩法与截图验收使用 Firefox WebGL2 完成。
- **线上 GitHub Pages（HTTPS）**：`live_verify.mjs` 实测首页 HTTP 200、加载 `8.2 s`（独立复测 `6.9 s`）、`pageerror=0`、外部请求 `0`；车库选择面板显示 140 辆赛车；`W` 2.8 秒 + `Shift` 1.2 秒达 `91 km/h`（3 挡，计时 `00:04.07`，第 5 名；独立复核用 2.5 秒 + 1.0 秒协议测得 `80 km/h`）；`Esc` 暂停面板打开并可「继续驾驶」恢复；390×844 触屏上下文无横向溢出，触屏油门按住 2.0 秒达 `44 km/h`（独立复核 `41 km/h`）。线上 `index.html` 与原附件 URL 的 SHA-256 均与仓库文件一致。
- **构建可复现**：`python -X utf8 scripts/build_index.py index.html` 退出码 0，重建产物 SHA-256 与已发布 `index.html` 一致。

### 复跑验证

仓库已包含验证脚本与对应证据文件（`scripts/verify_interactive.mjs`、`scripts/live_verify.mjs`、`scripts/mobile_touch2.mjs`；证据 `evidence/verify.log`、`evidence/verify.json`、`evidence/live-verify.json`、`evidence/sheet-game.jpg`、`evidence/sheet-mobile.jpg`、`evidence/live-home.png`、`evidence/live-race.png`）。验证脚本依赖 Node、`playwright-core` 与 Playwright Firefox：

```powershell
npm install
npx playwright install firefox
python -X utf8 scripts/build_index.py index.html
node scripts/verify_interactive.mjs   # 桌面 20 项真实浏览器验证，期望 exit 0
node scripts/mobile_touch2.mjs        # 390×844 触屏按住验证
node scripts/live_verify.mjs          # 线上 HTTPS 桌面 + 移动端验证
```

## 声明

- 本展品为原创虚构概念竞速游戏；车辆、赛道、赛事与品牌均为程序化/虚构内容，与任何真实厂商无关。页面底部的路线数据署名见游戏内说明（OpenStreetMap contributors, ODbL 1.0）。
- 原始附件版权归其原作者所有；本仓库仅做原样归档与发布适配。
