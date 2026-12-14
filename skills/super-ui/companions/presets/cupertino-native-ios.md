# Preset 5: Cupertino Native iOS — Unified iPhone Borderless Porcelain & Midnight Standard (Loon 3.5 / T-VPN v5.5 / T-Money v3.5)

Canonical design system for **every iPhone app** built by Trí — both **native SwiftUI** and **WKWebView / PWA hybrid**. Distilled from forensic Loon iOS 3.5.4 + T-VPN v5.5.0 + T-Money v3.5.0 real-device iPhone polish so all iPhone utilities, trackers, finance apps, and companions share one ultra-clean, zero-outline, compact, high-readability native iOS 26 Liquid Glass aesthetic.

Reference drop-in kits:
- Native SwiftUI: `companions/apple-liquid-glass/references/ios-loon-kit.swift`
- WKWebView / PWA CSS: `companions/apple-liquid-glass/references/web-electron-tokens.css`
- Engineering & Sideload OTA Playbook: `super-dev/companions/dev-playbooks/macos-ios-swift-tapp.md`
Reference engines: `engines/dimillian-swiftui/INDEX.md`, `engines/swift-ios-ui/INDEX.md`, `engines/swiftui-expert/SKILL.md`, `engines/hig-agent-skills/SKILL.md`.

## 1. When to Choose / When NOT to Choose

- **Choose for (DEFAULT FOR ALL IPHONE APPS):** Every native iPhone/iPad SwiftUI app, hybrid WKWebView iPhone app (VPN/network utilities, trackers, personal finance, notes, scanners, companions, T-* mobile apps), and mobile-first PWAs requiring crisp iOS ergonomics.
- **Do NOT choose for:** Desktop-first multi-pane SaaS admin tables (use `tahoe-inset-workspace`) or macOS transparent desktop-bleed utilities (use `apple-liquid-glass`).

## 2. The Zero Card Borders Law (Non-Negotiable)

Never paint dark, grey, or slate stroke outlines (`.strokeBorder(border, lineWidth: 1)` / `border: 1px solid #CBD5E1`) around cards, pills, toolbar buttons, or list tiles on iPhone.

- **Light Mode (Porcelain):** Pure white `#FFFFFF` continuous squircle cards (`18pt`) float directly on airy cool-porcelain canvas `#F5F6FA`, lifted **only** by a whisper ambient shadow (`rgba(15, 23, 42, 0.032)`, radius `10pt`, y `3pt`) — **ZERO border stroke**.
- **Midnight Dark Mode:** Elevated soft indigo cards `#1E1E2C` sit directly on `#12121D` canvas with **ZERO border stroke** and **ZERO muddy dark drop shadow**.
- **Pure OLED Dark Mode:** Elevated charcoal cards `#141418`–`#17171B` sit directly on true `#000000` canvas with **ZERO border stroke** and **ZERO drop shadow**.
- **4-Mode Appearance Selector:** Every iPhone app MUST expose a quick 4-mode theme strip (`Sáng | Tối | Đen | Hệ thống` → `.light | .midnight | .oled | .system`).

## 3. Exact Color & Surface Tokens

### SwiftUI (Drop-in `TAppIOSPalette` in `ios-loon-kit.swift`)

