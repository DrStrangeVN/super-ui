---
name: cross-platform-parity
description: 1:1 UI/UX parity blueprint translating Apple Liquid Glass, navigation shells, tokens, typography, hit targets, and spring motion across iOS 26 (SwiftUI), macOS 26 (SwiftUI/AppKit), and Web (React/Next.js + Tailwind v4).
---

# Cross-Platform Parity (iOS 26 ↔ macOS 26 ↔ Web)

Use this companion whenever Trí asks for a product spanning **iOS + macOS + Web** (or porting a Web app to native macOS/iOS without losing design coherence).

## 1. Platform Navigation Shell Parity

| Product Shape | iOS 26 (SwiftUI) | macOS 26 (SwiftUI / AppKit) | Web (React / Next.js / Tailwind v4) |
|---|---|---|---|
| **Workspace / SaaS / CRM** | `TabView` (<= 4 balanced root tabs, `.tabBarMinimizeBehavior(.onScrollDown)` / snug auto-hide dock) + `NavigationStack` + `.sheet` inspector | `NavigationSplitView` (`220px` sidebar) + solid Inset Content Sheet (`13px` radius) | Fixed `232px` recessed sidebar + `13px` Inset Content Sheet (`<768px`: snug auto-hide 4-tab dock + sheets) |
| **Utility / Network / Monitor** | Snug floating glass 4-tab dock (`16pt` clearance, auto-hide on scroll) + 2-col `LazyVGrid` Bento | Borderless `FullSizeContentView` window + `NSVisualEffectView` + Bento grid | Responsive Bento container (`max-w-5xl`, translucent header/dock over calm canvas) |
| **Chat / AI Copilot / Notes** | `NavigationStack` + collapsible drawer + sticky glass composer pill | `NavigationSplitView` (`240px` history) + centered `68ch` stream | `260px` collapsible left rail + centered `720px` thread + sticky composer |
| **Settings & Preferences** | `Form` with grouped sections (`insetGrouped`) | Native `Settings` scene (`TabView` or `480–640px` modal sheet) | Centered `640px` hairline-bordered section cards (`1px solid var(--line)`) |

## 2. Glass & Surface Translation Matrix

| Surface Role | iOS 26 | macOS 26 | Web / Electron |
|---|---|---|---|
| **Navigation Chrome (Rail / Tab Bar / Toolbar)** | Native `.tabBar` / `.toolbar` + `GlassEffectContainer` | `NSVisualEffectView` (`.sidebar`, `.behindWindow`) or `.glassEffect()` | `backdrop-filter: blur(20px) saturate(135%)` + `rgba` neutral tint + `1px` hairline |
| **Primary Reading / Data Canvas** | `Color(.systemGroupedBackground)` + opaque `secondarySystemGroupedBackground` | Solid Inset Sheet (`#101217` Dark / `#FFFFFF` Light, `13px` radius) | Solid `--bg-sheet` (`#101217` / `#FFFFFF`), `1px solid var(--line)` |
| **Floating Popover / `⌘K` Command Palette** | `.sheet` with `.presentationDetents([.medium, .large])` | `.popover` / `NSPanel` floating glass (`blur 24px`) | Centered modal (`max-w-lg`, `blur(22px)`, `1px solid var(--line-strong)`) |
| **Reduce Transparency Fallback** | `UIAccessibility.isReduceTransparencyEnabled` -> opaque surface | `@Environment(\.accessibilityReduceTransparency)` -> solid `#15171D`/`#FFFFFF` | `@media (prefers-reduced-transparency: reduce)` + explicit `data-glass="solid"` |

## 3. Token, Hit Target & Typography Parity

| Dimension | iOS 26 | macOS 26 | Web (Desktop / Mobile) |
|---|---|---|---|
| **Min Hit Target** | `44 × 44 pt` | `28–32 pt` (toolbar/table) · `36 pt` primary CTA | `32–36px` desktop · `44px` on `@media (pointer: coarse)` / `< 768px` |
| **Corner Radius** | `16–20 pt` cards, `9999` capsules (continuous curve) | `18 pt` window, `13 pt` inset sheet, `10–12 pt` cards, `8 pt` buttons | `13px` inset sheet, `12px` cards, `8px` buttons/inputs, `9999px` pills |
| **Body Type** | `.body` (`17pt` base Dynamic Type) | `.body` (`13pt` base macOS standard) | `14px` workspace / `15–16px` editorial prose (`line-height: 1.5–1.65`) |
| **Numeric Data** | `.monospacedDigit()` | `.monospacedDigit()` | `font-variant-numeric: tabular-nums` |
| **Shortcuts** | `.keyboardShortcut(...)` for iPad | Full `⌘K`, `⌘,`, `⌘1–9`, `Esc` support | `⌘K` palette, `Esc` dismiss, visible `<kbd>` hints |
| **Motion** | `.snappy(duration: 0.3)` / `.spring(duration: 0.35, bounce: 0.15)` | `0.2s–0.28s` crisp ease-out | `160–220ms cubic-bezier(0.22, 1, 0.36, 1)` (respect `prefers-reduced-motion`) |

## 4. Parity Rules That Prevent "Port Smell"

1. Never ship macOS traffic lights (`● ● ●`) or tiny `24px` desktop controls onto iOS or mobile web.
2. Never ship giant `56px` mobile bottom tab bars onto macOS desktop windows (use `220px` sidebar rail or compact topbar).
3. Share **semantic tokens** (`--bg-chrome`, `--bg-sheet`, `--line`, `--text-1`, `--accent`) across all three targets while letting each platform keep its native navigation chrome.
4. **iPhone WKWebView / PWA Edge-to-Edge & Snug Auto-Hide Dock:** Always declare `viewport-fit=cover` + `contentInsetAdjustmentBehavior = .never`, position the 4-tab floating capsule snug at `--ios-dock-bottom: max(10px, calc(var(--ios-safe-bottom) - 18px))` (`54px` height), auto-hide on downward scroll with iOS rubber-band bounce protection, scope Quick-Entry strictly to Tab 1, and use a 2-row search + on-demand multi-select bar on list tabs (`display: contents` on desktop).
