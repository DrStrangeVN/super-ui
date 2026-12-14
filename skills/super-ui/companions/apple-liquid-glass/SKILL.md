---
name: apple-liquid-glass-ui
description: >-
  True translucent Apple Liquid Glass design system reverse-engineered from real
  Loon macOS v0.5.0 (build 1023) for macOS SwiftUI/AppKit, iOS, Electron, WKWebView,
  and Web apps. Use whenever building or fixing Liquid Glass UI: seamless zero-slab
  .popover vibrancy across sidebar & canvas, accent-tinted borderless active nav pill,
  borderless 18px continuous squircle cards (white@0.42), zero drop shadows, zero fake
  white specular mirror bevels, adjustable transparency (0-100%), and unified calm
  borderless controls.
---

# Apple Liquid Glass UI — Forensic Loon Mac Standard (v2.0)

Use this skill whenever building or upgrading a macOS, iOS, Electron, WKWebView, or Web app that requires **true Loon-grade translucent Apple Liquid Glass** — calibrated directly from forensic reverse engineering of `/Applications/Loon.app` (`v0.5.0 / 1023`) combined with strict **zero-drop-shadow, zero-fake-gloss** discipline.

---

## 1. Forensic Loon Mac Ground Truth (Reverse-Engineered Provenance)

Every default token in this skill comes from observed AppKit/CoreAnimation parameters in `Loon.arm64` (`v0.5.0`):

- **Window & Sidebar Vibrancy (`HomeMaterialBackgroundView`)**: `NSVisualEffectView` with **`material = .popover` (`rawValue = 6`)**, **`blendingMode = .behindWindow` (`0`)**, **`state = .active` (`1`)** — **NOT** `.hudWindow` (`13`). Default overlay tint = **`NSColor.clearColor` (`0%` milky wash)**.
- **Hairline Divider (`HomeHairlineView`)**: Physical `1px` (`1 / backingScaleFactor` = `0.5pt` Retina) colored with `quaternaryLabelColor` at `0.38–0.62` alpha (`rgba(0,0,0,0.06)` Light / `rgba(255,255,255,0.08)` Dark).
- **Sidebar Navigation Row (`HomeNavigationButton` / `HomeSidebarListView`)**: Unselected = `clearColor`; Hover = `0.04` neutral tint; **Selected = translucent selection accent at `0.09–0.12` alpha** (`#176EF5` @ `0.11` Light / `#5C9EFF` @ `0.18` Dark) + **accent-colored icon & label** — **ZERO border, ZERO opaque white box**.
- **Bento Card (`HomeCardView`)**: **`cornerRadius = 18.0`**, **`cornerCurve = .continuous`** (Apple squircle), **`background = controlBackgroundColor@0.42`** Light (`rgba(255,255,255,0.42)`) / **deep obsidian `rgba(24,28,36,0.50)`** Dark (crisp separation over bright wallpapers without feeling opaque), **`borderWidth = 0.0`**, **`borderColor = .clear`**.
- **Controls (`HomeFlowModeControl`, `HomeTextActionButton`, `HomeStyledTextField`)**: Borderless controls (`isBordered = false`), action fill `controlBackgroundColor@0.48`, segmented bar outer `10px` / inner active `8px` (`spacing = 4px`), text field `8px` radius with soft `0.06` sunken tint & focus ring only.
- **Zero-Shadow & Zero-Fake-Gloss Standard**: Keep **`box-shadow: none`** and **ZERO fake bright white specular top bevels (`inset 0 1px 0 white@0.74`)** across cards, buttons, inputs, popovers, and modals *(Loon uses a soft `0.08` AppKit shadow on cards; this standard intentionally keeps drop shadows OFF for clean, natural, glare-free glass)*.

---

## 2. The 9 Fatal Anti-Patterns That Make Liquid Glass Look Ugly (NEVER DO THESE)

If an app looks "cheap", "milky", "boxy wireframe", "plastic/glossy", or "muddy" next to Loon Mac, one of these 9 mistakes caused it:

