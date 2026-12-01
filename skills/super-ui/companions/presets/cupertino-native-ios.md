# Preset 5: Cupertino Native iOS (iOS 26 HIG + Floating Glass Tab Bar)

Reference engines: `engines/dimillian-swiftui/INDEX.md`, `engines/swift-ios-ui/INDEX.md`, `engines/swiftui-expert/SKILL.md`, `engines/hig-agent-skills/SKILL.md`.

## 1. When to Choose / When NOT to Choose

- **Choose for:** Native iPhone/iPad SwiftUI apps (habit/health trackers, personal finance, utilities, notes, booking, social/media readers) and mobile-first PWAs needing genuine iOS ergonomics.
- **Do NOT choose for:** Desktop-first multi-pane SaaS admin tables (use `tahoe-inset-workspace`).

## 2. Exact Color & Surface Tokens (Semantic iOS System)

### SwiftUI (Automatic Light & Dark)
- **Canvas:** `Color(.systemGroupedBackground)` for list-based screens; `Color(.systemBackground)` for clean full-bleed detail/reader views.
- **Grouped Cards / Rows:** `Color(.secondarySystemGroupedBackground)` (`16pt`–`20pt` continuous rounded corners).
- **Typography:** `.primary`, `.secondary`, `.tertiary` (never hardcode `#000000` or `#FFFFFF`).
- **Tint / Accent:** Single system tint (`Color.accentColor`, e.g., `#007AFF` calm blue or `#18181B`/`#F5F6F8` monochrome adaptive).
- **Hairline Divider:** `Divider()` (`0.5pt` native hairline, inset `16pt`).

### Web / PWA Mobile Mirror
```css
:root {
  --ios-bg: #F2F2F7;
  --ios-card: #FFFFFF;
  --ios-separator: rgba(60, 60, 67, 0.16);
  --ios-label: #000000;
  --ios-label-2: rgba(60, 60, 67, 0.65);
  --ios-tint: #007AFF;
}
@media (prefers-color-scheme: dark) {
  :root {
    --ios-bg: #000000;
    --ios-card: #1C1C1E;
    --ios-separator: rgba(84, 84, 88, 0.45);
    --ios-label: #FFFFFF;
    --ios-label-2: rgba(235, 235, 245, 0.62);
    --ios-tint: #0A84FF;
  }
}
```

## 3. Glass & Material Rules (iOS 26 Native Discipline)

1. **System Chrome Gets Glass Automatically:** Let iOS 26 `TabView`, `NavigationStack` toolbars, `.searchable`, and `.sheet` carry the native Liquid Glass floating chrome.
2. **Content Stays Solid & Calm:** Scrollable feed rows, grouped settings, and charts stay on opaque `secondarySystemGroupedBackground` cards — never stack glass-on-glass inside `List` or `ScrollView`.
3. **Custom Floating Pills Only:** If adding a custom floating action pill or mini-player above the tab bar, wrap siblings in `GlassEffectContainer` and use `.glassEffect(.regular.interactive(), in: .capsule)` (with `#available(iOS 26, *)` fallback to `.ultraThinMaterial`).

## 4. Typography & Vietnamese Diacritic Safety

- **Dynamic Type Only:** Use `.largeTitle`, `.title2`, `.headline`, `.body`, `.subheadline`, `.callout`, `.footnote`, `.caption` — never lock fixed `Font.system(size:)` for readable prose so Dynamic Type scales cleanly.
- **Metrics:** Apply `.monospacedDigit()` on prices, timers, counters, and health stats.
- **Vietnamese:** Default SF Pro line spacing handles Vietnamese marks cleanly; avoid `.lineLimit(1)` on user-facing labels where truncation hides tone marks — prefer `.lineLimit(2)` with `.minimumScaleFactor(0.9)` when tight.

## 5. Layout Shell Blueprint

- **Navigation:** `TabView` (max 4–5 tabs) -> each tab wraps its own `NavigationStack(path:)` -> large title collapses smoothly to inline title on scroll.
- **Touch Ergonomics:** Minimum hit target `44×44pt`, primary actions placed in the lower thumb zone (`.toolbar(placement: .bottomBar)` or sticky bottom sheet CTA), horizontal screen margin `16pt` (compact) / `20pt`.
- **Modals:** `.sheet` with `.presentationDetents([.medium, .large])` and `.presentationDragIndicator(.visible)`.

## 6. Component & Motion Spec

- **SF Symbols:** Uniform `regular` or `medium` weight, `.symbolRenderingMode(.hierarchical)` or `.monochrome` — never `.multicolor` cartoon icons everywhere.
- **Haptics:** `.sensoryFeedback(.selection, trigger:)` on tab/filter switches; `.sensoryFeedback(.success, trigger:)` on primary completion.
- **Motion:** Native interactive spring (`.snappy(duration: 0.3)`), `matchedTransitionSource` / `.navigationTransition(.zoom(...))` for card-to-detail transitions.

## 7. Anti-Slop Checklist

- [ ] No custom non-native hamburger menus on iPhone (use `TabView` + `NavigationStack`).
- [ ] Safe areas (`safeAreaInset`, notch/Dynamic Island, home indicator) respected everywhere.
- [ ] VoiceOver labels + Dynamic Type (`AX1–AX3`) verified; no clipped Vietnamese text.
- [ ] Max 1 primary tint color; zero decorative gradients behind list cells.
