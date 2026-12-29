# RoamSkin · Pi 主题皮肤集

给 Pi Roam 换肤的设计主题皮肤集：一键切换 Kimi Code、DeepSeek Harness、字节跳动 Arco、Apple HIG、腾讯 TDesign 五套按官方源码/规范还原的主题，或一键回到原生外观，自动跟随深浅色。

Five source-faithful design-system skins for Pi Roam (Kimi Code, DeepSeek Harness, Arco Design, Apple HIG, TDesign) plus 100% stock Pi, all following light/dark scheme with zero backdrop-filter blur.

仓库地址：https://github.com/a1121611810/pi-roam-skins

## 安装方式

本机当前作为本地文件夹来源安装：

```bash
pi-roam plugin install /Users/lilianda/develop/pi-roam-skins --yes
```

公开发布到 npm（包名 `pi-roam-skins`）和 GitHub（仓库名 `pi-roam-skins`）后，别人可直接在「插件」页面点「添加插件」，输入 `npm:pi-roam-skins` 或 `git:github.com/a1121611810/pi-roam-skins` 安装，或运行：

```bash
pi-roam plugin install npm:pi-roam-skins --yes
```

安装后在 **右上角头像 → 偏好设置 → 外观 →「插件主题」** 下拉切换主题。

## 主题总览

一个 Pi Roam 外观插件，内置三套按**官方开源仓库源码**还原的主题（Kimi Code、DeepSeek Harness、腾讯 TDesign），可在下拉框里一键切换（或切回 Pi 原生外观）。全部实色/普通 alpha 样式，**没有毛玻璃、没有悬浮覆盖**，保持 Roam 原本的文档流布局。

## 切换入口

**右上角账户名字 → 你的设置（偏好设置）→ 外观 → 插件主题（Kimi / dsh / TDesign）**，四个选项：

- **Kimi Code（月之暗面 / 月之亮面）**（`kimi`，默认）：自动跟随 Pi 的深浅色设置。
- **DeepSeek Harness（dsh）**（`dsh`）：同样自动跟随 Pi 的深浅色设置（对应 dsh 默认的 `system` 外观偏好）。
- **TDesign（腾讯设计系统）**（`tdesign`）：品牌蓝 `#0052d9`、小圆角企业风格，自动跟随 Pi 明暗模式。
- **Pi 原生外观（关闭插件主题）**（`stock`）：移除 `<html>` 上的根属性，完全还原。

偏好按人存储，`<head>` 预绘制脚本 + `localStorage` 缓存避免刷新闪原主题；全部 CSS 均为同源 `<link>` 样式表，符合 Roam 的 CSP（不写行内样式）。

## 1. Kimi Code 主题