| Anti-Pattern (Ruins Liquid Glass) | Required True Loon Standard |
|---|---|
| **1. Milky White Sidebar Slab (`sidebar-alpha: 0.25..0.45`)** | Keep `windowBg = transparent` AND `sidebarBg = transparent` (`alpha = 0`) at default `Loon (56%)` and above (`tr >= 0.45`). Desktop wallpaper MUST bleed seamlessly across both sidebar and workspace, separated ONLY by a `0.5px–1px` ultra-light hairline. |
| **2. Opaque White Active Sidebar Box (`white@0.46..0.72` + grey border)** | Active sidebar row MUST be a **borderless translucent accent tint** (`rgba(23,110,245,0.11)` Light / `rgba(92,158,255,0.18)` Dark) with **accent icon & accent text (`#176EF5` / `#5C9EFF`)**. Never paint an opaque white card box in the sidebar. |
| **3. Wrong AppKit Material (`.hudWindow`, `.sidebar`, `.followsWindowActiveState`)** | ALWAYS use `NSVisualEffectView` with **`material = .popover`**, **`blendingMode = .behindWindow`**, **`state = .active`**. Fall back to `.windowBackground` ONLY when `reduceTransparency == true` or `transparency <= 0.04`. |
| **4. Wireframe Borders Everywhere (`1px solid` on cards, card headers, inputs, toggles, mode buttons)** | Bento cards MUST be **borderless `18px` continuous squircles** (`border: none`, `white@0.42` Light / `rgba(24,28,36,0.50)` Dark). Remove heavy `border-bottom` lines under card titles; use clean padding & typography hierarchy. Keep inputs, selects, toggle rows, and mode grids **borderless** inside soft translucent wells (`rgba(0,0,0,0.04)` or `white@0.46`), showing only a soft focus ring on `:focus`. |
| **5. Drop Shadows & Fake Bright Mirror Specular Bevels (`inset 0 1px 0 white@0.74`, `box-shadow`, `999px` glossy pills)** | **ZERO drop shadows** (`box-shadow: none` everywhere, including cards, buttons, popovers, modals). **ZERO fake white mirror top-rim bevels.** **ZERO bloated `999px` pill spam** on rectangular buttons/inputs — use clean Apple squircle radii (`18px` card, `14px` sheet, `10px` bar/nav, `8px` control). Floating overlays separate via higher frosted opacity (`0.88–0.92`) + subtle `1px` hairline + `backdrop-filter`. |
| **6. Loud Solid Dark-Blue Buttons & Rainbow Color Washes** | **ZERO gradients, ZERO colored card fills, ZERO screaming solid navy buttons (`#2F66C2@0.92`), ZERO emojis in UI chrome.** Primary CTA uses calm **frosted accent tint** (`rgba(23,110,245,0.14)` + `#176EF5` semibold text Light; `rgba(92,158,255,0.22)` + `#6BA8FF` Dark, max **1** per screen). Secondary buttons use neutral borderless `white@0.48` Light / `white@0.08` Dark (`HomeTextActionButton`). Use **6px semantic dots** instead of painted chips. |
| **7. Double-Blur / Over-Saturated CSS on macOS WKWebView** | On macOS native WebView/Electron (`body.is-macos`), `NSVisualEffectView(.popover)` ALREADY blurs the desktop. Set `--blur: none; --sidebar-blur: none;` on sidebar & cards. Never use `saturate(160%+)` (turns blue sky neon cyan). Reserve subtle `--overlay-blur: blur(20px) saturate(118%)` strictly for floating overlays and Web/iOS preview. |
| **8. Indirect WebKit CSS Vars or Broken Transparency Curves** | Write direct `rgba(..., var(--card-alpha))` in both `:root` and `:root[data-theme="dark"]` (never chain `--card-bg: var(--panel)`). Anchor the transparency slider so **`Loon (56%)` produces exact `window=0, sidebar=0, card=0.42`** — NEVER `0.35 / 0.45 / 0.58` milky math! |
| **9. Cramped Form Walls, Wide Fixed Columns, or Ghosted Mobile Drawers** | Group dense controls into calm borderless trays (`seg-tray`) and clean hairline-only toggle lists instead of 10+ boxed rectangles. Keep split-pane `minWidth <= 260`, clamp containers so `900×760` never clips, and hide closed mobile drawers with `display: none`. |

---

## 3. Forensic Alpha Curve & Adjustable Transparency Formula (`0% – 100%`)

Every Liquid Glass app MUST provide **both** instant presets (`Crystal 86%` | `Clear 74%` | `Loon 56%` | `Solid 0%`) **and** a live **`0% – 100%` Transparency Slider** (plus a compact topbar icon popover so users can tune glass live over their wallpaper).

Piecewise-linear anchor points (`tr` in `0.0...1.0`, forced to `0.0` when `reduceTransparency == true`):

