# RoamSkin · Pi 主题皮肤集

给 Pi Roam 换肤的十套主题，也可以切回 Pi 原生外观。Kimi Code、DeepSeek Harness（dsh）、字节跳动 Arco、Apple HIG、Material 3、Fluent 2、腾讯 TDesign、Ant Design、Element Plus 和金山云 King Design 的颜色、字号、圆角、间距与动效都对照各项目的开源代码或官方设计规范编写，自动跟随深浅色，不用毛玻璃，也不做遮挡内容的悬浮输入框。

Ten theme presets for Pi Roam built from each project's source code or official design spec (Kimi Code, DeepSeek Harness, Arco Design, Apple HIG, Material 3, Fluent 2, TDesign, Ant Design, Element Plus, and King Design), plus Pi's stock look. Every preset follows light and dark mode and uses solid or alpha fills instead of backdrop blur.

[English](README.md) | **中文**

仓库和 npm 包名都叫 `pi-roam-skins`，仓库地址：https://github.com/a1121611810/pi-roam-skins

## 安装方式

推荐从 npm 安装：在「插件」页面点「添加插件」，输入 `npm:pi-roam-skins`，点「查找」预览后点「安装」。也可以在终端执行：

```bash
pi-roam plugin install npm:pi-roam-skins --yes
```

也可以直接从 GitHub 安装：

```bash
pi-roam plugin install git:github.com/a1121611810/pi-roam-skins --yes
```

装好后进入「偏好设置 → 外观」，在「插件主题」下拉框里切换主题（中文语言环境显示中文选项名，英文或默认环境显示英文选项名）。以后要升级，在「插件」页点「检查更新」或运行 `pi-roam plugin update`。

`npm:` 安装的前提：Pi Roam 只在运行服务端的 `node` 所在目录旁查找 `npm`（如 `../lib/node_modules/npm`）。如果你的 Pi 用只含 `node`、不带 `npm` 的精简运行时启动，`npm:` 来源会被拒绝（报 `npm isn't available to this Pi`）——请改用带完整 npm 的 Node 26.15.1+ 启动 Pi，或改用上面的 `git:` 来源安装。

## 主题总览

下拉框里一共十一项：十套主题加 Pi 原生外观。样式只用实色或普通透明度填充，不写 `backdrop-filter` 毛玻璃。输入框放在正常文档流里，不会悬浮在对话上面。

## 切换入口

点右上角账户名进入「偏好设置」（即「你的设置」），在「外观」分组里找到「插件主题」，十一项分别是：

- Kimi Code（月之暗面 / 月之亮面）（`kimi`，默认）：跟随 Pi 的深浅色设置。
- DeepSeek Harness（dsh）（`dsh`）：跟随 Pi 的深浅色，对应 dsh 默认的 `system` 外观偏好。
- Arco Design（字节跳动）（`arco`）：Arco 蓝 `#165dff`、2px 小圆角和 100ms 过渡，跟随 Pi 明暗模式。
- Apple HIG（苹果设计规范）（`apple`）：macOS 源列表样式、SF Pro 字距和蓝气泡，跟随 Pi 明暗模式。
- Material 3（Google）（`m3`）：M3 基线紫 `#6750a4`、全圆角药丸和 surface-container 层级，跟随 Pi 明暗模式。
- Fluent 2（微软设计系统）（`fluent2`）：Communication Blue `#0f6cbd`、Segoe UI 字阶、4px 控件圆角与 Fluent Nav 选中竖条，跟随 Pi 明暗模式。
- TDesign（腾讯设计系统）（`tdesign`）：品牌蓝 `#0052d9`、小圆角企业风格，跟随 Pi 明暗模式。
- Ant Design（蚂蚁设计系统）（`antd`）：蚂蚁蓝 `#1677ff`、6px 控件圆角与 8px 菜单圆角、`#e6f4ff` 浅蓝选中项，跟随 Pi 明暗模式。
- Element Plus（经典组件库）（`element-plus`）：Element 蓝 `#409eff`、4px 圆角、500 字重按钮与标签、`light-9` 浅蓝悬停，跟随 Pi 明暗模式。
- King Design（金山云设计系统）（`kingdesign`）：金山蓝 `#0091ea`（深色 `#0079c9`）、8px 网格间距、blue10 选中菜单与 Sender 渐变边框输入框，跟随 Pi 明暗模式。
- Pi 原生外观（关闭插件主题）（`stock`）：删掉 `<html>` 上的根属性，还原 Pi 原生外观。

偏好按人存在服务端，`localStorage` 和 `<head>` 预绘制脚本负责在首屏先用上已选主题，刷新时不会闪回默认皮肤。CSS 全部从同源 `<link>` 样式表加载，不用行内样式，符合 Roam 的 CSP。

## 1. Kimi Code 主题