来源：[MoonshotAI/kimi-code](https://github.com/MoonshotAI/kimi-code)（MIT），对照提交 `ad911e3` 的 `apps/desktop/src/renderer`。

- 色板与字体：`ui/style.css`、`ui/markdown-tokens.css`（`#121212` / `#0d0d0d` 深色系、`#f9fbfc` 浅色侧栏、`#1a88ff` / `#1783ff` 强调、`#47a0ff` / `#0a5ad0` 链接，14px/22px 正文、600 字重 20/18/16px 标题）。
- 间距与组件：`SessionRow.vue`（270px 侧栏、6px 行圆角、13px/450 标题、12px 时间字）、`Composer.vue` / `ComposerToolbar.vue`（32px 圆角输入框、32px 黑白发送圆钮、独立停止键、32px 透明模型胶囊 + 蓝色思考级别）、`ChatPane.vue` `.u-bub`（12px 圆角、`10px 12px` 内边距）。

## 2. DeepSeek Harness（dsh）主题

来源：[deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness)，标签 **`dsh-v0.3.0-rc.4`**（commit `22a53e1`，与本机安装的 dsh 桌面 App 版本一致）。

| 部位 | 原版源码值（取自下列文件） |
| --- | --- |
| **色板**（`ui-theme/styles/design-platform.css`） | 主背景浅色 `#ffffff` / 深色 `rgb(21,21,23)` `#151517`；侧栏浅色 `rgb(249,250,251)` / 深色 `rgb(27,27,28)`；输入框与浮层面 `input-major` 浅色 `#fff` / 深色 `rgb(44,44,46)` `#2c2c2e`；正文 `#0f1115`（深 `#fafafc`）、次级 `#61666b`（深 `#cfd3d6`）；DeepSeek 蓝链接 `rgb(65,118,230)` `#4176e6`（深 `rgb(122,170,255)` `#7aaaff`） |
| **用户气泡**（`UserMessageBubble.module.css`） | 浅色淡蓝 `deepseek-50` `rgb(237,243,254)` `#edf3fe`，深色 `#2c2c2e`；圆角 **20px**（`--dsw-radius-xl`）、内边距 `10px 16px`、字号 14px、行高 **22px** |
| **输入框**（`InputBar.module.css` `.card`） | 圆角 **28px**（`--dsw-radius-panel`），`border: 0` + `elevation-soft` 阴影（`0 0 0 0.5px` `border-l2` 环 + 两层柔光），背景 `#ffffff` / `#2c2c2e` |
| **发送 / 停止键**（`InputBar.module.css` `.primary`） | **32px 圆形 DeepSeek 蓝底 + 白色图标**（浅色 `#4176e6`，深色 `#7aaa ff`；悬停反向加深/提亮），禁用态保留蓝底且 `opacity: 0.4`；停止键与发送键同一样式 |
| **附件 `+` 键**（`InputBar.module.css` `.add`） | **32px 圆**、`specific-selector` 浅灰圆底（浅 `rgb(245,246,247)` / 深 `rgb(53,54,56)`） |
| **模型 / 思考胶囊**（`ModelSelect.module.css` `.trigger`） | **28px 高、8px 圆角**（`--dsw-radius-sm`）、透明底、次级灰 13px/20px 字重 400，思考等级用 caption 灰（**不是** Kimi 那种蓝色） |
| **侧栏行**（`Rows.module.css`、`columns.ts`） | 默认宽 **280px**，行高 **32px**、圆角 **12px**、标题 **14px/20px 字重 400**；悬停与选中都用 `interactive-bg-hover`（浅 `rgba(38,49,72,0.06)` / 深 `rgba(255,255,255,0.08)`，中性灰） |
| **Markdown**（`MarkdownText.module.css`、`gradient-shadow-text.css`） | 正文 14px/**24px 行高**，h1–h3 **700 字重**（21/19/18px）且上下边距 `32px 0 16px`，h4–h6 600 字重 14px/24px；段落与列表间距 16px、列表缩进 **18px**、列表项距 **6px**、嵌套列表 4px；链接字重 500、悬停虚线下划线；行内代码 **8px 圆角** + `0.5px` l1 边 + `padding: 0 5px` + `0.875em` 字号；代码块 **16px 圆角**、`16px` 内边距、**11px/19px** 代码字号、底色 `#f9fafb` / `#1b1b1c` |
| **语法色**（`shiki.css`） | shiki 变量色：关键字粉 `#d6336c` / `#faa2c1`、字符串绿 `#2f9e44` / `#69db7c`、函数紫 `#6741d9` / `#b197fc`、常量蓝 `#1c7ed6` / `#4dabf7`、参数橙 `#e8590c` / `#ffa94d` |
| **字体**（`base.css`） | 正文系统苹方栈，代码 `'SF Mono', 'JetBrains Mono', 'Fira Code', Consolas…`（按 dsh 注释故意不加裸 `monospace` 尾部避免 Windows 中文回退宋体） |

## 3. TDesign（腾讯设计系统）主题

来源：TDesign 官网六大设计规范章节（`tdesign.tencent.com/design/` 的 **价值观 / 色彩 / 深色模式 / 字体 / 布局 / 动效**）结合开源 token 仓库 `Tencent/tdesign-common` 与官方 npm 包 `tdesign-web-components`（MIT）。

本主题按一套完整的官方设计原则落地，而不是只换色板：

- **色彩与深色模式**（Color / Dark 规范）：
  - 浅色：Gray1 `#f3f3f3` 页面底 + 白色容器（侧栏、顶栏、输入框、气泡）+ `1px` `#e8e8e8` 发丝线分隔（少用大阴影）；腾讯蓝 `#0052d9` 作为核心交互色（链接、聚焦、主操作、选中指示条）。
  - 深色：遵循「阅读舒适度、避免高饱和颜色在暗面上抖动」原则，采用官方 **BlueGray 品牌倾向中性灰**（混入 8–12% 品牌蓝的中性灰）三层冷灰表面——页底 `#15181d`、侧栏容器 `#20232b`、浮起卡片/输入框 `#272b34`；文字透明度 90% / 60% / 40% / 26%；链接用柔和蓝 `#699ef5`。
  - 菜单选中遵循官方语义 token 示例（`text-color-primary` + 选中灰底），外加 2px 品牌蓝左指示条（画在行外边缘，不压图标文字）。
- **字体与字阶**（Fonts 规范）：
  - 官方字体栈 `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Hiragino Sans GB", ...`（`-apple-system` 让 macOS 上西文走 SF、中文走苹方且度量一致）。
  - **只用 400 和 600 两档字重**；字阶严格使用 **12 / 14 / 16 / 20px**；**行高 = 字号 + 8px**（14px→22px、12px→20px、16px→24px、20px→28px）；数字用 `tabular-nums`。
- **布局与间距**（Layout 规范）：**8px 网格基数 + 4/12 辅助间距档**（侧向内缩 8px、行距 4px、输入框内边距 12px、底栏间距 8px、块间距 12/16/20/24px）；侧栏宽保持 TDesign 菜单默认（受 Roam 240px 最小宽约束）。
- **动效**（Motion 规范）：
  - 时长按桌面端三档：**200ms**（微观变换、按钮、淡入淡出）、**240ms**（菜单行、Tab 切换）。
  - 缓动曲线用官方值：标准 **`cubic-bezier(.38, 0, .24, 1)`**、缓出 **`cubic-bezier(0, 0, .15, 1)`**、线性 `linear`。
  - 遵循「优雅而平凡」原则，仅作用于 hover/选中/聚焦等状态过渡，不做多余装饰动画。
- **输入框布局**：CSS Grid 合并为一张 16px 圆角卡片——底栏 `+` 在左，模型/思考紧邻其右，指标与发送蓝圆钮在右，全部在卡片框线内。

## 4. Arco Design（字节跳动）主题（`arco`）

来源：`https://arco.design` 官方设计规范（`/docs/spec/values-of-arcodesign` 设计价值观「清晰、一致、韵律、开放」、`/docs/spec/style-guideline` 样式指南、`/docs/spec/space` 间距规范、`/docs/spec/tabs` 标签页规范）与官方 npm 包 `@arco-design/web-react@2.66.20` 的 `dist/css/arco.css` 及组件样式源码（按钮、菜单、输入框、链接、Tabs、排版、卡片）。

- **色彩**：主色 Arco 蓝 `#165dff`（深 `#3c7eff`），悬停 `#4080ff`、点击 `#0e42d2`；文字四阶 `color-text-1..4`（浅 `#1d2129` / `#4e5969` / `#86909c` / `#c9cdd4`）；页面底 `fill-1` `#f7f8fa`（深 `#17171a`），侧栏菜单底 `menu-light-bg` 白（深 `#232324`）。
- **侧栏菜单**（`arco-menu-vertical` 源码）：40px 行高、`padding: 0 12px`、4px 项距、**2px 圆角**；默认文字 `color-text-2`、图标 `color-text-3`；悬停只变 `fill-2` 底不改字色；选中 = **`fill-2` 浅灰底 + Arco 蓝文字和图标 + 字重 500**。
- **按钮与发送键**（`arco-btn` 源码）：2px 圆角、14px 字号、400 字重、过渡 **`all 0.1s cubic-bezier(0, 0, 1, 1)`**（Arco 特色的干脆 100ms 线性色变）；发送键采用 **32×32px 2px 小方角主按钮**（非圆钮），禁用态用 `primary-light-3` 浅蓝底白图标。「新建」为主色实心按钮。
- **输入框**（`arco-input` 交互）：默认 `fill-2` 灰底透明边，悬停变 `fill-3` 深灰，**聚焦变白底（深 `#232324`）+ 1px `#165dff` 蓝边 + 0 宽光圈**；合并为一张 4px 圆角卡片 Grid，底栏 `+` 左、模型/思考在旁、指标与发送在右同一行。
- **字体与排版**（样式指南 + `Typography` CSS）：`'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', Arial, sans-serif`，主字号 14px、最小 12px、字阶 2–4px 步进，行高 1.5715（14px→22px），段落间距 16px（Space 中档），列表项距 4px（Space 迷你档）；字重 **400 / 500 / 600**（标题/选中 500、强调 600）。
- **链接与 Tabs**：Arco Link 悬停垫 `fill-2` 浅灰小胶囊底、无下划线；Tabs 默认下划线式（选中蓝字 + 2px 蓝色底线）。

## 5. Apple HIG（苹果人机交互指南）主题（`apple`）

来源：`https://developer.apple.com/cn/design/` 的 Human Interface Guidelines 中文规范（设计原则、颜色、深色模式、材质、字体排印、布局、动态效果、无障碍、按钮、边栏、列表和表格、文本栏、标签页栏等 22 篇正文），并实测了 `developer.apple.com` 官网样式表与导航计算样式。

- **设计原则映射**：简洁（仅包含必要内容）、匠心（每个细节精确到字间距点值）、熟悉感（macOS 源列表、推送按钮、圆形图标按钮）、愉悦感（精致克制的按压回弹而非花哨装饰）。
- **字体排印（macOS 内建文本样式 + 官方字间距表）**：字体栈 `-apple-system / SF Pro Text / SF Pro SC / PingFang SC`（苹果官网中文精确栈），等宽代码用 `SF Mono`；UI 主字号 **13pt**（字间距 **-0.08px**）、分组标题 **11pt 600**（字间距 **+0.06px**）；对话正文 **14px 宽松行距 21px**（字间距 **-0.15px**，对应 HIG「宽栏/长段落增加行距」建议）；标题 1 **22/26 (-0.26px)**、标题 2 **17/22 (-0.43px)**、标题 3 **15/20 (-0.23px)**；强调字重按 HIG 表用 **中粗体 600**，拒绝细体/极细体。
- **颜色与深色模式**：浅色纯白 `#FFFFFF` 正文底 + `#F2F2F7` 分组侧栏；深色严格按 HIG 基本色/提升色层级——纯黑 `#000000` 内容基底 + `#1C1C1E` 提升层卡片与侧栏。文字使用语义色 `label` / `label-2` / `placeholderText`，分隔线严格用 `separator`（`rgba(60,60,67,0.12)` / `rgba(84,84,88,0.6)`），链接用 `linkColor` 思路（浅 `#0071e3` 对比度 4.7:1、深 `#0A84FF` 在黑底 5.76:1），全部正文与交互文字满足 HIG 无障碍表 **≥4.5:1** 对比度。
- **材质（无模糊替代）**：**零 `backdrop-filter`、零毛玻璃**，采用 HIG 无障碍「降低透明度」的实色等价物与 `systemFill`（`rgb(120,120,128)` 四档透明度填充）表达中性控件层级；彩色主按钮不加透明度，保证深色下不随背景漂移。
- **边栏**：macOS Source List 风格——28px 行高、6px 圆角、8px 外侧缩进胶囊、2px 行距；**侧边栏图标按 HIG 用 App 强调蓝着色**；非选中行图标用 App 强调蓝着色；**选中行为关键窗口高亮蓝实底胶囊（`selectedContentBackgroundColor`：`#0071e3`，白字白图标、白字对比度 4.7:1）**，组标题为 11pt 中粗体次级色。顶栏选中标签也用强调蓝文字，正文链接与脚注角标使用 Apple 蓝。
- **按钮与输入卡片**：主按钮「新建」为实心蓝推送按钮；发送键为 **30px 圆形实心蓝图标钮**（白图标，禁用用 `systemFill` 底）；附件 `+` 采用 macOS **无边框图像按钮**（hover 才浮现圆形 systemFill 底）。输入框合并为正常文档流单卡片（18px 连续圆角、细边框），聚焦变为蓝细边 + 轻蓝环，键盘 Tab 导航 `:focus-visible` 显示 `keyboardFocusIndicatorColor` 焦点环。
- **按压与动效**：严格满足 HIG「始终为自定义按钮包括按压状态」——所有自定义按钮都有 `:active` 精确轻缩放与填色加深（弹簧曲线 `cubic-bezier(0.2,0.8,0.2,1)` 220ms）；常规色变 `150ms cubic-bezier(0.25,0.1,0.25,1)`；支持 `prefers-reduced-motion: reduce` 关闭动态效果。

### Apple HIG 的「偏好设置」弹窗与下拉菜单定制（0.10.0 新增）

仅在 `apple` 预设下生效，按 **macOS 系统设置**的 Inset Grouped List 重构（零毛玻璃、零 backdrop-filter）：

- **大小**：外壳由固定比例（66vw 左右、3px 小圆角）改为 `min(--look-me-w, 100vw - 64px)` × `min(--look-me-h, 100dvh - 64px)`（默认 **1120 × 740px**，可通过 CSS 变量 `--look-me-w` / `--look-me-h` 直接调宽高），圆角 **14px**，裁切内栏圆角并配柔和窗口阴影；左栏固定 236px。
- **间距**：右侧为分组灰底（浅 `#F2F2F7` / 深 `#1C1C1E`）上的 **10px 圆角分组白/深灰卡片**（浅 `#FFFFFF` / 深 `#2C2C2E`）；行最小高度 **44px**（满足 HIG 44pt 点击区域），左右内边距 14px（原 6px），说明文字行高 16px（原 15px），值字号 13px（原 12px）；组间距从硬上内边距 32px 改为组前 24px、标题到卡片 8px，去掉末行多余底线。
- **颜色**：左栏未选中项为主文字色 + 强调蓝图标，选中项与主侧栏一致的蓝底白字白图标胶囊；关闭键改为 30px 圆形灰底按钮；下拉菜单为 10px 圆角弹层，当前选中项浅蓝高亮，悬停变经典 Mac 菜单蓝底白字。
- **动效**：弹窗打开 `260ms cubic-bezier(0.2,0.8,0.2,1)` 缩放浮现，遮罩 180ms 淡入，菜单 180ms 弹出；行按钮补上原 `0s` 硬切所缺的 `150ms` 过渡和按下加深，圆形关闭钮 `scale(0.92)` 按压回弹；系统开「减少动态效果」时动画全部关闭。

## 各主题「偏好设置」弹窗与下拉菜单适配（0.11.0）

审查发现四个非 Apple 主题的设置页此前都存在：3px 外壳/导航小圆角、固定 `1054×704` 比例尺寸、行左右内边距只有 6px、行过渡为 `0s` 硬切、组标题 32px 硬上内边距、弹窗字体回退到系统默认等问题。现已按**各主题自己的设计规范**分别调整（`stock` 保持 100% 原生不动，全程无 backdrop-filter 模糊）：

- **Kimi Code**：16px 弹窗外圆角 + 12px `--kimi-surface` 软灰分组卡片，侧栏用 `--kimi-rail` 底色与 6px 行圆角；严格遵循 Kimi「`hover < selected`、选中用中性灰不用蓝底」原则；链接蓝只出现在悬停值和选中勾选图标上；150ms ease 过渡。
- **dsh（DeepSeek Harness）**：20px 大圆角弹窗外壳、16px `--dsh-layer2` 圆角卡片、12px 导航/菜单项圆角；选中行与 dsh 会话列表一致用 `--dsh-hover`（`interactive-bg-hover`）浅灰蓝底 + DeepSeek 蓝图标；关闭按钮直接复用 dsh 的 `.add` 圆形按钮填充规范（`--dsh-selector` 灰圆底 + 50% 圆角）；过渡用 dsh 源码的 150ms ease。
- **Arco Design**（精确引用官方 `Modal` 与 `Dropdown` CSS）：
  - Modal：4px `border-radius-medium` 外框与卡片圆角、控件/导航 **2px** 圆角、官方头部规格（**48px 高、底部 1px 边、`0 20px` 内边距、16px / 500 标题**）、全文行高 **1.5715**；左侧垂直导航 40px 行高 `0 12px`，选中 `fill-2` 灰底 + Arco 蓝字蓝图标 + 500 字重（悬停不改字色），过渡 **100ms `cubic-bezier(0,0,1,1)`**，弹窗出现用 Arco 标准曲线 **`0.2s cubic-bezier(0.34,0.69,0.1,1)`**。
  - 下拉菜单按官方 `.arco-dropdown-menu` 而非侧栏菜单：`color-bg-popup` 底、4px 圆角、`4px 0` 内边距、**36px 行高** `0 12px` 内边距、整行 `fill-2` 悬停底，**选中项为字重 500 不铺灰底 + 蓝勾**，键盘焦点为官方 2px 蓝色内描边。
- **TDesign**：6px 容器/卡片圆角、3px 控件圆角，显式使用 `--td-font-ui`；**严格只用 400 / 600 字重**（修掉默认 500），所有文字行高严格执行 TDesign 规范的 **字号+8**（14/22、12/20、16/24）；左栏选中完整复刻 TDesign 侧栏的 **`active-bg` 灰底 + 2px 品牌蓝左竖条（inset box-shadow）+ 蓝图标**；动效全部用 TDesign 官方 **`200ms` `--td-ease-standard` / `--td-ease-out`** 曲线，下拉选中项用 TDesign 淡品牌蓝 `--td-brand-soft-bg` + `--td-link` 文字。

## 开发与安装

```sh
npm install --ignore-scripts
npm run format
npm run check
npm test
```

修改后热加载：

```sh
pi-roam apply
```
