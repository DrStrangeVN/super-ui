# super-ui — Trí's Minimalist UI/UX Constitution

This file is user-owned and **never overwritten** by `scripts/sync.mjs`. Read it before designing or editing any interface across iOS, macOS, or Web.

## 1. The Anti-Màu-Mè Law (Non-Negotiable)

- **Restraint by default:** Clean, quiet, functional interfaces modeled after **Apple Liquid Glass (T-VPN / Loon)**, **macOS Tahoe 26 Inset Sheet**, **Linear**, **Vercel**, and **Swiss Editorial** clarity.
- **Max 1 Accent Color:** Pick **one** restrained accent (e.g. `#0A84FF` Apple Blue, `#3B82F6` Cobalt, `#5E6AD2` Linear Indigo, or pure monochrome ink `#18181B` / `#FAFAFA`). Reserve green/amber/red strictly for live status dots and destructive confirmations.
- **Hard Bans:**
  - Zero rainbow gradients, neon cyberpunk glows (`box-shadow: 0 0 24px ...`), aurora blobs, or decorative 3D shapes behind text.
  - Zero glass-on-glass inside dense tables, long forms, or scrollable reading threads (glass belongs on chrome/navigation/floating pills only; true full-translucent Bento applies only to macOS/iOS utility presets).
  - Zero fake marketing fluff (stock avatar testimonial carousels, bouncing badges, wall-of-logos clutter).

## 2. Platform Ergonomics

- **iOS 26:** Native `TabView` (<= 4–5 tabs) + `NavigationStack` + `.sheet` detents, `44×44pt` min touch targets, Dynamic Type (`font(.body)` etc.), `.monospacedDigit()` for metrics, `GlassEffectContainer` for sibling glass controls.
- **macOS 26:** Native `FullSizeContentView` / `NSVisualEffectView` sidebar or `NavigationSplitView` + solid `13px` Inset Content Sheet, full keyboard navigation (`⌘K`, `⌘,`, `Esc`), `NSWorkspace.accessibilityDisplayShouldReduceTransparency` fallback.
- **Web (React / Next.js / Tailwind v4):** Responsive from `390×844` mobile (`44px` touch targets) to `1440×900` desktop, `tabular-nums` for numbers, `prefers-reduced-motion` and `prefers-reduced-transparency` respected.


## 2.2 Mandatory iPhone Borderless Porcelain & Liquid Glass Law (Loon 3.5 / T-VPN v5.5 / T-Money v3.5 Unified iPhone Standard)

Every iPhone / iOS app built for Trí — both **native SwiftUI** and **WKWebView / PWA hybrid** — **MUST** use the unified **Borderless Porcelain & Midnight Standard** (`companions/presets/cupertino-native-ios.md` + drop-in `companions/apple-liquid-glass/references/ios-loon-kit.swift` + `web-electron-tokens.css`):

- **Zero Card Borders:** **NEVER** apply dark or grey `.strokeBorder` / `border: 1px solid` outlines on iPhone cards, pills, segmented controls, or toolbar circles (`border = Color.clear`). Separate surfaces purely via `#FFFFFF` on `#F5F6FA` (+ whisper `0.032` Light shadow only), `#1E1E2C` on `#12121D` (Midnight Dark, zero shadow), and `#141418`–`#17171B` on `#000000` (Pure OLED, zero shadow).
- **4-Mode Appearance Switch & True Pure OLED Specificity:** Always ship instant 4-mode theme switching (`Sáng | Tối | Đen | Hệ thống`) accessible directly in the app. Use readable dark secondary inks (`#AEB4CC`/`#9097B4` Midnight, `#A7A7B2`/`#8C8C98` OLED). On CSS/WKWebView, the Pure OLED selector **MUST** carry higher specificity than Midnight dark (`html:not(.light) body.is-ios[data-ios-theme="oled"]`) so `#000000` is never overwritten. Always enforce `#FFFFFF` text & SVG ink (`!important`) on solid `--accent-fill` active pills, primary buttons, and active theme buttons.
- **Edge-to-Edge Viewport & Snug Floating 4-Tab Dock (No Dead Bottom Strip):**
  - On WKWebView / PWA iOS apps, **ALWAYS** declare `<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">`, pin `WKWebView` edge-to-edge (`view.topAnchor`/`view.bottomAnchor`), and set `webView.scrollView.contentInsetAdjustmentBehavior = .never` so iOS never double-applies bottom safe-area insets.
  - Position floating pill docks snug just above the Home Indicator (`--ios-dock-bottom: max(10px, calc(var(--ios-safe-bottom) - 18px))` → **`16px` above screen bottom** on `34px` Face ID iPhones, NEVER floating `42px+` up with dead whitespace). Keep the dock compact (`left/right: 12px`, `padding: 4px`, `border-radius: 28px`, tab height `46px`, total capsule height `54px`, 3–4 balanced tabs).
