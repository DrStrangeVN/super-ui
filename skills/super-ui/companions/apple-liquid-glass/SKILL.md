---
name: apple-liquid-glass-ui
description: >-
  True translucent Apple Liquid Glass design system (T-VPN v4 / Loon Mac standard)
  for macOS SwiftUI/AppKit, iOS, Electron, WKWebView, and Web apps. Use whenever the
  user asks for Liquid Glass UI, translucent macOS glass like Loon/T-VPN, minimal
  zero-color-wash frosted Bento cards with real desktop wallpaper bleed-through,
  adjustable glass transparency (0-100%), unified glass modals/inputs, or fixing
  flat, cluttered, over-colored, or washed-out UI.
---

# Apple Liquid Glass UI — True Translucent Design Standard (T-VPN / Loon Grade)

Use this skill whenever building or upgrading a macOS, iOS, Electron, WKWebView, or Web app that requires **true translucent, minimal, zero-color-wash Liquid Glass** (real blurred desktop wallpaper shining calmly through sidebar, canvas, and uniform frosted Bento cards — identical to Loon Mac and T-VPN v4).

---

## 1. The 8 Fatal Anti-Patterns That Ruin Liquid Glass (NEVER DO THESE)

If an app looks "flat grey", "opaque white", "radioactive blue", "messy/cluttered", or "over-colored", one of these 8 mistakes caused it:

| Anti-Pattern (Breaks Liquid Glass) | Required True Liquid Glass Solution (T-VPN Standard) |
|---|---|
| **1. Wrapping main content in an opaque `#FFFFFF` / `#101217` "Inset Sheet"** | Keep `outerChromeBg = .clear` and `insetSheetBg = .clear` above `45%` transparency so behind-window vibrancy flows unobstructed across the entire window. |
| **2. Using `NSVisualEffectView` with `.followsWindowActiveState`, `.underWindowBackground`, or `.sidebar`** | **ALWAYS** use `blendingMode = .behindWindow`, **`state = .active`**, and **`material = .hudWindow`** (fall back to `.windowBackground` ONLY when `reduceTransparency` is on or `transparency <= 0.04`). |
| **3. Stacking CSS `backdrop-filter: blur(...) saturate(160%+)` over macOS `NSVisualEffectView` (WKWebView / Electron)** | `NSVisualEffectView(.hudWindow)` ALREADY blurs & vibrancies behind the window. Adding CSS `saturate(160%)` on sidebar/cards **double-saturates desktop wallpapers** (turning blue sky into neon cyan) and hurts scroll FPS. On native macOS WebView/Electron, set `--blur: none` on sidebar & Bento cards (use pure translucent `rgba()` fills + specular rim, identical to SwiftUI `GlassBentoCard`). Reserve CSS `backdrop-filter: blur(28px) saturate(140%)` ONLY for floating overlays (menus, modals, popovers, toasts) and for iOS/Web where the backdrop lives inside the WebView. |
| **4. Color Washes ("Đổ màu"), Gradients, Solid Button Spam & Emoji Clutter** | **ZERO colored card fills, ZERO gradients on cards/banners/timeline blocks, ZERO blue-tinted secondary buttons (`.gb.hl`), ZERO painted rainbow tags, ZERO emojis (`⚡`, `🎯`, `📝`, `🌅`, `🌙`) in UI chrome.** Keep ALL Bento cards, banners, secondary buttons, and inputs **100% pure neutral frosted glass**. Use calm frosted-tinted pill for Primary CTA (like T-VPN's `+ Import`, max **1** per screen), **6px colored status dots** (`• High`, `• Overdue`, `• Direct`) instead of painted badges, and crisp monochrome SF-Symbols / thin SVGs only. |
| **5. Faint Sidebar Ink or Blue-Painted Active Pills Over Vibrant Wallpapers** | Sidebar labels MUST use crisp high-contrast `--text` (`#1D2430` Light / `#E6EBF4` Dark), NEVER faint gray `--muted` that disappears over bright wallpapers. Active sidebar item uses a subtle neutral frosted pill (`white@0.44` Light / `white@0.11` Dark) with primary-colored text/icon — never heavy blue paint. |
| **6. Stacked Full-Width Banners & Crowded Topbars Instead of Calm Bento Grids** | Never stack 5–6 full-width horizontal strips on Home/Overview or cram 10+ icons/meters/badges into the topbar. Follow **T-VPN Layout Architecture** (§3): clean 10–12 item sidebar with `0.5px` hairline dividers (tuck secondary items under `More`), minimal topbar (`Title` + circular frosted icon buttons + 1 frosted CTA), and a **3-Tier Bento Dashboard** (42px status/action strip → 3-col equal KPI cards with big tabular numbers → 2-col asymmetric workspace). |
| **7. Native `.roundedBorder` Inputs, Raw `TextEditor`, or Indirect WebKit CSS Vars** | Replace 100% of inputs/modals/popovers with unified frosted glass primitives (`GlassModalContainer`, `GlassTextField`, `GlassTextEditor` with `.scrollContentBackground(.hidden)`). In CSS/WKWebView, **never** chain `--card-bg: var(--panel)` referencing `--card-alpha` — write direct `rgba(..., var(--card-alpha))` in both `:root` and `body.light` so WebKit repaints static buttons instantaneously on theme/slider toggle. |
| **8. Wide Fixed Columns or Ghosted Mobile Drawers** | Keep split-pane `minWidth <= 260`, wrap toolbars in `ViewThatFits`, clamp tab containers so `900×760` never clips. On mobile (`<= 768px`), hide closed drawers with `display: none` (switch to `display: flex` + raise shell `z-index` above bottom tabs when open) so WebKit `backdrop-filter` never ghosts a closed sidebar over iPhone screens (`scrollWidth <= viewport`). |

---

## 2. Core Surface & Adjustable Transparency Formula (`0% – 100%`)

Every Liquid Glass app MUST provide **both** instant presets (`Crystal 86%` | `Clear 74%` | `Loon 56%` | `Solid 0%`) **and** a live **`0% – 100%` Transparency Slider** (updating live at 120fps while dragging, persisting on release, plus a circular header popover icon `drop.halffull` so users can tune glass directly over their desktop wallpaper).

Anchor the piecewise-linear alpha curve (`tr` in `0.0...1.0`, forced to `0.0` when `reduceTransparency == true`):

| Token | Solid (`tr = 0.00`) | Default Loon (`tr = 0.56`) | Crystal (`tr = 1.00`) |
|---|---|---|---|
| **Light `outerChromeBg`** | `#E2E6EC` (96%) | `.clear` (`tr >= 0.45`) | `.clear` |
| **Light `sidebarBg`** | `white@0.88` | `white@0.08` | `white@0.01` |
| **Light `bentoCardBg`** | `white@0.95` | `white@0.44` | `white@0.18` |
| **Light `fieldBg`** | `white@0.90` | `white@0.42` | `white@0.18` |
| **Dark `outerChromeBg`** | `#0C111C@0.96` | `#0C111C@0.20` | `#0C111C@0.04` |
| **Dark `sidebarBg`** | `#101522@0.94` | `#101522@0.26` | `#101522@0.08` |
| **Dark `bentoCardBg`** | `#1B2232@0.95` | `#1B2232@0.46` | `#1B2232@0.20` |
| **Dark `fieldBg`** | `white@0.18` | `white@0.07` | `white@0.04` |

### Calm High-Contrast Nordic Palette (Zero Neon Glare, Zero Color Wash)
- **Light**: Text `#1D2430`, Muted `#475060`, Dim `#667082`, Primary Accent `#2F66C2` (frosted CTA bg `rgba(47,102,194,0.12)`), Active Pill `white@0.46`, Warm Sand `#B36D2B`, Green `#248A5E`, Rose `#BF4B60`, Indigo `#5E56B0`.
- **Dark**: Text `#E6EBF4`, Muted `#9AA5BC`, Dim `#74809A`, Primary Accent `#5B8DEF` (frosted CTA bg `rgba(91,141,239,0.20)`), Active Pill `white@0.11`, Warm Sand `#E6B35A`, Green `#4CC99A`, Rose `#E87C8E`, Indigo `#9B92E8`.
- **iOS / Web Atmospheric Wallpaper**: Soft neutral Nordic mist (`#DDE5F0 → #E7ECF3 → #DFE6F0` Light / `#0E131F → #141B2B → #101624` Dark) — never bright cyan/orange color blotches.

### Concentric Corner Radii
- Window `20pt` → Bento Card `18pt` → Panel / Status Strip `16pt` → Sheet `14pt` → Tile `12pt` → Input/Control `9pt` → Circular Topbar Buttons / Pills / Segmented / Badges `999pt`.

---

## 3. T-VPN Layout Architecture & Component Discipline

1. **Minimal Sidebar (`220–236pt`)**:
   - **Brand row**: App icon + title + 1-line subtle live status (e.g. `Connected` / `LAN · 4ms`) + optional 1 circular quick-toggle button.
   - **Navigation**: **10–12 clean rows max**, separated only by subtle `0.5px` hairline dividers (no loud ALL-CAPS headers every 3 rows; hide empty custom sections; move rarely-used views under a collapsible `More` item).
   - **Footer**: Single full-width frosted `Collapse` pill button + quiet 1-line version caption (`vX.Y.Z · Engine`).
2. **Breathing Top Bar**:
   - **Left**: Bold clean page title (`20pt`, no boxy hero icon, no multi-word subtitle) + at most 1 quiet contextual frosted pill (e.g. active profile/cycle).
   - **Right**: Optional segmented mode switcher or 1 quiet status pill + **circular frosted icon buttons** (`30pt`, `50%` radius, `bentoCardBg`, hairline rim) + **at most 1 frosted Primary CTA pill** (never duplicate sidebar actions like Settings or `+ Project` in the topbar).
3. **3-Tier Apple Bento Dashboard (Home / Overview)**:
   - **Tier 1 — Status & Quick-Action Strip (`42pt`)**: Single frosted bar combining live status indicator + quiet inline action triggers separated by `0.5px` vertical dividers.
   - **Tier 2 — 3-Column Equal Bento KPI Cards**: Generous `16×18pt` padding, muted header, huge `26–28pt` tabular numerals, `0.5px` hairline divider, and bottom micro-metrics with **6px semantic dots** (`• Direct`, `• Overdue`, `• Done`).
   - **Tier 3 — 2-Column Asymmetric Bento Workspace (`~60% / 40%`)**: Primary data/list card on left (clean borderless rows, zero rainbow chips), secondary tools / quick-access shortcut rows on right.
4. **Strict Button & Badge Hierarchy**:
   - **Primary CTA**: Frosted blue-tinted glass pill (NOT opaque screaming solid blue).
   - **Secondary / Highlight / Row Actions**: Pure neutral frosted glass (`fieldBg` + `0.5px` hairline), subtle highlight only on hover.
   - **Contextual Alerts / Banners**: Pure neutral `bentoCardBg` + 6px colored dot or thin `2.5px` left hairline — NEVER painted yellow/green/blue box fills.
   - **Badges / Tags**: Neutral `raisedBg` pill or bare text + **6px semantic dot** — NEVER colored box fills.

---

## 4. macOS Window, Architecture & Performance Standards

1. **Window Setup (`AppKit` / `SwiftUI`)**:
   - `.windowStyle(.hiddenTitleBar)` + `win.isOpaque = false`, `win.backgroundColor = .clear`, `win.titlebarAppearsTransparent = true`, `win.titleVisibility = .hidden`, `win.styleMask.insert(.fullSizeContentView)`.
   - Set `NSApp.applicationIconImage` from bundled `AppIcon.icns` in `applicationDidFinishLaunching` and bump `CFBundleVersion` whenever updating the icon (plus `lsregister -f` on reinstall).
2. **120fps Zero-Lag Tab Switching**:
   - Mount tabs lazily inside a persistent `ZStack` (toggle `.opacity` + `.allowsHitTesting` + `.zIndex`). Never tear down/recreate heavy views on tab click.
   - Isolate high-frequency live metrics (speed/timers ticking every 1–2s) from structural app state so non-telemetry tabs never re-render during polling.
   - Cache remote icons in `NSCache<NSString, NSImage>` (never re-fetch `AsyncImage` on tab switch).
3. **Menu Bar Popover**:
   - Mount fresh controller on open (0% CPU when closed), wrap root in `.hudWindow` / `.ultraThinMaterial` + `outerChromeBg`, and bind to the exact same `transparency` and zero-color-wash button tokens.

---

## 5. Drop-In Reference Implementations

Read only the reference matching your target stack:
- **macOS / iOS SwiftUI**: [references/swiftui-kit.swift](./references/swiftui-kit.swift) — drop-in `LiquidGlassBackground`, `LiquidGlassTokens`, `GlassBentoCard`, `GlassModalContainer`, `GlassTextField`, `GlassTextEditor`, `GlassSegmentedControl`, and `GlassTransparencyPopover`.
- **Web / WKWebView / Electron / React / Tailwind**: [references/web-electron-tokens.css](./references/web-electron-tokens.css) — direct `rgba()` CSS variables, macOS zero-double-blur rule, frosted T-VPN buttons/dots/Bento grid primitives, `--glass-tr` slider math, and mobile drawer pattern.

---

## 6. Mandatory Visual & Technical QA Before Finishing

Never declare a Liquid Glass UI complete until ALL checks pass:
1. **Static Audit**: **0** `.textFieldStyle(.roundedBorder)`, **0** raw unstyled `TextEditor`, **0** stark-white default sheets, **0** colored gradients or painted badge washes on Bento cards, **0** `backdrop-filter: saturate(160%+)` on macOS WebView sidebar/cards over `NSVisualEffectView`, **0** emojis in chrome/headings.
2. **Retina Screenshot Audit**: Visually inspect **Light (`1240×840`)** (verify crisp sidebar/card legibility as if over a bright blue sky wallpaper!), **Dark (`1240×840`)**, **Split-Screen (`900×760`)**, **Primary Modal Sheet**, **Menu Bar Popover**, and **Mobile (`393×852`, `scrollWidth <= 393`, closed drawer 100% hidden)** if applicable.
3. **Live Transparency & Theme Repaint**: Verify the **Transparency Slider (`0%–100%`)** and **Light/Dark toggle** repaint 100% of static buttons and cards live with zero stale colors, zero stutter, and full **Reduce Transparency** support.