| Token | Solid (`0%`) | Default Loon (`56%`) | Clear (`74%`) | Crystal (`86%`) | Max (`100%`) |
|---|---|---|---|---|---|
| **Light `windowBg`** | `rgba(232,236,242, 0.98)` | **`0.00` (clear)** | `0.00` | `0.00` | `0.00` |
| **Light `sidebarBg`** | `rgba(242,245,249, 0.94)` | **`0.00` (clear)** | `0.00` | `0.00` | `0.00` |
| **Light `cardBg`** (`HomeCardView`) | `white@0.94` | **`white@0.42`** | `white@0.31` | `white@0.24` | `white@0.16` |
| **Light `controlBg`** (`HomeTextActionButton`) | `white@0.90` | **`white@0.48`** | `white@0.38` | `white@0.30` | `white@0.22` |
| **Light `wellBg`** (`HomeStyledTextField`) | `rgba(15,23,42,0.05)` | **`rgba(15,23,42,0.045)`** | `0.04` | `0.035` | `0.03` |
| **Dark `windowBg`** | `rgba(20,23,29, 0.98)` | **`0.00` (clear)** | `0.00` | `0.00` | `0.00` |
| **Dark `sidebarBg`** | `rgba(26,30,38, 0.94)` | **`0.00` (clear)** | `0.00` | `0.00` | `0.00` |
| **Dark `cardBg`** | `rgba(24,28,36, 0.94)` | **`rgba(24,28,36, 0.50)`** | `0.39` | `0.32` | `0.24` |
| **Dark `controlBg`** | `rgba(255,255,255, 0.14)` | **`rgba(255,255,255, 0.08)`** | `0.07` | `0.06` | `0.05` |

### Exact Loon Mac Palette (Observed from `HomeTheme` & `Assets.car`)
- **Primary Accent**: Light **`#176EF5`** (`rgb(23,110,245)`), active nav fill `rgba(23,110,245,0.11)`, primary CTA fill `rgba(23,110,245,0.14)` · Dark **`#5C9EFF`**, active nav fill `rgba(92,158,255,0.18)`, primary CTA fill `rgba(92,158,255,0.22)`.
- **Semantic Dots & Status**:
  - Green: `#0AAD29` / `#14A366` Light · `#34D399` Dark
  - Orange / Amber: `#F77D0A` / `#F28B1F` Light · `#FBBF24` Dark
  - Red: `#ED2E1F` Light · `#F87171` Dark
  - Purple: `#7A4AF2` Light · `#A78BFA` Dark
- **High-Contrast Native Ink**:
  - Light: `--ink-1: #1C2330`, `--ink-2: #525D6E`, `--ink-3: #7A8699`, `--hairline: rgba(0, 0, 0, 0.06)`
  - Dark: `--ink-1: #EAEFF7`, `--ink-2: #9AA5B8`, `--ink-3: #6E798C`, `--hairline: rgba(255, 255, 255, 0.08)`
- **Web / Non-macOS Preview Canvas**: Soft airy sky-mist `#BDD6EC` (Light) / `#141821` (Dark) so browser previews accurately expose how `sidebar=0` and `white@0.42` borderless cards sit over a real desktop wallpaper.

### Concentric Continuous Radii (Observed)
- Window `20px` → Bento Card (`HomeCardView`) **`18px`** → Modal / Sheet / Section **`16px`** → Popover **`14px`** → Sidebar Nav Item / Segmented Outer **`10px`** → Control / Input / Inner Segment **`8px`** → Circular Topbar Icon Buttons **`50%`** → Toggle Switch & Scrollbar thumb only **`999px`**.

---

## 4. Loon Layout Architecture & Component Discipline

1. **Seamless Minimal Sidebar (`216–228pt`)**:
   - **Zero background slab**: completely transparent over `.popover` glass, separated from the right workspace only by a `1px` (`0.5pt` Retina) `--hairline`.
   - **Brand header**: Minimal monochrome symbol (no boxed square border!) + clean title + quiet 1-line status subtitle.
   - **Navigation**: **<= 10–12 clean rows**, height `36px`, `10px` radius, `2px` gap. Unselected = transparent; Hover = `0.04` whisper fill; **Active = borderless accent tint (`rgba(23,110,245,0.11)` Light / `rgba(92,158,255,0.18)` Dark) + accent icon & accent label**.
   - **Footer**: Single clean `Collapse` row + quiet 1-line version caption (`vX.Y.Z`).
