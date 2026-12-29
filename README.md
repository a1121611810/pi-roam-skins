# RoamSkin - Pi Theme Skins

Seven theme presets for Pi Roam built from each project's source code or official design spec (Kimi Code, DeepSeek Harness, Arco Design, Apple HIG, Material 3, Fluent 2, and TDesign), plus Pi's stock look. Every preset follows light and dark mode and uses solid or alpha fills instead of backdrop blur.

**English** | [中文文档](README.zh-CN.md)

Repository: https://github.com/a1121611810/pi-roam-skins (package and repository name: `pi-roam-skins`).

## Install

Install from npm (recommended). On the Plugins page, choose Add plugin, enter `npm:pi-roam-skins`, preview with Look up, and install:

```bash
pi-roam plugin install npm:pi-roam-skins --yes
```

You can also install directly from GitHub:

```bash
pi-roam plugin install git:github.com/a1121611810/pi-roam-skins --yes
```

Requirement for `npm:` sources: Pi Roam looks for `npm` next to the Node binary that runs the Pi server. If your Pi was started with a bare `node` runtime that does not bundle `npm`, `npm:` sources are refused (`npm isn't available to this Pi`); start Pi with a full Node 26.15.1+ distribution that includes `npm` for the npm install command to work. The git source above only requires `git`.

After installing, open Preferences > Appearance and switch themes in the Plugin theme dropdown. The default catalog is English; a Chinese (`zh-Hans`) catalog is also included for Chinese locales. To update later, use Check for updates on the Plugins page or run `pi-roam plugin update`.

## Presets at a glance

The dropdown has eight options: seven themes plus stock Pi. Styles use solid or alpha fills only, with no `backdrop-filter` blur. The composer stays in normal document flow and never floats over the transcript.

## Where to switch

Click your account name in the top-right corner to open Preferences, then find Plugin theme under Appearance. The eight options are:

- Kimi Code (Moonshot AI) (`kimi`, default): follows Pi's light/dark setting.
- DeepSeek Harness (dsh) (`dsh`): follows Pi's light/dark setting, matching dsh's default `system` appearance preference.
- Arco Design (ByteDance) (`arco`): Arco blue `#165dff`, 2px radii, and 100ms transitions; follows Pi's light/dark setting.
- Apple HIG (`apple`): macOS source-list sidebar, SF Pro tracking, and blue bubbles; follows Pi's light/dark setting.
- Material 3 (Google) (`m3`): M3 baseline purple `#6750a4`, full-radius pills, and surface-container layers; follows Pi's light/dark setting.
- Fluent 2 (Microsoft) (`fluent2`): Communication Blue `#0f6cbd`, Segoe UI type ramp, 4px control radii, and Fluent Nav indicator bars; follows Pi's light/dark setting.
- TDesign (`tdesign`): Tencent blue `#0052d9` and compact enterprise radii; follows Pi's light/dark setting.
- Stock (turn off plugin theme) (`stock`): removes the root attribute on `<html>` to restore Pi's own look.

Preferences are stored per person on the server. A `localStorage` cache and a `<head>` pre-paint script apply the saved preset before first paint so refresh doesn't flash the stock look. All CSS loads from same-origin `<link>` stylesheets with no inline styles, which satisfies Roam's CSP.

## 1. Kimi Code theme