| Token | Sáng (Porcelain Light) | Tối (Midnight Indigo) | Đen (Pure OLED) |
|---|---|---|---|
| **Canvas** | `#F5F6FA` | `#12121D` | `#000000` |
| **Card Surface (`18pt` squircle)** | `#FFFFFF` | `#1E1E2C` | `#141418` / `#17171B` |
| **Card Secondary / Input Well** | `#EFF1F7` | `#292A3D` | `#202026` / `#232329` |
| **Selected Surface** | `#E7EEFF` | `#32344A` | `#2A2B33` / `#2C2D36` |
| **Floating Dock Backdrop** | `rgba(255,255,255,0.94)` | `rgba(30,30,44,0.93)` | `rgba(18,18,22,0.94)` |
| **Card Border** | **`Color.clear`** | **`Color.clear`** | **`Color.clear`** |
| **Card Shadow** | `#0F172A @ 0.032 (r10, y3)` | `Color.clear` | `Color.clear` |
| **Hairline Divider (inside grouped cards only)** | `#0F172A @ 0.06 (0.67pt)` | `#FFFFFF @ 0.065 (0.67pt)` | `#FFFFFF @ 0.075 (0.67pt)` |
| **Primary / Muted / Dim Ink** | `#111827` / `#64748B` / `#8E95A5` | `#FFFFFF` / `#AEB4CC` / `#9097B4` | `#FFFFFF` / `#A7A7B2` / `#8C8C98` |
| **Default Accent** *(or single T-App Pillar Accent)* | `#3D68FF` *(Finance `#059669`)* | `#4E77FF` *(Finance `#34D399`)* | `#4E77FF` *(Finance `#34D399`)* |
| **Solid Accent Button / Active Theme Pill Ink** | **`#FFFFFF`** *(always)* | **`#FFFFFF`** *(always)* | **`#FFFFFF`** *(always)* |
| **Chevron Circle (`22pt`)** | bg `#ECEFF6` · fg `#64748B` | bg `#2B2C3F` · fg `#949AB3` | bg `#25252C` · fg `#8E8E98` |
| **Tinted Edit / Secondary Pill** | `#E8EEFA` + accent ink | `#26283C` + accent ink | `#23242E` + accent ink |
| **Live Status Dot (`9pt`)** | `#2FD16B` (active) · `#CBD1DC @ 0.65` (idle) | `#2FD16B` / `#CBD1DC @ 0.65` | `#2FD16B` / `#CBD1DC @ 0.65` |

### WKWebView / PWA Mobile CSS Mirror (CRITICAL OLED Specificity & CTA Contrast)
```css
:root {
  --ios-safe-top: 0px;
  --ios-safe-bottom: 0px;
  /* Snug clearance: 16px above bottom on 34px Face ID iPhones (~3px above Home Indicator) */
  --ios-dock-bottom: max(10px, calc(var(--ios-safe-bottom) - 18px));
}

@media (max-width: 760px) {
  /* Porcelain Light */
  html.light body.is-ios, body.is-ios[data-ios-theme="light"] {
    background: #F5F6FA !important;
    --ios-canvas: #F5F6FA;
    --ios-card: #FFFFFF;
    --ios-card-2: #EFF1F7;
    --ios-menu-bg: rgba(255, 255, 255, 0.94);
    --ios-divider: rgba(15, 23, 42, 0.06);
    --ios-shadow: 0 3px 10px rgba(15, 23, 42, 0.032);
    --ios-ink-1: #111827;
    --ios-ink-2: #64748B;
    --ios-ink-3: #8E95A5;
    --ios-accent: #3D68FF;
    --ios-accent-fill: #3D68FF;
  }

  /* Midnight Indigo Dark */
  html:not(.light) body.is-ios, body.is-ios[data-ios-theme="midnight"] {
    background: #12121D !important;
    --ios-canvas: #12121D;
    --ios-card: #1E1E2C;
    --ios-card-2: #292A3D;
    --ios-menu-bg: rgba(30, 30, 44, 0.93);
    --ios-divider: rgba(255, 255, 255, 0.065);
    --ios-shadow: none;
    --ios-ink-1: #FFFFFF;
    --ios-ink-2: #AEB4CC;
    --ios-ink-3: #9097B4;
    --ios-accent: #4E77FF;
    --ios-accent-fill: #3D68FF;
  }

  /* Pure OLED Black — MUST outrank html:not(.light) body.is-ios specificity (0,4,2) > (0,3,2)! */
  html:not(.light) body.is-ios[data-ios-theme="oled"],
  body.is-ios[data-ios-theme="oled"] {
    background: #000000 !important;
    --ios-canvas: #000000;
    --ios-card: #141418;
    --ios-card-2: #202026;
    --ios-menu-bg: rgba(18, 18, 22, 0.94);
    --ios-divider: rgba(255, 255, 255, 0.075);
    --ios-shadow: none;
    --ios-ink-1: #FFFFFF;
    --ios-ink-2: #A7A7B2;
    --ios-ink-3: #8C8C98;
  }

  /* Mandatory white ink on solid accent CTAs and active theme strip buttons */
  body.is-ios .pb, body.is-ios .pb span, body.is-ios .pb svg,
  body.is-ios .ios-theme-strip button.on, body.is-ios .ios-theme-strip button.on svg,
  body.is-ios .qchip.on {
    color: #FFFFFF !important;
  }
}
```