2. **Breathing Top Bar (`56px`)**:
   - **Left**: Bold page title (`19–20pt`, `-0.025em`) + 1 quiet inline status caption (`6px` dot + concise label).
   - **Right**: Borderless `HomeTextActionButton`-style circular icon buttons (`32px`, `white@0.48` Light / `white@0.08` Dark, zero border, zero shadow) + **at most 1 calm frosted-accent Primary CTA** (`rgba(23,110,245,0.14)` + `#176EF5` semibold text).
3. **3-Tier Borderless Bento Dashboard**:
   - **Tier 1**: Single borderless `18px` quick action / status strip (`white@0.42`).
   - **Tier 2**: 3-column equal borderless `18px` KPI cards (`padding: 16px 18px`, quiet label, `26–28pt` semibold `tabular-nums` value, micro-metrics with `6px` semantic dots).
   - **Tier 3**: 2-column asymmetric borderless `18px` workspace cards (`1.55fr / 1fr`, `14px` gap), open card headers without heavy `border-bottom` box dividers, ultra-light `--hairline` between list rows only.
4. **Calm Form / Studio Workspace**:
   - Place mode selectors inside a **unified sunken segmented tray** (`rgba(15,23,42,0.045)` Light / `rgba(255,255,255,0.045)` Dark, `10px` radius, `3px` padding, `3px` gap) with **borderless** items and soft accent-tinted active segment (`rgba(23,110,245,0.12)` + `#176EF5` text).
   - Keep inputs, textareas, and selects **borderless** inside soft sunken wells (`rgba(15,23,42,0.048)` Light / `rgba(255,255,255,0.065)` Dark, `8px` radius, `2px` accent focus ring on `:focus` only).
   - Stack toggle options in a clean hairline-separated group rather than individual boxed white rectangles.

---

## 5. macOS Window, Architecture & Performance Standards

1. **AppKit / SwiftUI Window (`HomeRootVC` & `MainWindowController`)**:
   - `win.isOpaque = false`, `win.backgroundColor = .clear`, `win.titlebarAppearsTransparent = true`, `win.titleVisibility = .hidden`, `win.styleMask.insert(.fullSizeContentView)`, `win.titlebarSeparatorStyle = .none`.
   - `NSVisualEffectView`: `blendingMode = .behindWindow`, `state = .active`, `material = .popover` (fallback `.windowBackground` only when `reduceTransparency` or `transparency <= 0.04`).
   - Apply `NSAppearance` ONLY to `window` and `effectView` — NEVER override `NSApp.appearance` so the macOS Menu Bar template icon adapts automatically to wallpaper!
   - For WKWebView: `webView.setValue(false, forKey: "drawsBackground")`.
   - **WKWebView Window Dragging Law**: Apple `WKWebView` ignores CSS `-webkit-app-region: drag` and intercepts `mouseDown` before `isMovableByWindowBackground`. ALWAYS mount native `WindowDragStrip` (`NSView` with `mouseDownCanMoveWindow = true` calling `window?.performDrag(with: event)` / `window?.zoom(nil)`) on non-interactive titlebar safe areas (top `12pt` strip + sidebar traffic-light gap `x: 78..220, h: 40`) **AND** bridge JS `mousedown` on empty `.topbar`/`.brand-row` space to `{ action: "startDrag" }` → `win.performDrag(with:)` (`toggleZoom` on `dblclick`).
2. **120fps Zero-Lag Tab Switching**:
   - Mount tabs persistently (`ZStack` opacity / hidden views) so switching tabs never tears down or flashes backgrounds.

---

## 6. Unified Liquid Glass Menu Bar Popover Standard (T-VPN / T-Task / T-Stream / Loon Grade)

Every macOS utility / `T-*` app with a Menu Bar icon **MUST** ship a synchronized **Liquid Glass `NSPopover`** — **NEVER** a plain legacy `NSMenu` dropdown on primary left-click:

1. **Adaptive Status Bar Icon (`NSStatusItem`)**:
   - Keep `NSApp.appearance = nil`, `button.appearance = nil`, `button.window?.appearance = nil`.
   - Monochrome `18×18pt` template icon (`img.isTemplate = true`), zero background box.
   - Left-click toggles `NSPopover` (`behavior = .transient`, `animates = false`); right-click may optionally open a compact fallback `NSMenu` with `Mở <App>` and `Thoát`.
   - **0% Idle CPU Lifecycle**: Mount `NSHostingController` fresh on open and nil `popover.contentViewController` inside `popoverDidClose` (stopping any live refresh timer when closed).