Source: [MoonshotAI/kimi-code](https://github.com/MoonshotAI/kimi-code) (MIT), commit `ad911e3`, `apps/desktop/src/renderer`.

- Palette and typography (`ui/style.css`, `ui/markdown-tokens.css`): dark surfaces `#121212` and `#0d0d0d`, light rail `#f9fbfc`, accents `#1a88ff` and `#1783ff`, links `#47a0ff` and `#0a5ad0`; 14px/22px body text; 20/18/16px headings at weight 600.
- Components (`SessionRow.vue`, `Composer.vue`, `ComposerToolbar.vue`, `ChatPane.vue`): 270px sidebar, 6px row radius, 13px/450 title, 12px timestamp; 32px-radius input and 32px black/white circular send button with a separate stop button; 32px transparent model pill with blue thinking-level text; user bubble `.u-bub` with 12px radius and `10px 12px` padding.

## 2. DeepSeek Harness (dsh) theme

Source: [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness), tag `dsh-v0.3.0-rc.4` (commit `22a53e1`, matching the locally installed dsh desktop app).

| Part | Original source value (file) |
| --- | --- |
| Palette (`ui-theme/styles/design-platform.css`) | Main surface `#ffffff` light / `rgb(21,21,23)` `#151517` dark; rail `rgb(249,250,251)` light / `rgb(27,27,28)` dark; input and overlay `input-major` `#fff` light / `rgb(44,44,46)` `#2c2c2e` dark; text `#0f1115` (dark `#fafafc`), secondary `#61666b` (dark `#cfd3d6`); DeepSeek blue link `rgb(65,118,230)` `#4176e6` (dark `rgb(122,170,255)` `#7aaaff`) |
| User bubble (`UserMessageBubble.module.css`) | Pale blue `deepseek-50` `rgb(237,243,254)` `#edf3fe` light, `#2c2c2e` dark; 20px radius (`--dsw-radius-xl`), `10px 16px` padding, 14px font, 22px line height |
| Input (`InputBar.module.css` `.card`) | 28px radius (`--dsw-radius-panel`), `border: 0` with `elevation-soft` shadow (`0 0 0 0.5px` `border-l2` ring plus two soft glows), `#ffffff` / `#2c2c2e` background |
| Send / stop (`InputBar.module.css` `.primary`) | 32px circle in DeepSeek blue with white icon (`#4176e6` light, `#7aaaff` dark; hover darkens or lightens inversely), disabled keeps blue fill with `opacity: 0.4`; stop button matches send |
| Attach `+` (`InputBar.module.css` `.add`) | 32px circle in `specific-selector` grey (`rgb(245,246,247)` light / `rgb(53,54,56)` dark) |
| Model / thinking pill (`ModelSelect.module.css` `.trigger`) | 28px tall, 8px radius (`--dsw-radius-sm`), transparent fill, secondary grey 13px/20px at weight 400; thinking level uses caption grey, not Kimi's blue |
| Sidebar rows (`Rows.module.css`, `columns.ts`) | Default width 280px, 32px row height, 12px radius, 14px/20px title at weight 400; hover and selection both use `interactive-bg-hover` (`rgba(38,49,72,0.06)` light / `rgba(255,255,255,0.08)` dark, neutral grey) |
| Markdown (`MarkdownText.module.css`, `gradient-shadow-text.css`) | Body 14px/24px; h1–h3 at weight 700 (21/19/18px) with `32px 0 16px` margins; h4–h6 at weight 600, 14px/24px; 16px paragraph and list gaps, 18px list indent, 6px item gap, 4px nested list gap; links at weight 500 with dashed underline on hover; inline code 8px radius with `0.5px` l1 border, `padding: 0 5px`, `0.875em` font; code block 16px radius, `16px` padding, 11px/19px code font, `#f9fafb` / `#1b1b1c` background |
| Syntax colors (`shiki.css`) | Shiki variables: keyword pink `#d6336c` / `#faa2c1`, string green `#2f9e44` / `#69db7c`, function purple `#6741d9` / `#b197fc`, constant blue `#1c7ed6` / `#4dabf7`, parameter orange `#e8590c` / `#ffa94d` |
| Fonts (`base.css`) | System PingFang stack for text; code `'SF Mono', 'JetBrains Mono', 'Fira Code', Consolas…`. Per dsh's own comment, no bare `monospace` at the end so Chinese text on Windows doesn't fall back to SimSun |

## 3. TDesign (Tencent) theme

Source: TDesign's six online spec chapters (`tdesign.tencent.com/design/`: values, color, dark mode, typography, layout, motion), cross-checked against the `Tencent/tdesign-common` token repo and the official `tdesign-web-components` npm package (MIT).

How each chapter is applied:

- Color and dark mode (Color / Dark):
  - Light uses Gray1 `#f3f3f3` page ground with white sidebar, top bar, input, and bubbles, separated by `1px` `#e8e8e8` hairlines instead of heavy shadows. Tencent blue `#0052d9` is reserved for links, focus, primary actions, and selected indicators.
  - Dark follows TDesign's rule to avoid high-saturation vibration on dark surfaces, using official BlueGray (neutral grey mixed with 8–12% brand blue): page `#15181d`, sidebar container `#20232b`, raised cards and input `#272b34`; text opacity 90% / 60% / 40% / 26%; links `#699ef5`.
  - Menu selection follows the official semantic token pattern (`text-color-primary` on selected grey fill) plus a 2px brand-blue left indicator drawn outside the content so it never overlaps icons or text.
- Typography and scale (Fonts):
  - Font stack `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Hiragino Sans GB", ...`; `-apple-system` gives SF for Latin text and PingFang for Chinese on macOS.
  - Weights are limited to 400 and 600. Scale is limited to 12 / 14 / 16 / 20px, and line-height is always font-size + 8px (14→22px, 12→20px, 16→24px, 20→28px). Numbers use `tabular-nums`.
- Layout and spacing (Layout): 8px grid with 4/12 auxiliary steps: 8px rail inset, 4px item gap, 12px composer padding, 8px footer gap, and 12/16/20/24px block gaps. Sidebar width respects Roam's 240px minimum.
- Motion (Motion):
  - Two desktop durations: 200ms for micro-interactions, buttons, and fades; 240ms for menu rows and tab switches.
  - Official easing curves: standard `cubic-bezier(.38, 0, .24, 1)`, ease-out `cubic-bezier(0, 0, .15, 1)`, and `linear`.
  - Applied only to hover, selected, and focus transitions, with no decorative animation.
- Composer layout: one 16px-radius card built with CSS Grid. In the footer, `+` is on the left, model and thinking sit next to it, and usage stats plus the blue send circle are on the right, all inside the border.

## 4. Arco Design (ByteDance) theme (`arco`)

Source: official spec pages at `https://arco.design` (`/docs/spec/values-of-arcodesign` on "clear, consistent, rhythmic, open", `/docs/spec/style-guideline`, `/docs/spec/space`, `/docs/spec/tabs`) and the official `@arco-design/web-react@2.66.20` package (`dist/css/arco.css` plus Button, Menu, Input, Link, Tabs, Typography, and Card styles).

- Color: Arco blue `#165dff` (`#3c7eff` dark), hover `#4080ff`, active `#0e42d2`; four text levels `color-text-1..4` (`#1d2129` / `#4e5969` / `#86909c` / `#c9cdd4` light); page fill `fill-1` `#f7f8fa` (`#17171a` dark), menu surface `menu-light-bg` white (`#232324` dark).
- Sidebar menu (`arco-menu-vertical`): 40px line-height, `padding: 0 12px`, 4px item gap, 2px radius. Default text `color-text-2` and icons `color-text-3`; hover changes `fill-2` background without changing text color; selected item is a `fill-2` grey fill with Arco blue label and icon at weight 500.
- Buttons and send (`arco-btn`): 2px radius, 14px font, weight 400, `all 0.1s cubic-bezier(0, 0, 1, 1)` transition. Send is a 32×32px square primary button with 2px radius; disabled uses `primary-light-3` fill with a white icon; New is a solid primary button.
- Input (`arco-input`): resting `fill-2` grey fill with a transparent border, hover `fill-3`, focus changes to a white (`#232324` dark) background with a 1px `#165dff` blue border and no wide glow ring. One 4px-radius Grid card with `+`, model/thinking, stats, and send on the same footer row.
- Typography (`Typography` and style spec): font stack `'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', Arial, sans-serif`; main size 14px, minimum 12px, 2–4px scale steps, line-height 1.5715 (14px→22px); 16px paragraph gap (Space medium), 4px list gap (Space mini); weights 400 / 500 / 600 (500 for headings and selection, 600 for emphasis).
- Links and Tabs: links get a `fill-2` highlight pill on hover and no underline; Tabs use the default underline indicator (blue label with a 2px blue bottom bar when selected).

## 5. Material 3 (Google) theme (`m3`)

Source: `@material/web@2.5.0` token and component CSS (`labs/gb/styles/{color,shape,space,typography,motion,elevation}`, `button/internal/*`, `ripple/internal/ripple-styles.css`).

- Color: official M3 baseline roles. Primary `#6750a4` (`#d0bcff` dark), `primary-container` `#eaddff` (`#4f378b`), secondary `#625b71` (`#ccc2dc`), `secondary-container` `#e8def8` (`#4a4458`), tertiary `#7d5260` (`#efb8c8`), error `#b3261e` (`#f2b8b5`). Surfaces use the five `surface-container` levels (`#f7f2fa` / `#f3edf7` / `#ece6f0` light, `#1d1b20` / `#211f26` / `#2b2930` dark) with `on-surface` `#1d1b20` (`#e6e0e9`), `on-surface-variant` `#49454f` (`#cac4d0`), and `outline` `#79747e` (`#938f99`).
- Shape: official corner scale — `xs` 4px, `sm` 8px, `md` 12px, `lg` 16px, `lg-increased` 20px, `xl` 28px, `full`. Full radius is used for buttons, nav pills, menu items, and the composer card.
- Spacing: official 8px space unit with 25/50/75/125/150/175/200 steps.
- Typography: `Roboto` / `Roboto Flex` / `Noto Sans` stack. Body medium is 14px with a 1.25rem line height and 0.015625rem tracking, label large 14px at weight 500, title medium 16px at weight 500, headline small 24px/32px. Weights stay at 400 and 500.
- Motion: official easing `cubic-bezier(0.2, 0, 0, 1)`, durations 100ms / 200ms / 250ms / 300ms, and M3 state layers (hover 0.08, pressed 0.12) drive hover and press feedback.
- Components: filled button 40px tall with full corner radius, label-large type, 24px inline padding (16px with a leading icon); 40px icon buttons; list rows 40px with 12px radius and a `secondary-container` selected pill; filled text field with 28px radius; user bubble in `primary-container` with 16px radius.
- Elevation: official level 1 and 2 shadow recipes.
- Settings modal and dropdown menus follow the same language: 28px shell radius, 16px grouped cards on `surface-container-lowest`, 48px rows, and full-radius pills for navigation and menu items.

## 6. Fluent 2 (Microsoft) theme (`fluent2`)

Source: official specs at `https://fluent2.microsoft.design` (`/color`, `/color-tokens`, `/typography`, `/shapes`, `/elevation`, `/layout`, `/motion`, `/material`, plus React Button, Input, Nav, Menu, Tablist, and Dialog component guidance) and `@fluentui/tokens@1.0.0-alpha.25` / Fluent UI React v9 component CSS (`@fluentui/react-button@9.11.4`, `input@9.8.10`, `nav@9.4.11`, `menu@9.25.10`, `tabs@9.12.7`, `dialog@9.18.7`, `card@9.7.5`, `link@9.8.7`).

- Color: Communication Blue brand ramp — `colorBrandBackground` `#0f6cbd` light (`#115ea3` dark), hover `#115ea3` (`#0f6cbd` dark), pressed `#0c3b5e`, selected `#0f548c`; `colorBrandForeground1` `#0f6cbd` (`#479ef5` dark); links `colorBrandForegroundLink` `#115ea3` (`#479ef5` dark), underline on hover. Neutral surfaces use `colorNeutralBackground1` `#ffffff` (`#292929` dark) and `Background2`–`4` (`#fafafa`/`#f5f5f5`/`#f0f0f0` light, `#1f1f1f`/`#141414`/`#0a0a0a` dark). Text uses `colorNeutralForeground1` `#242424` (`#ffffff`), `Foreground2` `#424242` (`#d6d6d6`), `Foreground3` `#616161` (`#adadad`). Strokes use `colorNeutralStroke1` `#d1d1d1` (`#666666`) with `colorNeutralStrokeAccessible` `#616161` (`#adadad`) bottom border on outline fields. Status colors come from `colorStatusSuccess*`, `colorStatusWarning*`, and `colorStatusDanger*`.
- Shape: official corner tokens from `@fluentui/tokens` — `borderRadiusNone` 0, `Small` 2px, `Medium` 4px (default for buttons, dropdowns, inputs, nav items, and menu items), `Large` 6px, `XLarge` 8px (dialogs and composer), `2XLarge` 12px, and `Circular` for pills.
- Spacing: 4px base ramp with `XXS` 2px, `XS` 4px, `SNudge` 6px, `S` 8px, `MNudge` 10px, `M` 12px, `L` 16px, `XL` 20px, `XXL` 24px, and `XXXL` 32px steps.
- Typography: `Segoe UI` stack with `Consolas` / monospace for code. Body 1 is 14px/20px at weight 400, Body 1 Strong semibold 600 (buttons and selected nav items), Caption 1 is 12px/16px, Subtitle 2 is 16px/22px semibold, Subtitle 1 is 20px/28px semibold, and Title 3 is 24px/32px semibold. Letter-spacing stays at 0 and labels use sentence case.
- Motion: official durations `ultraFast` 50ms, `faster` 100ms, `normal` 200ms, and `gentle` 250ms with `curveEasyEase` `cubic-bezier(0.33, 0, 0.67, 1)` and `curveDecelerateMid` `cubic-bezier(0, 0, 0, 1)`; `prefers-reduced-motion` disables transitions.
- Components: medium primary button 32px tall, 4px radius, 12px inline padding, semibold label, and exact brand rest/hover/pressed/disabled colors. Sidebar uses the Fluent `NavDrawer` surface (`#f0f0f0` light / `#0a0a0a` dark) with `NavItem` rows — a 4×20px-style inset brand bar on the selected row, brand icon, and semibold text. Top tabs use a 3px `colorCompoundBrandStroke` underline indicator. The composer is a Fluent outline field (1px `stroke1` border, accessible bottom stroke, 8px `borderRadiusXLarge`, and a 2px `colorCompoundBrandStroke` underline on focus-within). The user bubble uses `colorBrandBackground2` (`#ebf3fc` light / `#082338` dark) with 12px corners.
- Elevation and material: solid surfaces only (Fluent solid material, no acrylic blur or `backdrop-filter`). Cards use `shadow2`/`shadow4` with hairline borders, menus use `MenuPopover` `shadow16` and 4px radius, dialogs use `DialogSurface` `shadow64` and 8px radius over `colorBackgroundOverlay` smoke (`rgba(0,0,0,0.4)` light / `rgba(0,0,0,0.5)` dark).
- Focus: Fluent 2px focus ring in `colorStrokeFocus2` (`#000000` light / `#ffffff` dark) rather than changing a control's fill.

## 7. Apple HIG (Human Interface Guidelines) theme (`apple`)

Source: 22 chapters of the Chinese Human Interface Guidelines at `https://developer.apple.com/cn/design/` (design principles, color, dark mode, materials, typography, layout, motion, accessibility, buttons, sidebars, lists and tables, text fields, tab bars), plus measured stylesheets and navigation computed styles on `developer.apple.com`.

- Design principles: simplicity, familiarity, and craft, expressed through removing extra decoration, using macOS source lists and push buttons, and giving buttons a small crisp press spring.
- Typography (macOS text styles and tracking table): font stack `-apple-system / SF Pro Text / SF Pro SC / PingFang SC` (Apple's Chinese web stack) with `SF Mono` for code. UI body is 13pt with `-0.08px` tracking; group labels 11pt at weight 600 with `+0.06px` tracking. Chat prose is 14px with a relaxed 21px line-height (`-0.15px` tracking, following HIG's relaxed leading advice for wide columns). Headings: h1 22/26 (`-0.26px`), h2 17/22 (`-0.43px`), h3 15/20 (`-0.23px`). Emphasis uses semibold 600 rather than light weights.
- Color and dark mode: light uses pure `#FFFFFF` canvas with `#F2F2F7` sidebar; dark uses HIG base/elevated layering with pure `#000000` base and `#1C1C1E` elevated surfaces. Text uses `label`, `label-2`, and `placeholderText`; separators use `separator` (`rgba(60,60,67,0.12)` / `rgba(84,84,88,0.6)`). Links follow `linkColor` at `#0071e3` light (4.7:1 contrast) and `#0A84FF` dark (5.76:1 on black), meeting HIG's ≥4.5:1 text contrast rule.
- Materials: no `backdrop-filter` blur. Uses HIG's Reduce Transparency equivalent: solid surfaces and `systemFill` (`rgb(120,120,128)` at four alpha steps) for neutral controls. Colored primary buttons carry no alpha so their color doesn't drift over dark backgrounds.
- Sidebar: macOS Source List at 28px row height, 6px radius, 8px outer inset, 2px row gap. Icons use the app accent blue; selected row is a blue pill with white label and icon (`selectedContentBackgroundColor` approach at `#0071e3`, 4.7:1 white-on-blue contrast). Group labels are 11pt semibold secondary text; active tabs and links also use Apple blue.
- Buttons and composer card: New is a solid blue push button; send is a 30px circular blue icon button (white icon, `systemFill` grey when disabled); attach `+` is a borderless image button that shows a grey circle on hover. The composer is one 18px-radius hairline-bordered card with a blue border and light ring on focus; keyboard `:focus-visible` shows a `keyboardFocusIndicatorColor` ring.
- Press and motion: custom buttons have `:active` scale and darker fills on a 220ms `cubic-bezier(0.2,0.8,0.2,1)` curve, matching HIG's pressed-state rule; color transitions run `150ms cubic-bezier(0.25,0.1,0.25,1)`; `prefers-reduced-motion: reduce` disables motion.

### Preferences modal and menu styling for Apple HIG (0.10.0)

Active only under `apple`. Styled after macOS System Settings' Inset Grouped List, without blur or `backdrop-filter`.

- Size: shell width/height use `min(--look-me-w, 100vw - 64px)` × `min(--look-me-h, 100dvh - 64px)` (default 1120 × 740px), adjustable through `--look-me-w` and `--look-me-h`. Shell radius is 14px with a window shadow and clipped inner corners; left nav is fixed at 236px.
- Spacing: right pane uses grouped grey (`#F2F2F7` light / `#1C1C1E` dark) with 10px-radius cards (`#FFFFFF` light / `#2C2C2E` dark). Rows have a 44px minimum height (HIG's 44pt hit target) and 14px horizontal padding (was 6px); description line-height is 16px (was 15px); value font-size is 13px (was 12px). Section gaps are 24px above each group and 8px below each heading, and the last row's bottom border is removed.
- Colors: unselected left-nav items use label color with blue icons; selected item is a blue pill with white label and icon. Close button is a 30px grey circle. Menu popup has a 10px radius, pale-blue checked item, and blue-background white-text hover.
- Motion: modal opens over `260ms cubic-bezier(0.2,0.8,0.2,1)` with a scale-fade; backdrop fades over 180ms; menu pops over 180ms. Rows previously snapped in `0s` and now transition over `150ms` with a darker pressed state; close button presses to `scale(0.92)`. Reduced-motion preference turns animations off.

## Preferences modal and menu styling for the other themes (0.11.0)

Before this change, the stock-styled settings modals shared the same issues: 3px shell and item radius, fixed `1054×704` size, 6px row padding, `0s` row transitions, 32px hard top padding on headings, and stock fallback font in the modal portal. Each is now styled with its own theme's rules, with `stock` left untouched and no blur anywhere:

- Kimi Code: 16px shell radius, 12px `--kimi-surface` cards on a `--kimi-rail` sidebar with 6px item radius. Keeps Kimi's `hover < selected` neutral-grey selection (no blue fill); link blue appears only on hovered values and selected check icons; 150ms ease transitions.
- dsh (DeepSeek Harness): 20px shell radius, 16px `--dsh-layer2` cards, 12px nav and menu item radii. Selected nav uses dsh's `--dsh-hover` (`interactive-bg-hover`) with DeepSeek blue icons. Close button reuses dsh's `.add` grey circle token (`--dsh-selector`, 50% radius); 150ms ease transitions from source.
- Arco Design (from official `Modal` and `Dropdown` CSS):
  - Modal: 4px shell and card radius (`border-radius-medium`), 2px control and nav radius (`--border-radius-small`); official 48px header with a 1px bottom border and `0 20px` padding, 16px title at weight 500, 1.5715 line-height. Left nav is 40px tall at `0 12px` padding with `fill-2` selected fill, blue label/icon at weight 500 (hover keeps text color); 100ms `cubic-bezier(0,0,1,1)` transitions and `0.2s cubic-bezier(0.34,0.69,0.1,1)` modal entrance.
  - Dropdown menus follow `.arco-dropdown-menu` separately from the vertical menu: `color-bg-popup` background, 4px radius, `4px 0` padding, 36px item height at `0 12px` padding, full-width `fill-2` row hover; selected item is weight 500 with no fill and a blue check, keyboard focus gets a 2px inset blue outline.
- TDesign: 6px container and card radius, 3px control radius, explicit `--td-font-ui`. Weights are strictly 400 / 600 (removing the default 500), with line-height equal to font-size + 8px throughout (14/22, 12/20, 16/24). Left-nav selection matches TDesign's sidebar: `active-bg` grey with a 2px brand left bar and blue icon. Motion uses official `200ms` `--td-ease-standard` and `--td-ease-out`; menu selection uses `--td-brand-soft-bg` with `--td-link` text.

## Releasing to npm

Releases run on GitHub Actions via npm trusted publishing (OIDC), triggered by pushing a `vX.Y.Z` tag after `gate` is green. The first version has to be published manually once so npm lets us attach a trusted publisher to it. Full bootstrap and release steps are in [`docs/releasing.md`](docs/releasing.md).

## Development

Install from your local checkout (adjust the path to your folder):

```bash
pi-roam plugin install /Users/lilianda/develop/pi-roam-skins --yes
```

Run checks and tests after editing:

```bash
npm install --ignore-scripts
npm run format
npm run check
npm test
```

Apply changes to your running Pi:

```bash
pi-roam apply
```