## 4. Iconography & Visual Craft Rules

1. **Solid Filled Vector Bento Glyphs (Ban Thin Wireframe SF Symbols on Dashboard Cards):**
   - On 2-column Bento Shortcut cards (`110pt` height, `18pt` continuous radius), place a soft `22pt` chevron badge bottom-left, an optional `9pt` live status dot top-right, and a **solid/gradient filled vector glyph (`32–34pt`)** bottom-right — never thin monochrome hollow SF Symbols.
2. **Free-Floating List Row Icons (Zero Grey Square Frames):**
   - Flags (`30×30pt`) and custom multi-tone icons sit directly on the clean card surface with **zero grey/white wrapper squares**.
   - When a row's leading icon is already a country flag, strip any duplicated leading flag emoji from the title text.
3. **Optional Dual Hero Metric Cards (Telemetry / Balance / KPI Pair):**
   - Paired `76pt`-tall horizontal gradient cards (`16pt` radius) with subtle tinted ambient glow (`glowColor @ 0.24` Light / `0.16` Dark) and large translucent directional watermark glyph on the right; automatically flatten to crisp solid fill under Reduce Transparency.
4. **Icon Picker / Media Grid Pattern (Loon 5-Column Grid):**
   - Sheet header: floating borderless circular `×` (left), bold title (center), floating circular `+` (right).
   - Horizontal preset pills below header (borderless white pill inactive, solid accent pill active).
   - **5-column soft borderless tile grid** (`#F6F7FB` Light / `#252638` Dark, `14pt` radius, `0` border) + **floating bottom Liquid Glass search bar (`Name/Keyword`)** pinned above the home indicator.

## 5. Glass, Edge-to-Edge Viewport & Auto-Hide Navigation Shell Rules

### 5.1 Edge-to-Edge Viewport & Snug Floating 4-Tab Dock (Zero Double-Inset)
1. **Viewport & WKWebView Pinning (Mandatory for Hybrid / PWA):**
   - Always include `<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">`.
   - In `UIViewController`, pin `WKWebView` directly to `view.topAnchor`/`view.bottomAnchor` (NOT `safeAreaLayoutGuide`) and set `webView.scrollView.contentInsetAdjustmentBehavior = .never`, then push `--ios-safe-top` and `--ios-safe-bottom` from `viewSafeAreaInsetsDidChange()`. Missing `viewport-fit=cover` creates an ugly `34px+` dead bar underneath the dock!
2. **Snug Capsule Dimensions (Compact & Close to Home Indicator):**
   - **Native iOS 26:** Use native SwiftUI `TabView` (3–4 balanced tabs) so iOS 26 renders the floating Liquid Glass capsule with real magnification & refraction automatically.
   - **iOS 17–18 & WKWebView / PWA:** Render a compact borderless floating capsule (`left: 12px; right: 12px; bottom: var(--ios-dock-bottom)` where `--ios-dock-bottom: max(10px, calc(var(--ios-safe-bottom) - 18px))` → **`16px` above screen bottom** on Face ID iPhones, sitting cleanly ~`3px` above the Home Indicator without overlapping it).
   - Capsule height **`54px`** (`padding: 4px`, `border-radius: 28px`, `.dock-tab` height `46px`, `border-radius: 23px`, icon `19px`, label `10px`). Tighten `.scroller` mobile bottom padding to `calc(80px + var(--ios-dock-bottom))`.