2. **Synchronized Loon `.popover` Glass Shell (`340–376pt` wide)**:
   - Backed by `LiquidGlassBackground(isLight:, transparency:, reduceTransparency:)` (`NSVisualEffectView` `.popover` + `.behindWindow` + `.active`), synced live with the main window's Light/Dark theme and Glass Transparency (`0–100%`).
   - Inner Bento cards: **borderless `14–16pt` continuous squircles** (`white@0.42` Light / `rgba(24,28,36,0.50)` Dark), **ZERO drop shadows**, **ZERO fake bright white specular top bevels**, **ZERO wireframe borders**.
3. **Canonical 4-Band Popover Layout**:
   - **Header Bar**: App icon/symbol + **App Name** + **6px semantic status dot** + 1-line live subtitle (`port / state / count`) on the left; borderless circular `26×26pt` utility icon buttons (Refresh, Light/Dark, Open Main Window) on the right.
   - **Live Telemetry / Smart Context Card**: Compact borderless Bento stats strip (`.monospacedDigit()`) and/or smart contextual Clipboard banner (e.g. detected URL/cURL ready for 1-click action).
   - **Quick Actions & Recent List Card**: Borderless hover rows (`34–38pt`, `8–10pt` radius, `0.5pt` `--hairline` between items, monospace shortcut cue) + compact inline quick-action or Glass Preset switcher (`Crystal | Clear | Loon | Solid`) synced bidirectionally with the main window.
   - **Footer Bar — MANDATORY 1-Click Quit Law (Non-Negotiable)**:
     - Left: Calm frosted-accent primary button **`Mở <App>`** (`macwindow` icon, opens/focuses main window & closes popover) + optional compact secondary utility button (e.g. `Trình duyệt` / `⌘K`).
     - Right: **ALWAYS-VISIBLE 1-click Quit button (`power` icon + `Thoát`) directly on the footer bar** — **NEVER** buried inside an ellipsis (`...`) menu, submenu, or right-click only! Styled as a calm borderless destructive pill (`rose@0.12` idle → `rose@0.20` hover, `#ED2E1F` Light / `#F87171` Dark ink) that **immediately shuts down child services/workers and calls `NSApp.terminate(nil)` on a single click** (and responds to `⌘Q` when popover is key).

---

## 6.5 Unified iPhone Borderless Porcelain & Midnight Standard (Loon iOS 3.5 / T-VPN v5.5 / T-Money v3.5)

When building the **iPhone / iOS** counterpart of a Liquid Glass app (native SwiftUI or WKWebView/PWA), follow the borderless porcelain & midnight system codified in `companions/presets/cupertino-native-ios.md`, `references/ios-loon-kit.swift`, and `references/web-electron-tokens.css`:

- **Zero Dark/Grey Card Borders:** `border = Color.clear` / `border: none` on every card, pill, input container, and circular toolbar button.
- **Exact 3-Surface Palette + System Auto (`Sáng | Tối | Đen | Hệ thống`):**
  - **Light Porcelain:** Canvas `#F5F6FA` · Card `#FFFFFF` (`18pt` continuous squircle, whisper `#0F172A @ 0.032` shadow, radius `10`, y `3`) · Secondary well `#EFF1F7` · Dock `rgba(255,255,255,0.94)` · Chevron circle `#ECEFF6`/`#64748B`.
  - **Midnight Indigo:** Canvas `#12121D` · Card `#1E1E2C` (zero border, zero shadow) · Secondary well `#292A3D` · Muted ink `#AEB4CC` / `#9097B4` · Dock `rgba(30,30,44,0.93)`.
  - **Pure OLED:** Canvas `#000000` · Card `#141418`–`#17171B` (zero border, zero shadow) · Secondary well `#202026` · Muted ink `#A7A7B2` / `#8C8C98` · Dock `rgba(18,18,22,0.94)`. On CSS/WKWebView, raise OLED specificity (`html:not(.light) body.is-ios[data-ios-theme="oled"]`) so Midnight never overwrites `#000000`, and lock solid accent CTAs / active theme pills to `#FFFFFF` ink.