来源：[MoonshotAI/kimi-code](https://github.com/MoonshotAI/kimi-code)（MIT），对照提交 `ad911e3` 的 `apps/desktop/src/renderer`。

- 色板与字体（`ui/style.css`、`ui/markdown-tokens.css`）：深色底 `#121212` 和 `#0d0d0d`，浅色侧栏 `#f9fbfc`，强调色 `#1a88ff` 和 `#1783ff`，链接色 `#47a0ff` 和 `#0a5ad0`；正文 14px/22px，标题 20/18/16px、600 字重。
- 组件取值（`SessionRow.vue`、`Composer.vue`、`ComposerToolbar.vue`、`ChatPane.vue`）：侧栏宽 270px、行圆角 6px、标题 13px/450、时间 12px；输入框 32px 圆角，发送钮是 32px 黑白圆钮，停止键独立；模型胶囊 32px 透明底配蓝色思考级别；用户气泡 `.u-bub` 圆角 12px、内边距 `10px 12px`。

## 2. DeepSeek Harness（dsh）主题

来源：[deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness)，标签 `dsh-v0.3.0-rc.4`（commit `22a53e1`，与本机安装的 dsh 桌面 App 版本一致）。

| 部位 | 原版源码值（取自下列文件） |
| --- | --- |
| 色板（`ui-theme/styles/design-platform.css`） | 主背景浅色 `#ffffff` / 深色 `rgb(21,21,23)` `#151517`；侧栏浅色 `rgb(249,250,251)` / 深色 `rgb(27,27,28)`；输入框与浮层面 `input-major` 浅色 `#fff` / 深色 `rgb(44,44,46)` `#2c2c2e`；正文 `#0f1115`（深 `#fafafc`）、次级 `#61666b`（深 `#cfd3d6`）；DeepSeek 蓝链接 `rgb(65,118,230)` `#4176e6`（深 `rgb(122,170,255)` `#7aaaff`） |
| 用户气泡（`UserMessageBubble.module.css`） | 浅色淡蓝 `deepseek-50` `rgb(237,243,254)` `#edf3fe`，深色 `#2c2c2e`；圆角 20px（`--dsw-radius-xl`）、内边距 `10px 16px`、字号 14px、行高 22px |
| 输入框（`InputBar.module.css` `.card`） | 圆角 28px（`--dsw-radius-panel`），`border: 0` 配 `elevation-soft` 阴影（`0 0 0 0.5px` `border-l2` 环加两层柔光），背景 `#ffffff` / `#2c2c2e` |
| 发送 / 停止键（`InputBar.module.css` `.primary`） | 32px 圆形 DeepSeek 蓝底配白图标（浅 `#4176e6`、深 `#7aaaff`，悬停反向加深或提亮），禁用态保留蓝底、`opacity: 0.4`；停止键与发送键同样式 |
| 附件 `+` 键（`InputBar.module.css` `.add`） | 32px 圆，`specific-selector` 浅灰圆底（浅 `rgb(245,246,247)` / 深 `rgb(53,54,56)`） |
| 模型 / 思考胶囊（`ModelSelect.module.css` `.trigger`） | 高 28px、8px 圆角（`--dsw-radius-sm`）、透明底、次级灰 13px/20px 字重 400；思考等级用 caption 灰，不用 Kimi 的蓝色 |
| 侧栏行（`Rows.module.css`、`columns.ts`） | 默认宽 280px，行高 32px、圆角 12px、标题 14px/20px 字重 400；悬停与选中都用 `interactive-bg-hover`（浅 `rgba(38,49,72,0.06)` / 深 `rgba(255,255,255,0.08)`，中性灰） |
| Markdown（`MarkdownText.module.css`、`gradient-shadow-text.css`） | 正文 14px/24px 行高；h1–h3 字重 700（21/19/18px）、上下边距 `32px 0 16px`；h4–h6 字重 600、14px/24px；段落与列表间距 16px，列表缩进 18px、项距 6px、嵌套列表 4px；链接字重 500，悬停出虚线下划线；行内代码 8px 圆角加 `0.5px` l1 边、`padding: 0 5px`、`0.875em` 字号；代码块 16px 圆角、`16px` 内边距、11px/19px 字号，底色 `#f9fafb` / `#1b1b1c` |
| 语法色（`shiki.css`） | shiki 变量色：关键字粉 `#d6336c` / `#faa2c1`、字符串绿 `#2f9e44` / `#69db7c`、函数紫 `#6741d9` / `#b197fc`、常量蓝 `#1c7ed6` / `#4dabf7`、参数橙 `#e8590c` / `#ffa94d` |
| 字体（`base.css`） | 正文用系统苹方栈；代码用 `'SF Mono', 'JetBrains Mono', 'Fira Code', Consolas…`，按 dsh 注释不加裸 `monospace` 尾部，避免 Windows 下中文回退成宋体 |

## 3. TDesign（腾讯设计系统）主题

来源：TDesign 官网六个规范章节（`tdesign.tencent.com/design/` 的价值观、色彩、深色模式、字体、布局和动效），对照开源 token 仓库 `Tencent/tdesign-common` 与官方 npm 包 `tdesign-web-components`（MIT）的取值。

各章节的落地方式如下。

- 色彩与深色模式（Color / Dark）：
  - 浅色用 Gray1 `#f3f3f3` 做页面底，侧栏、顶栏、输入框和气泡用白容器，分隔线用 `1px` `#e8e8e8` 细线，少用投影；腾讯蓝 `#0052d9` 用于链接、聚焦、主操作和选中指示条。
  - 深色按「避免高饱和颜色在暗面上抖动」的要求，用官方 BlueGray 中性灰（混 8–12% 品牌蓝）：页底 `#15181d`、侧栏容器 `#20232b`、浮起卡片和输入框 `#272b34`；文字透明度 90% / 60% / 40% / 26%，链接用 `#699ef5`。
  - 菜单选中照官方语义 token（`text-color-primary` 配选中灰底），外加 2px 品牌蓝左指示条，画在行外边缘，不压图标和文字。
- 字体与字阶（Fonts）：
  - 字体栈用 `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Hiragino Sans GB", ...`，其中 `-apple-system` 让 macOS 上西文走 SF、中文走苹方。
  - 字重只用 400 和 600，字阶只用 12 / 14 / 16 / 20px，行高等于字号加 8px（14→22px、12→20px、16→24px、20→28px），数字用 `tabular-nums`。
- 布局与间距（Layout）：8px 网格加 4/12 辅助档。侧向内缩 8px、行距 4px、输入框内边距 12px、底栏间距 8px、块间距 12/16/20/24px；侧栏宽度受 Roam 240px 最小宽限制，保持 TDesign 菜单默认宽。
- 动效（Motion）：
  - 时长分两档桌面值：200ms 用于微交互、按钮和淡入淡出，240ms 用于菜单行和 Tab 切换。
  - 缓动取官方值：标准 `cubic-bezier(.38, 0, .24, 1)`、缓出 `cubic-bezier(0, 0, .15, 1)`，另有 `linear`。
  - 只挂在 hover、选中和聚焦状态上，不加装饰动画。
- 输入框布局：用 CSS Grid 合成一张 16px 圆角卡片。底栏里 `+` 在左，模型与思考挨着它，指标和发送蓝圆钮在右，都在卡片边框内。

## 4. Arco Design（字节跳动）主题（`arco`）

来源：`https://arco.design` 的官方规范页（`/docs/spec/values-of-arcodesign`「清晰、一致、韵律、开放」、`/docs/spec/style-guideline`、`/docs/spec/space`、`/docs/spec/tabs`），以及官方 npm 包 `@arco-design/web-react@2.66.20` 的 `dist/css/arco.css` 和按钮、菜单、输入框、链接、Tabs、排版、卡片源码。

- 色彩：主色 Arco 蓝 `#165dff`（深 `#3c7eff`），悬停 `#4080ff`，点击 `#0e42d2`；文字四档 `color-text-1..4`（浅 `#1d2129` / `#4e5969` / `#86909c` / `#c9cdd4`）；页面底 `fill-1` `#f7f8fa`（深 `#17171a`），侧栏菜单底 `menu-light-bg` 白（深 `#232324`）。
- 侧栏菜单（`arco-menu-vertical`）：40px 行高、`padding: 0 12px`、4px 项距、2px 圆角；默认文字 `color-text-2`、图标 `color-text-3`；悬停只换 `fill-2` 底，不改字色；选中是 `fill-2` 浅灰底配 Arco 蓝文字和图标，字重 500。
- 按钮与发送键（`arco-btn`）：2px 圆角、14px 字号、400 字重，过渡是 `all 0.1s cubic-bezier(0, 0, 1, 1)`；发送键做成 32×32px、2px 圆角的方形主按钮，禁用态用 `primary-light-3` 浅蓝底配白图标；「新建」用实心主色按钮。
- 输入框（`arco-input` 交互）：平时 `fill-2` 灰底透明边，悬停变 `fill-3`，聚焦变成白底（深 `#232324`）加 1px `#165dff` 蓝边，无大光圈；合成一张 4px 圆角 Grid 卡片，底栏 `+`、模型与思考、指标与发送排在同一行。
- 字体与排版（样式指南与 `Typography`）：字体栈 `'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', Arial, sans-serif`，主字号 14px、最小 12px、字阶步进 2–4px，行高 1.5715（14px→22px）；段落间距 16px（Space 中档），列表项距 4px（Space 迷你档）；字重 400 / 500 / 600，标题和选中用 500，强调用 600。
- 链接与 Tabs：链接悬停时垫一块 `fill-2` 浅灰小圆角底，不带下划线；Tabs 用默认下划线样式，选中是蓝字加 2px 蓝色底线。

## 5. Material 3（Google）主题（`m3`）

来源：`@material/web@2.5.0` 的官方 token 与组件 CSS（`labs/gb/styles/{color,shape,space,typography,motion,elevation}`、`button/internal/*`、`ripple/internal/ripple-styles.css`）。

- 色彩：官方 M3 基线语义色。主色 `#6750a4`（深 `#d0bcff`），`primary-container` `#eaddff`（深 `#4f378b`），secondary `#625b71`（深 `#ccc2dc`），`secondary-container` `#e8def8`（深 `#4a4458`），tertiary `#7d5260`（深 `#efb8c8`），error `#b3261e`（深 `#f2b8b5`）。表面用五档 `surface-container`（浅 `#f7f2fa` / `#f3edf7` / `#ece6f0`，深 `#1d1b20` / `#211f26` / `#2b2930`），文字 `on-surface` `#1d1b20`（深 `#e6e0e9`）、`on-surface-variant` `#49454f`（深 `#cac4d0`）、`outline` `#79747e`（深 `#938f99`）。
- 形状：官方圆角阶梯 —— `xs` 4px、`sm` 8px、`md` 12px、`lg` 16px、`lg-increased` 20px、`xl` 28px、`full`。按钮、导航药丸、菜单项和输入卡片都用全圆角。
- 间距：官方 8px 单位（`space-100`），另有 25/50/75/125/150/175/200 档。
- 排版：字体栈 `Roboto` / `Roboto Flex` / `Noto Sans`。正文 medium 14px、行高 1.25rem、字距 0.015625rem；label large 14px 字重 500；title medium 16px 字重 500；headline small 24px/32px。字重只用 400 和 500。
- 动效：官方缓动 `cubic-bezier(0.2, 0, 0, 1)`，时长 100ms / 200ms / 250ms / 300ms；悬停与按压用 M3 状态层（hover 0.08、pressed 0.12）。
- 组件：filled button 高 40px、全圆角、label-large 字号，左右内边距 24px（带前置图标 16px）；图标按钮 40px；列表行 40px、圆角 12px，选中用 `secondary-container` 药丸；filled text field 圆角 28px；用户气泡用 `primary-container` 底、圆角 16px。
- 阴影：官方 elevation level 1 与 level 2 配方。
- 设置页弹窗与下拉菜单同一套语言：外壳圆角 28px，分组卡片 16px（`surface-container-lowest` 底），行高 48px，导航与菜单项都是全圆角药丸。

## 6. Fluent 2（微软设计系统）主题（`fluent2`）

来源：`https://fluent2.microsoft.design` 官方规范（`/color`、`/color-tokens`、`/typography`、`/shapes`、`/elevation`、`/layout`、`/motion`、`/material`，以及 React Button、Input、Nav、Menu、Tablist、Dialog 组件指南），对照 `@fluentui/tokens@1.0.0-alpha.25` 与 Fluent UI React v9 组件源码（`@fluentui/react-button@9.11.4`、`input@9.8.10`、`nav@9.4.11`、`menu@9.25.10`、`tabs@9.12.7`、`dialog@9.18.7`、`card@9.7.5`、`link@9.8.7`）。

- 色彩：Communication Blue 品牌色阶 —— `colorBrandBackground` 浅 `#0f6cbd`（深 `#115ea3`），悬停 `#115ea3`（深 `#0f6cbd`），按下 `#0c3b5e`，选中 `#0f548c`；`colorBrandForeground1` `#0f6cbd`（深 `#479ef5`）；链接 `colorBrandForegroundLink` `#115ea3`（深 `#479ef5`），悬停下划线。中性表面用 `colorNeutralBackground1` `#ffffff`（深 `#292929`）与 Background2–4（浅 `#fafafa`/`#f5f5f5`/`#f0f0f0`，深 `#1f1f1f`/`#141414`/`#0a0a0a`）。文字用 `colorNeutralForeground1` `#242424`（深 `#ffffff`）、`Foreground2` `#424242`（深 `#d6d6d6`）、`Foreground3` `#616161`（深 `#adadad`）。描边用 `colorNeutralStroke1` `#d1d1d1`（深 `#666666`），outline 输入框底边用 `colorNeutralStrokeAccessible` `#616161`（深 `#adadad`）。状态色取自 `colorStatusSuccess*`、`colorStatusWarning*`、`colorStatusDanger*`。
- 圆角：`@fluentui/tokens` 圆角 token —— `borderRadiusNone` 0、`Small` 2px、`Medium` 4px（按钮、下拉、输入框、导航与菜单项默认）、`Large` 6px、`XLarge` 8px（对话框与输入卡片）、`2XLarge` 12px，胶囊用 `Circular`。
- 间距：4px 基准栅格，含 `XXS` 2px、`XS` 4px、`SNudge` 6px、`S` 8px、`MNudge` 10px、`M` 12px、`L` 16px、`XL` 20px、`XXL` 24px、`XXXL` 32px。
- 排版：`Segoe UI` 字体栈，代码用 `Consolas` / 等宽字体。Body 1 为 14px/20px、字重 400，Body 1 Strong 字重 600（按钮与选中导航项），Caption 1 为 12px/16px，Subtitle 2 为 16px/22px 半粗，Subtitle 1 为 20px/28px 半粗，Title 3 为 24px/32px 半粗；字距为 0，标题用 sentence case。
- 动效：官方 `ultraFast` 50ms、`faster` 100ms、`normal` 200ms、`gentle` 250ms，配 `curveEasyEase` `cubic-bezier(0.33, 0, 0.67, 1)` 与 `curveDecelerateMid` `cubic-bezier(0, 0, 0, 1)`；支持 `prefers-reduced-motion` 关闭过渡。
- 组件：medium 主按钮高 32px、4px 圆角、左右 12px 内边距、半粗字，严格对应官方 rest/hover/pressed/disabled 色。侧栏采用 Fluent `NavDrawer` 底色（浅 `#f0f0f0` / 深 `#0a0a0a`）和 `NavItem` 行：选中行左侧带 4px 品牌色竖条、品牌蓝图标与半粗文字；顶栏 Tab 选中用 3px `colorCompoundBrandStroke` 下划线。输入卡片按 Fluent outline 输入框做：1px `stroke1` 边、`accessible` 底边、8px 圆角，聚焦时底部出现 2px `colorCompoundBrandStroke` 品牌下划线。用户气泡用 `colorBrandBackground2`（浅 `#ebf3fc` / 深 `#082338`）、12px 圆角。
- 阴影与材质：只用 solid 实色材质，不用亚克力模糊或 `backdrop-filter`。卡片用 `shadow2`/`shadow4` 加细描边；菜单按 `MenuPopover` 用 `shadow16` 和 4px 圆角；弹窗按 `DialogSurface` 用 `shadow64` 和 8px 圆角，遮罩用 `colorBackgroundOverlay` smoke（浅 `rgba(0,0,0,0.4)` / 深 `rgba(0,0,0,0.5)`）。
- 焦点：Fluent 2px 焦点框用 `colorStrokeFocus2`（浅 `#000000` / 深 `#ffffff`），不靠改控件填充色表示键盘焦点。

## 7. Apple HIG（苹果人机交互指南）主题（`apple`）

来源：`https://developer.apple.com/cn/design/` 的 Human Interface Guidelines 中文规范（设计原则、颜色、深色模式、材质、字体排印、布局、动态效果、无障碍、按钮、边栏、列表和表格、文本栏、标签页栏等 22 篇），另外实测了 `developer.apple.com` 官网样式表和导航的计算样式。

- 设计原则对应：简洁、熟悉感和匠心。落在去掉多余装饰、沿用 macOS 源列表和推送按钮的形态，以及按压时轻缩放回弹上。
- 字体排印（macOS 内建文本样式与字间距表）：字体栈 `-apple-system / SF Pro Text / SF Pro SC / PingFang SC`（苹果官网的中文栈），代码用 `SF Mono`；UI 主字号 13pt（字间距 `-0.08px`），分组标题 11pt、字重 600（字间距 `+0.06px`）；对话正文 14px、行距 21px（字间距 `-0.15px`，对应 HIG 宽栏长段落放宽行距的建议）；标题 1 是 22/26（`-0.26px`），标题 2 是 17/22（`-0.43px`），标题 3 是 15/20（`-0.23px`）；强调字重用中粗体 600，不用细体。
- 颜色与深色模式：浅色用纯白 `#FFFFFF` 正文底配 `#F2F2F7` 侧栏；深色按基本色和提升色分层，内容底用纯黑 `#000000`，卡片和侧栏用 `#1C1C1E` 提升面。文字取 `label`、`label-2`、`placeholderText`，分隔线只用 `separator`（`rgba(60,60,67,0.12)` / `rgba(84,84,88,0.6)`）。链接参考 `linkColor` 取值，浅 `#0071e3`（对比度 4.7:1）、深 `#0A84FF`（黑底 5.76:1），正文和可点文字对比度满足 HIG 的 ≥4.5:1 标准。
- 材质：不用 `backdrop-filter` 模糊，按 HIG「降低透明度」的无障碍等价方案用实色面和 `systemFill`（`rgb(120,120,128)` 四档透明度填充）分层。彩色主按钮不加透明度，深色下颜色不随背景漂。
- 边栏：按 macOS Source List 做，行高 28px、圆角 6px、外侧缩进 8px、行距 2px；图标用强调蓝着色，选中行是蓝底白字白图标胶囊（按 `selectedContentBackgroundColor` 取值，`#0071e3` 白字对比度 4.7:1），组标题是 11pt、600 字重次级色。顶栏选中标签和正文链接也用 Apple 蓝。
- 按钮与输入卡片：「新建」是实心蓝推送按钮；发送键是 30px 圆形蓝底白图标钮，禁用时用 `systemFill` 灰底；附件 `+` 无边框，悬停才浮出圆形灰底。输入卡片合在一张 18px 圆角细边框容器里，聚焦时出现蓝边和轻蓝环；键盘 Tab 导航的 `:focus-visible` 显示 `keyboardFocusIndicatorColor` 焦点环。
- 按压与动效：自定义按钮都有 `:active` 按压缩放和填色加深（220ms、`cubic-bezier(0.2,0.8,0.2,1)` 曲线），对应 HIG 要求提供按压状态的规则；普通颜色过渡用 `150ms cubic-bezier(0.25,0.1,0.25,1)`；系统开 `prefers-reduced-motion: reduce` 时关掉动态效果。

### Apple HIG 的「偏好设置」弹窗与下拉菜单定制（0.10.0 新增）

只在 `apple` 预设生效，按 macOS 系统设置的 Inset Grouped List 做，不用毛玻璃，也不写 `backdrop-filter`。

- 大小：弹窗外壳由固定比例改为 `min(--look-me-w, 100vw - 64px)` × `min(--look-me-h, 100dvh - 64px)`，默认 1120 × 740px，改 `--look-me-w` 和 `--look-me-h` 两个 CSS 变量就能调宽高。圆角 14px，左栏固定 236px，内栏被圆角裁切，配一层窗口阴影。
- 间距：右栏铺分组灰底（浅 `#F2F2F7` / 深 `#1C1C1E`），每组选项放进 10px 圆角卡片（浅 `#FFFFFF` / 深 `#2C2C2E`）。行最小高 44px（对应 HIG 44pt 点击区），左右内边距 14px（原 6px），说明行高 16px（原 15px），右侧值字号 13px（原 12px）。组间距改为组前 24px、标题离卡片 8px，去掉末行底线。
- 颜色：左栏未选中项是主文字色配蓝图标，选中项是蓝底白字白图标胶囊；关闭钮是 30px 圆形灰底钮；下拉菜单圆角 10px，当前选中项浅蓝底，鼠标悬停变蓝底白字。
- 动效：弹窗打开用 `260ms cubic-bezier(0.2,0.8,0.2,1)` 缩放浮现，遮罩 180ms 淡入，菜单 180ms 弹出。行按钮原来用 `0s` 硬切，现在加了 `150ms` 过渡和按下加深，圆形关闭钮按下缩到 `scale(0.92)` 再回弹；系统开「减少动态效果」时动画全关。

## 8. Ant Design（蚂蚁设计系统）主题（`antd`）

来源：Ant Design 官方设计规范 `https://ant.design/docs/spec/introduce-cn`（`values`、`colors`、`font`、`layout`、`motion`、`buttons`、`navigation`、`dark`），以及官方 `antd@6.7.5` 的 token 与组件 token 源码（`theme.getDesignToken` 默认主题与 `darkAlgorithm`，以及 Button、Input、Menu、Tabs、Modal、Dropdown 的 `prepareComponentToken` 值）。

- 色彩：蚂蚁蓝（`@ant-design/colors` blue 色板）`colorPrimary` 浅 `#1677ff`（深 `#1668dc`），`colorPrimaryHover` `#4096ff`（深 `#3c89e8`），`colorPrimaryActive` `#0958d9`（深 `#1554ad`），`colorPrimaryBg` / `controlItemBgActive` `#e6f4ff`（深 `#15325b`），链接 `colorLink` `#1677ff`（深 `#1668dc`）。表面按 Ant 的 layout / container / elevated 分层：`colorBgLayout` `#f5f5f5`（深 `#000000`）、`colorBgContainer` `#ffffff`（深 `#141414`）、`colorBgElevated` `#ffffff`（深 `#1f1f1f`）。文字用 `colorText` `rgba(0,0,0,0.88)`（深 `rgba(255,255,255,0.85)`）、`colorTextSecondary` 0.65 透明度、`colorTextTertiary` 0.45 透明度。描边用 `colorBorder` `#d9d9d9`（深 `#424242`）和 `colorBorderSecondary` `#f0f0f0`（深 `#303030`）。状态色取自 `colorSuccess` `#52c41a`、`colorWarning` `#faad14`、`colorError` `#ff4d4f` 及各自深色算法值。
- 圆角：`borderRadiusSM` 4px、`borderRadius` 6px（按钮与输入框）、`borderRadiusLG` 8px（Menu `itemBorderRadius`、Modal 外壳、下拉菜单面板与用户气泡）。
- 间距：Ant 间距 token —— `paddingXXS` 4px、`paddingXS` 8px、`paddingSM` 12px、`padding` 16px、`paddingLG` 24px、`paddingXL` 32px；菜单项采用 `itemMarginInline` 4px 与 `itemMarginBlock` 4px。
- 排版：官方 `fontFamily` 系统字体栈（`-apple-system`、`BlinkMacSystemFont`、`Segoe UI`、`Roboto`、`Helvetica Neue`、`Arial`、`Noto Sans`），代码用 `SFMono-Regular` / `Consolas`。主字号 14px、行高 22px（`1.375rem`），数字位用 `tabular-nums`。字重按字体规范主要用 400 与 600（`fontWeightStrong`），局部强调用 500。正文标题用 Heading 3（24/32）、Heading 4（20/28）、Heading 5（16/24）。
- 动效：`motionDurationFast` 100ms、`motionDurationMid` 200ms、`motionDurationSlow` 300ms，配 `motionEaseInOut` `cubic-bezier(0.645, 0.045, 0.355, 1)` 和 `motionEaseOut` `cubic-bezier(0.215, 0.61, 0.355, 1)`，贴合规范「自然、高效、克制」三原则；支持 `prefers-reduced-motion`。
- 组件：主按钮高 32px（`controlHeight`）、6px 圆角、左右 12px 内边距、字重 400，带 `primaryShadow`（浅 `0 2px 0 rgba(5,145,255,0.1)`），hover/active 色严格对应官方 token，禁用态用 `colorBgContainerDisabled` + `colorTextDisabled`。侧栏采用内联 `Menu` 规格：40px 行高、8px 圆角，选中项铺 `#e6f4ff` 浅蓝底配蓝字蓝图标（深色按官方 `darkItemSelectedBg` / `darkItemSelectedColor` 用 `#1668dc` 蓝底配白字白图标），悬停铺 `rgba(0,0,0,0.06)`（深 `rgba(255,255,255,0.12)`）。顶栏 Tab 用基础型 Tabs：蓝字选中 + 2px `inkBarColor` 下划线。输入卡片按 Ant outline 输入框做：6px 圆角、`#d9d9d9` 描边、`#4096ff` 悬停边，聚焦时变 `colorPrimary` 并出现 `activeShadow` 光环（浅 `0 0 0 2px rgba(5,145,255,0.1)` / 深 `rgba(23,117,249,0.31)`）。模型与思考按钮用 Ant 次按钮样式（容器底、`#d9d9d9` 边，悬停蓝边蓝字）。用户气泡用 `colorPrimaryBg` 配 8px 圆角。
- 阴影与焦点：官方 `boxShadow` / `boxShadowSecondary` 三层阴影与 `boxShadowTertiary`；弹窗遮罩用 `colorBgMask` `rgba(0,0,0,0.45)`。只用实色填充，不用 `backdrop-filter` 毛玻璃。键盘焦点框用 2px `colorPrimary`。

## 9. Element Plus（经典组件库）主题（`element-plus`）

来源：Element Plus 官方设计指南 `https://element-plus.org/zh-CN/guide/design`（一致、反馈、效率、可控四大原则）与 `/zh-CN/guide/nav`（导航指南），对照 `element-plus@2.14.10` 官方 `theme-chalk` CSS 变量（`base.css`、`dark/css-vars.css` 以及 `el-button`、`el-input`、`el-menu`、`el-tabs`、`el-dialog`、`el-dropdown`、`el-card`、`el-link` 样式表）。

- 色彩：Element 蓝 `colorPrimary` `#409eff`（深浅色相同），官方色阶 `light-3`（浅 `#79bbff` / 深 `#3375b9`）、`light-5`（`#a0cfff` / `#2a598a`）、`light-7`（`#c6e2ff` / `#213d5b`）、`light-9`（`#ecf5ff` / `#18222b`）、`dark-2`（`#337ecc` / `#66b1ff`）。表面用 `bg-color-page` `#f2f3f5`（深 `#0a0a0a`）、`bg-color` `#ffffff`（深 `#141414`）、`bg-color-overlay` `#ffffff`（深 `#1d1e1f`）。文字用 `text-color-primary` `#303133`（深 `#e5eaf3`）、`text-color-regular` `#606266`（深 `#cfd3dc`）、`text-color-secondary` `#909399`（深 `#a3a6ad`）。描边用 `border-color` `#dcdfe6`（深 `#4c4d4f`）、`light` `#e4e7ed`（深 `#414243`）、`lighter` `#ebeef5`（深 `#363637`）。状态色用官方 `color-success` `#67c23a`、`color-warning` `#e6a23c`、`color-danger`/`color-error` `#f56c6c`、`color-info` `#909399` 及各自色阶。
- 圆角：`border-radius-base` 4px（按钮、输入框、弹窗、下拉面板、用户气泡）、`border-radius-small` 2px（小徽标、子菜单项）、`border-radius-round` 20px 与圆形 100%。
- 尺寸与间距：`component-size` 32px（small 24px、large 40px），默认按钮内边距 `8px 15px`，下拉项 `5px 16px`、行高 22px，弹窗主内边距 `16px`。侧栏菜单项高通过 `--el-menu-item-height` 收成 44px（官方默认 56px），兼顾信息密度。
- 排版：官方字体栈 `"Helvetica Neue", Helvetica, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", Arial, sans-serif`，主字号 14px、主行高 24px；`font-weight-primary` 为 **500**（按钮、Tabs 用 500，正文用 400）。正文标题用 20/28、18/26、16/24，字重 500–600。
- 动效：官方 `transition-duration` 300ms 与 `fast` 200ms（按钮 `100ms` 过渡），曲线 `cubic-bezier(0.645, 0.045, 0.355, 1)`（`ease-in-out-bezier`）与 `cubic-bezier(0.23, 1, 0.32, 1)`（`fast-bezier`）；支持 `prefers-reduced-motion`。
- 组件：主按钮高 32px、4px 圆角、左右 15px 内边距、字重 500，`#409eff` 底，悬停 `light-3`（`#79bbff` / 深 `#3375b9`），按下 `dark-2`，禁用按官方用 `light-5` 浅蓝底配白图标。侧栏按 Element `Menu`：`menu-bg-color` 底、`text-color-primary` 文字，`light-9` 浅蓝底悬停配蓝字，选中项用 `#409eff` 蓝字蓝图标配浅蓝底（选中行样式只作用于当前行盒子，展开项目子树不串色）。顶栏 Tabs 用 `el-tabs` 500 字重标签、蓝字选中/悬停与 2px 蓝色 active bar。输入卡片按 `el-input__wrapper` / `el-textarea__inner` 做：`#fff`（深 `#141414`）底、`#dcdfe6`（深 `#4c4d4f`）边、`#c0c4cc` 悬停边，聚焦是干净的 1px `#409eff` 边线，不加外发光晕。默认（次）按钮如模型/思考按钮用容器底加 `#dcdfe6` 边，悬停变成 `light-9` 底、`light-7` 边与蓝字。用户气泡用 `light-9` 底、`light-7` 细边和 4px 圆角。
- 阴影与焦点：弹窗用官方 `box-shadow`（`0 12px 32px 4px ..., 0 8px 20px ...`），下拉菜单和卡片用 `box-shadow-light`（`0 0 12px ...`）；下拉项悬停按 `menuItem-hover-fill`（`light-9`）配 `menuItem-hover-color`（`#409eff`）。弹窗遮罩用 `overlay-color-lighter` `rgba(0, 0, 0, 0.5)`，不用毛玻璃模糊。焦点框按 `el-button:focus-visible` 用 2px 主题蓝。

## 10. King Design（金山云设计系统）主题（`kingdesign`）

来源：King Design 官方设计规范 `https://design.ksyun.com/docs/design/about/`（含 `guide-9` 色彩系统、`guide-4` 字体和排版、`guide-3` 间距，以及「高效、统一、灵活」设计原则）和官方开源代码 `ksc-fe/kpc`（`@king-design/react@3.8.0` 的 `styles/theme.js`、`palette` 色阶函数、`styles/global.js`，以及 Button、Input、Menu、Tabs、Dialog、Dropdown 与 AI `Bubble`、`Sender` 的 `styles.js`；另有 `@king-design/themes@1.0.9`）。

- 色彩：主题色取 `color.primary` `#0091ea`（规范浅色模式用 blue50），色阶严格按官方 Chroma HSV `palette` 算法推导：`palette(-1)` blue40 `#36acef`（按钮悬停）、`palette(+1)` blue60 `#0079c9`（浅色按下、深色主色——规范规定深色模式用 blue60，白字对比度 4.59:1 达标）、`palette(+2)` blue70 `#0063a8`（深色按下）、`palette(-4)` blue10 `#e6f7ff`（浅色菜单选中底）、blue20 `#a9dffa`。链接与选中文字在浅色用 blue60 `#0079c9`（白底对比度 4.59:1，满足规范 WCAG AA），深色用 blue30 `#6ec6f4`。深色表面取自 KPC 深色 Menu 色板（容器 `#1c1c20`、`darkBorder` `#2f2f36`、次级文字 `#aeaeb9`），页面底色 `#131418`；浅色用 `color.bg` `#f3f5f6` 与 `#ffffff` 容器。文字 token：`color.title` `#151b1e`、`color.text` `#3c4449`、`color.ghost` `#737373`、`placeholder` `#bec3c5`，禁用用 `disabledBg` `#f0f2f4` 配 `#bec3c5`。状态色用 `color.success` `#36b342`、`color.warning` `#ff9a05`、`color.danger` `#ff4433` 及各自 HSV 色阶。遵循规范「颜色用不透明实色，透明度只用于遮罩与阴影」。
- 圆角：`borderRadius` 4px（按钮、输入框、菜单项、弹窗外壳、下拉面板）、`largeBorderRadius` 6px（分组卡片）、Bubble 官方 8px 圆角、Sender 官方 12px 外壳圆角。
- 间距：按 `guide-3` 8px 网格 —— 组件与模块间距 16px、大模块分隔 24px；弹窗头部高 `52px`、正文内边距 `24px`；菜单项内边距 `0 12px`；默认控件高 `32px`（large 40px）。
- 排版：KPC `global.js` 字体栈（`-apple-system`、`BlinkMacSystemFont`、`SF Pro SC`、`SF Pro Text`、`Helvetica Neue`、`PingFang SC`、`Microsoft YaHei` 等），正文与对话主字号按规范用 14px、行高 1.5（气泡正文按 `bubble/styles.js` 用 1.6），紧凑标签与下拉项用 12px。正文 400，标题与弹窗头按官方 `header.fontWeight` 用 500，强调 600。
- 动效：官方 `theme.transition` —— small `100ms cubic-bezier(0.42, 0, 0.58, 1)`，middle / large `200ms` / `300ms cubic-bezier(0.25, 0.1, 0.25, 1)`；支持 `prefers-reduced-motion`。
- 组件：主按钮高 32px、4px 圆角、`0 16px` 内边距，`#0091ea` 常态、`#36acef` 悬停、`#0079c9` 按下（均来自源码 `palette`）；默认次按钮用容器底配 `#d0d5d9` 边，悬停变蓝边蓝字。侧栏按 `menu.light`：40px 行高、`#f3f5f6` 悬停、blue10 `#e6f7ff` 选中底配主色蓝字与蓝图标，选中样式严格只作用于当前行盒子，展开子树不染背景。顶栏 Tab 按 KPC Tabs 用 2px 主色选中条。输入卡片按官方 AI **Sender** 组件还原：12px 圆角、官方同款青蓝紫渐变边框（`101.07deg`，`#00DDDD` → `#5370FF` → `#712FFF`，常态 50% 透明、悬停与聚焦变为实色渐变）与 Sender 阴影配方，去掉了 `backdrop-filter` 毛玻璃。用户气泡用 `Bubble` 官方 `filledBg` `#ECF4FF` 底、8px 圆角、12px 内边距和 1.6 行高。行内代码用 Bubble 的 `markdownCodeBg` `#eef2f6` 与 `markdownCodeColor` `#2f4554`。
- 阴影、焦点与弹窗：弹窗用 `largeBoxShadow`，下拉菜单用 `middleBoxShadow`（`0 2px 16px 2px ...`），小浮层用 `boxShadow`；下拉行高 32px、`0 12px` 内边距、`color.bg` 中性灰悬停。焦点框遵循 `guide-9`：浅色用 blue50 `#0091ea` 描边，深色用白色 `#ffffff` 描边。纯实色/alpha 填充，零 `backdrop-filter` 毛玻璃。

## 各主题「偏好设置」弹窗与下拉菜单适配（0.11.0）

这些早期接入的主题原来的设置页有几个共同问题：外壳和导航圆角都是 3px、尺寸固定在 `1054×704`、行内边距只有 6px、行过渡是 `0s`、组标题顶上塞了 32px 内边距、弹窗字体退回系统默认。现在各按各的设计规范改，`stock` 不动，也不加毛玻璃：

- Kimi Code：16px 弹窗圆角，12px 的 `--kimi-surface` 灰底分组卡片，侧栏用 `--kimi-rail` 底和 6px 行圆角。沿用 Kimi `hover < selected` 的中性灰选中做法，不用蓝底；链接蓝只出现在悬停值和选中勾上，过渡 150ms ease。
- dsh（DeepSeek Harness）：弹窗外壳 20px 圆角、卡片 16px（`--dsh-layer2`）、导航与菜单项 12px；选中行和 dsh 会话列表一样用 `--dsh-hover`（`interactive-bg-hover`）底配 DeepSeek 蓝图标。关闭钮复用 dsh 的 `.add` 圆形灰底按钮（`--dsh-selector`，圆角 50%），过渡用源码里的 150ms ease。
- Arco Design（取自官方 `Modal` 和 `Dropdown` CSS）：
  - Modal：外壳和卡片 4px 圆角（`border-radius-medium`），控件和导航 2px（`--border-radius-small`）；头部按官方 48px 高、底部 1px 边、`0 20px` 内边距，标题 16px、字重 500，全文行高 1.5715。左栏导航 40px 高、`0 12px` 内边距，选中为 `fill-2` 底配蓝字蓝图标、字重 500，悬停不改字色；过渡 100ms `cubic-bezier(0,0,1,1)`，弹窗出现用 `0.2s cubic-bezier(0.34,0.69,0.1,1)`。
  - 下拉菜单照 `.arco-dropdown-menu` 的规格写，与侧栏菜单分开：`color-bg-popup` 底，圆角 4px、内边距 `4px 0`，菜单项高 36px、`0 12px` 内边距，悬停整行 `fill-2` 灰底；选中项只加粗到 500、不铺底，带蓝色勾，键盘焦点是 2px 蓝色内描边。
- TDesign：容器和卡片 6px 圆角、控件 3px，字体显式用 `--td-font-ui`。字重只用 400 和 600（改掉默认 500），行高都是字号加 8px（14/22、12/20、16/24）。左栏选中照 TDesign 侧栏做：`active-bg` 灰底、inset 2px 品牌蓝左竖条、蓝图标。动效用官方 `200ms` 的 `--td-ease-standard` 和 `--td-ease-out`；下拉选中项用 `--td-brand-soft-bg` 淡蓝底配 `--td-link` 蓝字。
- Material 3、Fluent 2、Ant Design、Element Plus 与 King Design：新增主题自带同风格弹窗与菜单规则（M3 的 `surface-container` 分层与全圆角药丸；Fluent 2 的 `DialogSurface` 8px 外壳与 `MenuPopover`；Ant Design 的 8px 浮层外壳与菜单选中；Element Plus 的 4px 圆角 `el-dialog` 与 `light-9` 悬停下拉项）。

## 发布到 npm

发布走 GitHub Actions 的 npm trusted publishing（OIDC），推 `vX.Y.Z` tag 且 `gate` 绿了才发。npm 规定包必须先存在才能配 trusted publisher，所以首版要在你本地手动发一次，之后都走 tag。完整引导与发版步骤见 [`docs/releasing.md`](docs/releasing.md)（英文）。

## 开发与安装

本地开发时以文件夹方式安装（路径按你的实际目录调整）：

```bash
pi-roam plugin install /Users/lilianda/develop/pi-roam-skins --yes
```

修改源码后执行检查和测试：

```bash
npm install --ignore-scripts
npm run format
npm run check
npm test
```

让改动在当前运行的 Pi 上生效：

```bash
pi-roam apply
```