### 5.2 Facebook / iOS Safari-Style Scroll Auto-Hide Dock (Non-Negotiable for Content-Dense Apps)
- **Native SwiftUI (iOS 26+):** Apply `.tabBarMinimizeBehavior(.onScrollDown)` directly to `TabView` so scrolling downward smoothly shrinks/hides the bar to maximize reading space.
- **Native SwiftUI (iOS 17–18 custom floating dock):** Use `TAppIOSDockAutoHideState` in `ios-loon-kit.swift` (`onScrollGeometryChange` / `DragGesture` direction accumulator with `+18pt` hide / `-10pt` reveal thresholds and rubber-band guard).
- **WKWebView / PWA Reference CSS & JS:**
```css
.dock {
  position: fixed; left: 12px; right: 12px; bottom: var(--ios-dock-bottom); z-index: 45;
  padding: 4px; border-radius: 28px;
  background: var(--ios-menu-bg); backdrop-filter: blur(28px) saturate(160%);
  -webkit-backdrop-filter: blur(28px) saturate(160%); border: none;
  transform: translate3d(0, 0, 0); opacity: 1; will-change: transform, opacity;
  transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease;
}
body.dock-hidden .dock {
  transform: translate3d(0, calc(100% + var(--ios-dock-bottom) + 24px), 0);
  opacity: 0; pointer-events: none;
}
body.kbd-open .dock { display: none !important; }
/* Floating batch bars & toasts glide downward when dock hides */
body.dock-hidden .batch-bar, body.dock-hidden .toast {
  bottom: max(14px, var(--ios-safe-bottom));
}
```
```js
// Scroll auto-hide accumulator with iOS rubber-band bounce protection
let _dockHidden = false, _lastST = 0, _accum = 0, _lockUntil = 0;
function setDockHidden(hidden, lockMs = 0) {
  if (_dockHidden !== !!hidden) {
    _dockHidden = !!hidden;
    document.body.classList.toggle('dock-hidden', _dockHidden);
  }
  if (lockMs > 0) _lockUntil = Date.now() + lockMs;
}
scroller.addEventListener('scroll', () => {
  if (window.innerWidth > 768) { setDockHidden(false); return; }
  const st = scroller.scrollTop;
  const maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
  if (maxScroll < 40 || st <= 20) { _lastST = Math.max(0, st); _accum = 0; setDockHidden(false); return; }
  if (st < 0 || st >= maxScroll - 4) { _lastST = Math.max(0, Math.min(st, maxScroll)); return; } // Ignore bounce
  if (Date.now() < _lockUntil) { _lastST = st; _accum = 0; return; }
  const delta = st - _lastST; _lastST = st;
  if (Math.abs(delta) < 1) return;
  if ((delta > 0 && _accum < 0) || (delta < 0 && _accum > 0)) _accum = 0;
  _accum += delta;
  if (_accum >= 18 && st > 44) { setDockHidden(true); _accum = 0; }
  else if (_accum <= -10) { setDockHidden(false); _accum = 0; }
}, { passive: true });
// Always call setDockHidden(false, 280) on tab switch!
```

### 5.3 Decluttered 4-Tab Mobile Ergonomics & Density Patterns
1. **4 Balanced Root Tabs (T-VPN / T-Money Layout):** Organize every feature cleanly into 4 tabs (e.g. `Tổng quan` · `Sổ/Dữ liệu` · `Kế hoạch/Phân tích` · `Hệ thống`). Use horizontal segmented pills inside a tab instead of adding a 5th/6th dock tab.
2. **Contextual Header & Quick-Entry Bar:**
   - Keep Quick-Entry bar strictly on Tab 1 (Overview); hide on Tabs 2–4 so lists and settings start immediately under the header.
   - On Tab 4 (System/Settings), hide date-picker / AI / `+` controls and display a clean tappable **Version Status Pill** (`vX.Y.Z` + green dot when update is ready).
3. **2-Row Mobile Search + On-Demand Multi-Select (List / Ledger Tabs):**
   - Row 1 (`.search-main`): `[Search input flex:1]` + `[Chọn]` toggle (`height: 38px`, zero text clipping at `390px`).
   - Row 2 (`.tools-sub`): `[Bộ lọc]` + `[Secondary view toggle]` + `[Sort ▾]`. (Use `display: contents` on desktop so desktop keeps a single clean bar!)
   - Hide row checkboxes by default on mobile; show them only when `body.mob-select-mode` is active.
   - Inside day-grouped lists, omit redundant date strings from individual rows and shorten verbose account/wallet labels so primary titles & category pills never clip.
4. **Compact Heroes, Attention Box & Collapsible Disclosures:**
   - Collapse 4 tall vertical KPI cards into **1 Hero card + 3-column mini-metrics** on mobile so core charts/tables sit above the fold.
   - Consolidate stacked alert banners into one calm `.ios-attention-card`.
   - Group System/Settings controls into native iOS `.ios-list-card` rows (`44px+` touch target, pill `.sw` switches) and wrap deep technical setup/webhook/MCP config in collapsible `<details class="ios-disclosure">` (collapsed on mobile, expanded on desktop).
