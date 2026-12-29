# Changelog

## [0.14.0]

- Added **Fluent 2 (Microsoft)** preset built from the official `https://fluent2.microsoft.design` specs (`color`, `color-tokens`, `typography`, `shapes`, `elevation`, `layout`, `motion`, `material`) and `@fluentui/tokens@1.0.0-alpha.25` / Fluent UI React v9 component CSS (`@fluentui/react-button@9.11.4`, `input@9.8.10`, `nav@9.4.11`, `menu@9.25.10`, `tabs@9.12.7`, `dialog@9.18.7`, `card@9.7.5`, `link@9.8.7`):
  - **Color**: Communication Blue brand ramp (`colorBrandBackground` `#0f6cbd` light / `#115ea3` dark, hover `#115ea3` / `#0f6cbd`, pressed `#0c3b5e`, selected `#0f548c`; `colorBrandForegroundLink` `#115ea3` / `#479ef5`; `colorCompoundBrandStroke` `#0f6cbd` / `#479ef5`), neutral surfaces (`colorNeutralBackground1` `#ffffff` / `#292929`, `Background2` `#fafafa` / `#1f1f1f`, `Background3` `#f5f5f5` / `#141414`, `Background4` `#f0f0f0` / `#0a0a0a`), foregrounds (`#242424` / `#ffffff` for foreground 1, `#424242` / `#d6d6d6` for foreground 2, `#616161` / `#adadad` for foreground 3), strokes (`#d1d1d1` / `#666666` for stroke 1, `#616161` / `#adadad` accessible bottom stroke), status colors from `colorStatusSuccess*` / `colorStatusWarning*` / `colorStatusDanger*`, and `colorBackgroundOverlay` smoke (`rgba(0,0,0,0.4)` light / `rgba(0,0,0,0.5)` dark).
  - **Shape**: `borderRadiusNone` 0, `Small` 2px, `Medium` 4px (buttons, inputs, dropdowns, menu items, nav items), `Large` 6px, `XLarge` 8px (dialogs, composer), `2XLarge` 12px (user bubble), `Circular` for pills.
  - **Spacing**: 4px base unit (`spacingNone` 0, `XXS` 2px, `XS` 4px, `SNudge` 6px, `S` 8px, `MNudge` 10px, `M` 12px, `L` 16px, `XL` 20px, `XXL` 24px, `XXXL` 32px).
  - **Typography**: `Segoe UI` base stack and `Consolas` monospace stack; Body 1 14px/20px regular 400, Body 1 Strong semibold 600, Caption 1 12px/16px, Subtitle 2 16px/22px semibold, Subtitle 1 20px/28px semibold, Title 3 24px/32px semibold; 0 letter-spacing.
  - **Motion**: official `durationUltraFast` 50ms, `durationFaster` 100ms, `durationNormal` 200ms, `durationGentle` 250ms with `curveEasyEase` `cubic-bezier(0.33, 0, 0.67, 1)` and `curveDecelerateMid` `cubic-bezier(0, 0, 0, 1)`; reduced-motion support.
  - **Components**: 4px-radius primary button (32px height, 12px horizontal padding, semibold label), Fluent Nav sidebar with 4px brand indicator bar on selected row and brand-colored icon, top tabs with 3px brand underline indicator, outline composer (`borderNeutralStroke1` with `colorNeutralStrokeAccessible` bottom border and 2px `colorCompoundBrandStroke` focus underline), subtle icon buttons, user bubble on `colorBrandBackground2`.
  - **Elevation & focus**: official `shadow2`/`shadow4` cards, `shadow16` menus, `shadow64` dialog on `colorNeutralBackground1` with 8px radius; 2px `colorStrokeFocus2` focus outlines (`#000000` light / `#ffffff` dark). Solid fills only, no `backdrop-filter`.
- Fixed expanded project trees in all seven presets: `[data-coding-item]` is the whole `<li>`, so `> div` also matched the nested subtree wrapper (`<div style="--rail-depth">`) and `:has(a[data-active])` matched any active descendant inside it. Opening a project or session therefore painted the entire subtree block with the selected fill, shadow, or brand left bar. Row fills and indicators now target only the row's own line box (`> div:first-child`) and its direct active link, scoped with `:where(:has(...))` so specificity stays unchanged, and row height lives on the line box instead of extra padding/height on `a`. Apple HIG's white-icon override is likewise limited to the active row's own icon.