- **Facebook / Safari-Style Scroll Auto-Hide Dock (Maximize Reading Space):**
  - On iOS 26 native SwiftUI `TabView`, enable `.tabBarMinimizeBehavior(.onScrollDown)` so the floating glass tab bar minimizes cleanly while scrolling.
  - On iOS 17–18 custom floating docks and WKWebView / PWA apps, auto-hide the dock smoothly on downward scroll (`scrollTop > 44` and downward delta accumulation `>= 18px`, `260ms cubic-bezier(0.22, 1, 0.36, 1)`), reveal instantly on a slight upward flick (`delta <= -10px`), near top (`scrollTop <= 20`), or tab change (`280ms` settle lock), and **ignore top/bottom iOS rubber-band overscroll** (`st < 0 || st >= maxScroll - 4`) so the dock never flickers. Shift floating batch bars & toasts smoothly downward when the dock is hidden.
- **Decluttered 4-Tab Mobile Ergonomics:**
  - **Contextual Header & Quick Bar:** Show Quick-Entry bar strictly on Tab 1 (Overview), hide on Tabs 2–4; on System/Settings tab hide date/AI/`+` clutter and display a tappable version status pill (`vX.Y.Z` + green dot when an update is available).
  - **2-Row Mobile Search + On-Demand Multi-Select:** On list/ledger tabs, use Row 1 = `[Search input flex:1] [Chọn]` and Row 2 = `[Bộ lọc] [Secondary toggle] [Sort ▾]`; keep row checkboxes hidden until selection mode is toggled; omit redundant dates inside day-grouped rows so category & wallet never clip at `390px`.
  - **Compact Heroes, Grouped Lists & Disclosures:** Collapse 4 tall KPI tiles into a 1-card Hero + 3-column mini-metrics on mobile; consolidate stacked banners into one `.ios-attention-card`; group System actions into native iOS grouped list cards (`44px+` rows, pill switches); wrap deep technical config in collapsible `<details>` disclosures (collapsed by default on mobile, expanded on desktop). Always guard date/countdown math with `Number.isFinite(...)` to prevent `NaN` badges.
- **Rich Solid Vector Bento Icons & Free-Floating List Icons:** Dashboard Bento tiles (`18pt` continuous squircle, `110pt` height) use solid/gradient filled vector glyphs (never thin hollow wireframe SF Symbols). List rows let flags and multi-tone icons float cleanly at `30pt` without grey square frames or duplicated leading flag emojis.
- **1-Tap Sideload In-App Updater UI (External Cert Standard):** Every iOS `T-*` companion app includes an in-app update card at the top of the System tab + header version pill + update modal supporting Mac LAN / AltStore `app-repo.json` update checks, streaming `.ipa` download with SHA-256 verification, native Share Sheet handoff (`T-Sign / ESign / KSign / Feather`), and 1-tap OTA repo deep-links (`tsign://`, `feather://`, `altstore://`).

## 3. Vietnamese Typography & Formatting

- Never clamp headings under `line-height: 1.25` or body prose under `1.5` so Vietnamese diacritics (`â, ê, ô, ơ, ư` + tone marks) never clip.
- Prefer `"SF Pro Display" / "SF Pro Text"`, `"Inter"`, or `"Plus Jakarta Sans"` for UI; `"JetBrains Mono"` / `"SF Mono"` for numeric/code data.
- Clamp long-form reading measure to `65–72ch`.

## 4. Visual Verification Gate

- Before claiming UI work complete, verify both **Light and Dark** states (or target theme), **Mobile (`390px`) + Desktop (`1440px`)** for Web, and **Reduce Transparency** fallback on glass interfaces.
- Run `impeccable` / `web-design-guidelines` / `swiftui-performance-audit` when finishing major surfaces.

## 5. T-App Ecosystem Brand Inheritance (Option 01 — Cupertino Liquid Monolith)

Every current and future `T-*` application **must** inherit **Option 01 — Cupertino Liquid Monolith** (`companions/t-app-brand/SKILL.md`, `tokens.css`, `TAppBrandTokens.swift`) automatically on top of its platform preset:

- **Single Pillar Accent Rule (Max 1 Accent / App):**
  - **Finance (`#10B981` Emerald Studio):** T-Trading, T-VNindex, T-Money, T-Tax
  - **AI & Automation (`#0A84FF` Cupertino Blue):** T-Switch, T-Nexus, T-Agent, T-Data, T-Google Trial, T-Sheerid
  - **Network & System (`#06B6D4` Signal Cyan):** T-VPN, T-Proxy, T-Tool, T-Go
  - **Business & Office (`#F59E0B` Warm Amber):** T-CRM, T-Office, T-PDF, T-Mind, T-Task, T-Shopee
  - **Media & Learning (`#F43F5E` Studio Coral):** T-Mix Studio, T-Sound, T-Event 3D, T-Studio, T-CapCut, T-Sub, T-English
- **Neutral Chassis & Specular Rim:** Smoked Obsidian (`#141821` / `#151923 → #0E1118`) in Dark, Pearl Glass (`#EEF1F6` / `#FFFFFF → #E8ECF3`) in Light, `1px` top specular edge (`rgba(255,255,255,0.22)`), crisp Titanium Ink (`#F4F6FA`) / Carbon Ink (`#111827`).
- **Wordmark Lockup:** Pillar dot (`6–8px`) + Bold **`T-`** + Medium product name (`SF Pro Display`), paired with `SF Mono` tabular telemetry.
- **Icon Companion:** Invoke `super-visual` (`companions/t-app-brand/SKILL.md` / `scripts/generate-t-app-brand.mjs`) to generate matching Option 01 `.icns`, iOS `AppIcon`, `favicon.svg`, and Menu Bar template icons.