- **Edge-to-Edge Viewport, Snug Dock (`16px`) & Scroll Auto-Hide:** Declare `viewport-fit=cover` + `contentInsetAdjustmentBehavior = .never` on WKWebView; anchor floating 4-tab capsule snug at `--ios-dock-bottom: max(10px, calc(var(--ios-safe-bottom) - 18px))` (`54px` tall, `46px` tab height, `28px` radius). Auto-hide on scroll down (`+18px` after `st > 44`), reveal instantly on upward flick (`-10px`), top reach (`st <= 20`), or tab switch (`280ms` lock), ignoring rubber-band overscroll; on native iOS 26 SwiftUI use `.tabBarMinimizeBehavior(.onScrollDown)`.
- **Decluttered 4-Tab Ergonomics & 1-Tap Sideload Updater:** Scope Quick-Entry to Tab 1; use 2-row mobile search + on-demand multi-select on list tabs; use solid vector Bento glyphs, free-floating `30pt` list icons, grouped settings cards, collapsible `<details>` technical disclosures, and a top-of-System-tab 1-tap sideload updater card + version pill (`T-Sign / ESign / KSign / Feather / AltStore`).

---

## 7. Drop-In Reference Implementations

Read only the reference matching your target stack:
- **macOS SwiftUI / AppKit**: [references/swiftui-kit.swift](./references/swiftui-kit.swift) — drop-in `LiquidGlassBackground` (`.popover`), `LiquidGlassTokens` (exact Loon alpha curve), borderless `GlassBentoCard` (`18pt` continuous squircle, zero border, zero shadow), `GlassSidebarNavRow` (accent `0.11` tint), `GlassTextField`, `GlassTextEditor`, plus **Menu Bar Popover Kit** (`GlassMenuBarPopoverShell`, `GlassPopoverIconButton`, `GlassPopoverActionRow`, `GlassMenuBarFooter` with mandatory 1-click Quit button).
- **iPhone / iOS SwiftUI**: [references/ios-loon-kit.swift](./references/ios-loon-kit.swift) — drop-in `TAppIOSThemeStyle` (`Sáng | Tối | Đen | Hệ thống`), `TAppIOSPalette` (borderless Porcelain / Midnight / OLED), `.tAppBorderlessCard(...)`, `TAppIOSCircleToolbarButton`, `TAppIOSChevronCircle`, `TAppIOSGroupedSection`, `TAppIOSSettingsRow`, `TAppIOSBentoShortcutCard`, `TAppIOSThemeQuickStrip`, and `TAppIOSBottomGlassSearchBar`.
- **Web / WKWebView / Electron**: [references/web-electron-tokens.css](./references/web-electron-tokens.css) — direct `rgba()` Loon CSS variables, zero-slab sidebar, accent active pill, borderless `18px` cards, zero drop shadows, zero fake specular bevels, macOS zero-double-blur rule, and mobile drawer pattern.

---

## 8. Mandatory Visual & Technical QA Before Finishing

Never declare a Liquid Glass UI complete until ALL checks pass:
1. **Static Audit**:
   - Swift/AppKit uses `material = .popover`, `blendingMode = .behindWindow`, `state = .active`, `NSApp.appearance = nil`.
   - Menu Bar apps use translucent **`NSPopover`** on primary click (not plain `NSMenu`), sync Light/Dark + transparency with the main window, and expose a **direct 1-click `Thoát` (`NSApp.terminate(nil)`) button directly on the popover bar** (never hidden in an ellipsis/submenu).
   - CSS has **0** gradients, **0** `box-shadow` drop shadows (only `:focus` accent ring permitted), **0** `inset 0 1px 0` fake specular bevels, **0** `border` on `.card`, **`--r-card: 18px`**, **`--window-alpha: 0`**, **`--sidebar-alpha: 0`**, **`--card-alpha: 0.42`** at default Loon (`56%`), and **`--blur: none`** on `body.is-macos`.
   - **0** emojis in UI chrome/headings.
2. **Retina Screenshot Audit (Light + Dark)**:
   - Visually inspect **Light (`1260×840`)** and **Dark (`1260×840`)** over an atmospheric sky/dark backdrop to confirm:
     - Sidebar is 100% seamless with the main canvas (NO milky white wall!).
     - Active sidebar item is a soft borderless accent tint with accent icon/text (NO white bordered card!).
     - Bento cards are soft borderless `18px` squircles floating calmly with zero drop shadows and zero wireframe grid clutter.
     - Primary CTAs are calm frosted accent pills (NO screaming solid dark-blue blocks).
     - Menu Bar Popover (if present) renders crisply in Light & Dark with zero shadows and an unmistakable 1-click `Thoát` button on the footer bar.
3. **Live Transparency & Theme Repaint**:
   - Verify the **Transparency Slider (`0%–100%`)** (`Solid 0%` ↔ `Loon 56%` ↔ `Clear 74%` ↔ `Crystal 86%`) and **Light/Dark toggle** repaint 100% of surfaces live (including Menu Bar Popover) with zero stale colors and full **Reduce Transparency** support.