## [0.13.0]

- Added **Material 3 (Google)** preset built from `@material/web@2.5.0` token and component CSS (`labs/gb/styles/{color,shape,space,typography,motion,elevation}`, `button/internal/*`, `ripple/internal/ripple-styles.css`):
  - **Color**: official M3 baseline roles — primary `#6750a4` (`#d0bcff` dark), `primary-container` `#eaddff` (`#4f378b`), secondary `#625b71` (`#ccc2dc`), `secondary-container` `#e8def8` (`#4a4458`), tertiary `#7d5260` (`#efb8c8`), error `#b3261e` (`#f2b8b5`), and the five `surface-container` levels (`#f7f2fa` → `#ece6e0` light, `#1d1b20` → `#36343b` dark) plus `on-surface` `#1d1b20` (`#e6e0e9`) and `outline` `#79747e` (`#938f99`).
  - **Shape**: official corner scale — `xs` 4px, `sm` 8px, `md` 12px, `lg` 16px, `lg-increased` 20px, `xl` 28px, `full` (used for buttons, nav pills, and the composer card).
  - **Spacing**: official 8px space unit (`space-100`) with 25/50/75/125/150/175/200 steps.
  - **Typography**: `Roboto`/`Roboto Flex`/`Noto Sans` stack, body-md 14px/1.25rem with 0.015625rem tracking, label-large 14px/500, title-md 16px/500, headline-small 24px/32px; weights 400/500 only.
  - **Motion**: official easing `cubic-bezier(0.2, 0, 0, 1)` plus duration ladder short2 100ms / short4 200ms / medium1 250ms / medium2 300ms; M3 state-layer opacities (hover 0.08, pressed 0.12) drive hover and press feedback.
  - **Components**: filled button at 40px height with full corner radius, label-large type, 24px inline padding (16px with a leading icon); icon buttons 40px; list rows 40px with 12px radius and a `secondary-container` selected pill; filled text field 28px radius; user bubble in `primary-container` with 16px radius.
  - **Elevation**: official level-1/2 shadow recipes from `md-elevation-tokens.css`.
  - Settings modal and dropdown menus follow the same M3 language: 28px shell radius, 16px grouped cards on `surface-container-lowest`, 48px rows, full-radius pills for navigation and menu items.

## [0.12.4]

- Verified GitHub Actions OIDC trusted publishing under the package's strictest Publishing access setting (disallowing bypass-2FA tokens). Runtime themes are unchanged.

## [0.12.3]

- Updated English and Chinese `README.md` install sections now that `pi-roam-skins` is on npm: npm (`npm:pi-roam-skins`) is the primary install source, with the GitHub `git:` source kept as an alternative, plus update instructions (`Check for updates` / `pi-roam plugin update`). Marked the one-time trusted-publishing bootstrap complete in `docs/releasing.md`. Runtime themes are unchanged.

## [0.12.2]

- First release published by GitHub Actions using npm trusted publishing (OIDC) with automatic provenance; CI uses GitHub API source tarballs for SHA-256 repository compatibility. Runtime themes are unchanged from 0.12.1.

## [0.12.1]

- Added OIDC npm publishing via GitHub Actions (`.github/workflows/ci.yml`): `gate` runs format, `check`, `test`, and `npm pack --dry-run` on pushes/PRs; `publish` runs only on `v*` tags after `gate` passes, verifies tag/manifest/lockfile/CHANGELOG agreement via `scripts/release.ts`, and publishes source with `npm publish` using `id-token: write` (npm trusted publishing, no `NPM_TOKEN`, automatic provenance). Added `files` whitelist so only runtime plugin files ship, plus `docs/releasing.md` and `release:prepare`.
- Made English the default project language. Translated the `en` dropdown labels into English (previously Chinese labels appeared in the `en` catalog), rewrote the manifest and package `description` and the `plugin.json` title (`RoamSkin - Pi Theme Skins`) in English, and moved the main `README.md` to English with the full Chinese version kept at `README.zh-CN.md`. The `zh-Hans` message catalog is unchanged for Chinese locales.

## [0.12.0]