5. **Solid Content & Defensive Formatting:** Scrollable rows and Bento grids stay solid borderless cards (`#FFFFFF` / `#1E1E2C` / `#141418`) — never stack glass-on-glass. Always guard date/countdown math with `Number.isFinite(diffDays)` so missing timestamps never render `NaN`.
6. **Touch Ergonomics & Modals:** Minimum hit target `44×44pt`, screen margin `14–16pt`, sheets use `.presentationDetents([.medium, .large])` and `.presentationDragIndicator(.visible)`.

### 5.4 In-App 1-Tap Sideload Updater UI Pattern (External Cert Workflow)
For every iOS `T-*` app sideloaded via **T-Sign / ESign / KSign / Feather / AltStore** (see `super-dev/companions/dev-playbooks/macos-ios-swift-tapp.md` for backend endpoints):
- **Header Pill:** Tappable `vX.Y.Z` pill on Tab 4 (System) with green dot indicator when a newer build is detected.
- **Top System Card:** Clean grouped row (`Cập nhật ứng dụng · vX.Y.Z · Kiểm tra & cài 1 chạm`) pinned at the top of Tab 4.
- **Update Sheet / Modal:** Shows installed vs. latest version, release notes, source badge (`Mac LAN` / `Cloud`), streaming download progress bar + SHA-256 verification status, primary CTA **`Tải & Cài (.ipa)`** (triggers native `UIActivityViewController` Share Sheet for instant ESign/KSign/T-Sign/Feather import), and 1-tap OTA source buttons (`T-Sign`, `Feather`, `AltStore`).

## 6. Typography & Vietnamese Diacritic Safety

- **Hierarchy:** Screen titles `32–34pt` bold (native large title) or `21–24pt` bold (compact WKWebView topbar); section headers `18–22pt` bold; Bento card titles `15.5pt` semibold; row titles `14.5–15.5pt` medium; metadata/subtitles `12–12.5pt` secondary ink.
- **Metrics:** Always apply `.monospacedDigit()` / `font-variant-numeric: tabular-nums` on speeds, counters, latencies, balances, and timestamps.
- **Vietnamese:** Never clamp titles or subtitles below comfortable line spacing (`>= 1.25` heading, `>= 1.45` body); prefer `.lineLimit(2)` with `.minimumScaleFactor(0.9)` so diacritics (`â, ê, ô, ơ, ư` + tone marks) never clip.

## 7. Anti-Slop Checklist (Mandatory Before Shipping Any iPhone Screen)

- [ ] **Zero dark/grey `.strokeBorder` / `border: 1px solid` outlines** on cards, buttons, segmented bars, or pills (`rg -n "strokeBorder\(.*border"` returns `0`).
- [ ] **Edge-to-edge viewport & snug dock:** `viewport-fit=cover` + `contentInsetAdjustmentBehavior = .never` enabled; floating dock sits **`<= 18px/pt`** above screen bottom (`16px` target on Face ID iPhones), capsule height `<= 56px`, zero dead bottom strip.
- [ ] **Scroll auto-hide verified:** Scrolling down hides/minimizes the bottom dock smoothly (`260ms` ease); slight upward flick, top reach, or tab switch reveals it immediately; top/bottom rubber-band overscroll causes zero flicker; `.batch-bar` and `.toast` shift cleanly.
- [ ] **All 4 theme modes (`Sáng | Tối | Đen | Hệ thống`) verified visually** at `390×844` Light/Dark/OLED + Reduce Transparency fallback; **Pure OLED canvas verified exact `rgb(0,0,0)`** (`#000000`, never overridden by Midnight `#12121D`); solid accent pills & CTAs have crisp `#FFFFFF` ink.
- [ ] **Decluttered 4-tab ergonomics verified:** Quick-Entry bar scoped to Tab 1 only; Tab 2 search + `Chọn` never clip on `390px`; checkboxes hidden until selection mode; deep technical config tucked in `<details>`; zero `NaN` dates or horizontal overflow (`scrollWidth <= innerWidth`).
- [ ] **Dashboard Bento tiles** use solid/filled rich icons (no thin wireframe symbols); **list rows** have free-floating icons/flags without redundant grey wrapper boxes or duplicated flag emojis.
- [ ] **In-app 1-tap sideload updater** present on System tab (for `T-*` apps), with unsigned IPA + `LSApplicationQueriesSchemes` (`tsign`, `feather`, `altstore`, `esign`, `ksign`).