- Rebranded for a clear, attractive public identity: display title changed from generic "Design System Themes" to "RoamSkin · Pi 主题皮肤集", npm package / repository / folder names unified as `pi-roam-skins` (`package.json.name` plays no role in Pi Roam, while `plugin.json.name` `lilianda.kimilook` is deliberately unchanged so saved preset preferences and first-paint localStorage keys never reset).
- Updated manifest `description` (Chinese clear summary) and icon to official allowlisted `layers` (multi-theme stack). Added richer npm keywords (`pi-roam`, `theme`, `themes`, `skin`, `design-system`) alongside required `pi-roam-plugin`. README now leads with what it is and installation commands.

## [0.11.1]

- Fixed four Apple HIG issues after the modal and menu changes (apple scope only):
  - Dropdown double-blue highlight: previously `:hover` and `[data-highlighted]` both painted solid blue, producing two blue bars at once (and a loud blue bar auto-shown on menu open). Now solid blue belongs only to pointer `:hover`; keyboard `data-highlighted` uses a soft 20% blue tint with primary label color; checked item keeps a 10% blue tint with blue text/check.
  - Whole-modal blue focus ring: suppressed outline/outer glow on `[data-me="modal"][role="dialog"]:focus(-visible)` (keeps clean window shadow & hairline border), and softened row inner keyboard focus outline to a 45% alpha blue hairline ring.
  - Model picker dropdown (`searchable-dropdown`): styled popup (`12px` radius, Apple shadow), 40px search bar (13px input font, no harsh blue box-shadow on focused inner input), 32px options (`6px` radius, exact `[role="option"]` targeting so inner indicator spans aren't mis-styled), soft blue selected/highlighted tints and solid-blue hover.
  - Dark sidebar unselected session labels: lifted from 65% label-2 to full `label` color for better legibility on `#1C1C1E` rail.

## [0.11.0]

- Audited the preferences modal (`[data-me="modal"]`) across the other four presets (before: fixed 1054×704, 3px shell & item radius, 6px row padding, 0s row transitions, 32px hard heading top-padding, modal portal falling back to stock `-apple-system, "system-ui"` font instead of theme font stack). Each preset now styles its own settings modal & dropdown menus by its own design language (never Apple's blue pill), while `stock` stays 100% native:
  - Kimi Code: 16px shell radius, 12px soft-surface group cards on `--kimi-canvas` + `--kimi-rail` sidebar, 6px nav/close item radius. Keeps Kimi's documented fill hierarchy (`hover < selected`, neutral grey selected `fills.f2` with strong text, never blue background); explicit Kimi font stack; values turn Kimi link blue on row hover; neutral grey menu hover with blue check icon on selected item; restrained 150ms ease transitions & 180ms scale-fade modal entrance.
  - DeepSeek Harness (dsh): 20px modal shell radius (dsh large-surface scale), 16px `--dsh-layer2` cards with `--dsh-border-l2` hairlines, 12px nav/menu item radius, selected nav uses `--dsh-hover` (`interactive-bg-hover`) exactly as dsh's own session list does; close button reuses dsh's circular `.add` selector button tokens (`--dsh-selector` / `--dsh-selector-hover` at 50% radius); 150ms ease transitions (dsh's own transition timing) and 200ms entrance; DeepSeek blue active icon & hover values.
  - Arco Design: exact official `Modal` & `Dropdown` CSS specs from `@arco-design/web-react`: modal shell & cards 4px (`--border-radius-medium`), controls/nav items 2px (`--border-radius-small`); official Modal header 48px height with `1px` bottom border, `0 20px` padding, 16px / 500 title; modal line-height 1.5715; vertical nav 40px rows at `0 12px` with `fill-2` selected fill + `primary-6` blue label & icon + weight 500 (hover keeps text color per official rule); close button square 2px ghost icon; dropdown menus follow official `.arco-dropdown-menu` rather than vertical Menu: `color-bg-popup` background, 4px radius, `4px 0` padding, 36px item height at `0 12px` with `14px/36px`, selected item weight 500 with no fill, hover `fill-2` full-width grey bar, 2px inset blue `:focus-visible` box-shadow, and 100ms `cubic-bezier(0,0,1,1)` transitions with official Arco `0.2s cubic-bezier(0.34,0.69,0.1,1)` modal entrance.
  - TDesign: 6px medium container shell & card radius, 3px control radius, explicit `--td-font-ui` and 400 / 600 weights only (replacing Roam's 500 on selected nav); line-height = font-size + 8 on all text (label 14/22, desc 12/20, value 14/22, title 16/24, group header 12/20); sidebar active replicates TDesign's own `active-bg` + `inset 2px 0 0 0 var(--td-brand)` left brand bar + blue icon; motion uses official `200ms` `--td-ease-standard` and `--td-ease-out` tokens; dropdown selected item uses `--td-brand-soft-bg` + `--td-link` and neutral `--td-hover-bg` hover.
  - All four themes now get inner outlined `:focus-visible` rings inside cards (no clipped outer halos), pressed states, clamped modal width/height (`100vw/100dvh - 64px`), and `prefers-reduced-motion` opt-outs. Shared keyframes live in new `styles/modal.css`.

## [0.10.0]

- Overhauled the preferences modal (`[data-me="modal"]`) and dropdown menus for Apple HIG (`data-lilianda-theme="apple"` only; other presets untouched) in a native macOS System Settings style, zero backdrop-filter blur:
  - Size & shell: tunable `--look-me-w` (1120px) and `--look-me-h` (740px) constrained to `100vw - 64px` / `100dvh - 64px` (fixes fixed 66vw overflow on narrow windows), 236px left nav, 14px continuous rounded shell with `overflow: hidden` corner clipping and soft window shadow, stronger dimming backdrop (`22%` light / `52%` dark).
  - Inset Grouped cards & spacing: right pane on `systemGroupedBackground` (`#F2F2F7` light / `#1C1C1E` dark) with 10px-radius grouped cards (`#FFFFFF` light / `#2C2C2E` dark), hairline separators inside cards with last-row border removed; rows min-height 44px (HIG 44pt hit target), 14px horizontal padding (was 6px), description line-height 16px (was 15px), value font-size 13px; replaced 32px top-padding on section headings with 24px before each group and 8px between heading and card.
  - Colors: left nav labels `label` on unselected items with blue accent icons and Apple blue selected pill (white label & icon); close button becomes a 30px circular `systemFill` button; sign-out label uses Apple `systemRed` accessible variant; menu popup 10px radius with 5px padding, 28px / 13px items, light-blue checked highlight and classic macOS solid-blue hover with white text.
  - Motion: 260ms spring-like `cubic-bezier(0.2,0.8,0.2,1)` modal entrance scale-fade, 180ms backdrop fade, 180ms menu pop-in, 150ms row color/background transitions (rows previously snapped with `0s`), 100ms menu hover transitions, `scale(0.92)` close-button press, and `prefers-reduced-motion` disabling animations.

## [0.9.1]

- Made Apple HIG colors easier to tell apart from Arco (grey pill and blue buttons):
  - Sidebar selected row now uses HIG `selectedContentBackgroundColor` macOS key-window accent fill (`#0071e3`, white-on-blue contrast 4.7:1) with white 600 label and white icons, instead of a grey pill.
  - Unselected sidebar icons now actually receive App accent blue: fixed DOM target — icons live in `.rail_lead` `<span>` siblings of `<a>` inside `[data-coding-item]`, so earlier `a svg` selector missed them. Now targets sidebar `[data-coding-item] svg`.
  - Pane tabs selected label uses App accent blue text (HIG tab bar tint convention); transcript links & footnote chips explicitly use `linkColor` (`#0071e3` light / `#0a84ff` dark, subtle 10% blue tint chip behind footnotes).
  - Directly applies typography (14px / 21px / -0.15px tracking) and label color to `markdown-module_root` / `prose-module_root` containers and forces white text on nested elements inside blue user bubbles.

## [0.9.0]

- Adds Apple HIG（苹果设计规范） preset built from `https://developer.apple.com/cn/design/` (HIG 中文站 22 个章节原文：设计原则、颜色、深色模式、材质、字体排印、布局、动态效果、无障碍、按钮、边栏、列表和表格、文本栏、标签页栏等) and measured Apple developer portal CSS:
  - Typography: macOS native SF Pro + official Apple Chinese stack (`SF Pro SC` / `PingFang SC`) and `SF Mono`; macOS 内建文本样式 sizes (UI 13pt body, 11pt subheadline group labels, 标题 1 22/26, 标题 2 17/22, 标题 3 15/20) with official HIG macOS 字间距追踪值 (`-0.08px` at 13pt, `-0.15px` at 14pt, `+0.06px` at 11pt, `-0.43px` at 17pt, `-0.26px` at 22pt); weights 400/500/600 per HIG emphasis table (正文强调 = 中粗体 600), avoiding thin weights.
  - Colors & Dark Mode: HIG semantic roles (`label`, `label-2`, `placeholderText`, `separator`, `systemFill` RGB(120,120,128) ladder, `systemBlue`); light canvas pure white + `#F2F2F7` grouped sidebar, dark canvas pure `#000000` base with `#1C1C1E` / `#2C2C2E` elevated surfaces per Dark Mode 基本色/提升色 hierarchy; link blue `#0071e3` (4.7:1) / `#0A84FF` (5.76:1 on black); white-on-blue filled button & bubble color `#0071e3` (4.7:1 contrast, meeting the HIG ≥4.5:1 rule).
  - Sidebar (macOS source list): 28px rows, 6px continuous-style radius, 8px rail inset, 2px row gap; accent-colored sidebar icons per HIG Sidebars ("边栏图标默认使用 App 的强调色"), grey selected pill with label color at 600 weight.
  - Buttons & Motion: prominent accent button only for New and circular send; borderless macOS image-button treatment for `+`; all custom buttons include a pressed state (`:active` scale + darker fill on spring curve `cubic-bezier(0.2,0.8,0.2,1)`); 150ms `cubic-bezier(0.25,0.1,0.25,1)` color transitions; `prefers-reduced-motion` support; keyboard `keyboardFocusIndicatorColor` halo on `:focus-visible`.
  - Materials: zero `backdrop-filter` and zero blur — uses HIG Reduce Transparency equivalent opaque fills and systemFill backgrounds; colored states never carry alpha transparency (Dark Mode HIG).
  - Spacing & Measure: 44rem text measure (HIG 限制文本宽度以优化可读性) and 21px line-height for 14px prose (HIG 宽栏宽松行距); paragraph gap 14px, list item gap 6px, heading-before gaps 26/22/18px.

## [0.8.0]

- Adds Arco Design (ByteDance) as a brand-new preset built directly from `https://arco.design` design spec pages (设计价值观：清晰/一致/韵律/开放; 样式指南; 间距 Space 4/8/16/24) and official `@arco-design/web-react@2.66.20` production tokens & component CSS:
  - Exact resolved tokens from `arco.css` (255-variable palette ramps resolved programmatically): `#165dff` primary light / `#3c7eff` dark, `color-text-1..4` (`#1d2129`/`#4e5969`/`#86909c`/`#c9cdd4`), `color-bg-1..5` & `color-fill-1..4` surfaces.
  - Menu items follow `arco-menu-vertical` exact CSS: 40px line-height, `0 12px` padding, 4px bottom gap, `2px` radius, secondary text + tertiary icons; selected = `fill-2` grey background + primary blue label & icon at weight 500.
  - Buttons & send button follow `arco-btn`: 2px radius, primary `#165dff` fill with white icon (send is a 32×32px 2px-radius icon button rather than a circle), disabled state uses `primary-light-3` fill with white glyph (no opacity fade), and the signature Arco 100ms `cubic-bezier(0,0,1,1)` crisp transition.
  - Composer follows `arco-input` behavior: resting `fill-2` filled background with transparent border, hover `fill-3`, focus turns into solid `bg-2` white/`#232324` background + 1px `primary-6` blue border (no heavy glow ring). Unified single-card grid bottom row.
  - Typography & spacing per Arco spec: font stack Helvetica Neue / PingFang SC, 14px main / 12px min, weights 400/500/600, line-height 1.5715, paragraph gap 16px (Space medium), list gap 4px (Space mini); Arco Link hover `fill-2` highlight pill; Tabs underline indicator.
  - Plugin title set to "Design System Themes" and row title to "插件主题" so later themes don't need label renames.

## [0.7.0]

- Rebuilt TDesign theme from tdesign.tencent.com guideline chapters.
