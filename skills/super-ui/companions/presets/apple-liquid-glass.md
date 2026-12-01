# Preset 1: Apple Liquid Glass (True Translucent T-VPN / Loon Grade)

Deep implementation guide: `companions/apple-liquid-glass/SKILL.md` (with `references/swiftui-kit.swift` & `references/web-electron-tokens.css`).

## 1. When to Choose / When NOT to Choose

- **Choose for:** macOS native utilities, menu bar apps, VPN/network monitors, system dashboards, Electron/WKWebView desktop tools, iOS 26 control surfaces where calm wallpaper bleed-through makes the app feel native to macOS/iOS.
- **Do NOT choose for:** Dense 15-column data tables, long-form reading/docs, multi-step enterprise accounting forms, or unstyled web pages sitting on flat `#FFFFFF` without a backdrop layer (glass without depth looks muddy).

## 2. Exact Color & Surface Tokens

### CSS / Tailwind v4 / Electron Tokens
```css
:root {
  --glass-opacity: 0.72; /* Adjustable 0.00 -> 1.00 */
  --glass-blur: 28px;
  --glass-saturate: 165%;

  /* Dark (Default for wallpaper-backed macOS glass) */
  --surface-glass: rgba(20, 22, 28, calc(0.44 + var(--glass-opacity) * 0.42));
  --surface-card: rgba(255, 255, 255, 0.055);
  --surface-card-hover: rgba(255, 255, 255, 0.085);
  --border-hairline: rgba(255, 255, 255, 0.12);
  --border-specular: rgba(255, 255, 255, 0.22);
  --text-primary: #F5F6F8;
  --text-secondary: rgba(245, 246, 248, 0.68);
  --text-muted: rgba(245, 246, 248, 0.44);
  --accent: #0A84FF; /* Apple System Blue — ONLY for active CTA & live status */
  --status-ok: #30D158;
  --status-warn: #FF9F0A;
  --status-err: #FF453A;
}

@media (prefers-reduced-transparency: reduce) {
  :root {
    --surface-glass: #15171D;
    --surface-card: #1C1F27;
    --glass-blur: 0px;
  }
}
```

### SwiftUI (iOS 26+ / macOS 26+ Native)
- **Container:** Wrap sibling glass controls inside `GlassEffectContainer(spacing: 12)` so GPU passes merge cleanly and morphing transitions stay 120Hz.
- **Modifier order:** Typography -> Padding -> `.glassEffect(.regular.interactive(), in: .rect(cornerRadius: 16))` (never put `.padding()` after `.glassEffect()`).
- **Fallback (< iOS 26 / macOS 26):** `.background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 16, style: .continuous))` + `0.5pt` `.white.opacity(0.14)` hairline stroke.

## 3. Glass & Material Rules

1. **Zero Color Wash:** Never tint the glass canvas blue/purple/green. Keep glass neutral charcoal or neutral milk white; let the OS wallpaper or single subtle ambient canvas breathe through.
2. **Uniform Bento Cards:** Inside a grid, every card uses the exact same `--surface-card` opacity and `16px` (`--radius-card`) continuous corners. Never mix 4 different card styles on one screen.
3. **Specular Edge Only:** Elevation comes from `1px solid var(--border-hairline)` plus a subtle `inset 0 1px 0 var(--border-specular)` top highlight — zero muddy drop shadows (`0 20px 60px black`).

## 4. Typography & Vietnamese Diacritic Safety

- **Fonts:** `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", sans-serif`; numbers/IPs/latencies use `"SF Mono", ui-monospace, monospace` with `font-variant-numeric: tabular-nums`.
- **Vietnamese rules:** Never use `line-height < 1.35` on headings or `< 1.5` on body; avoid tight negative tracking (`letter-spacing < -0.025em`) so dấu mũ (`â, ê, ô, ơ, ư`) and dấu thanh never clip against card borders.

## 5. Layout Shell Blueprint

- **macOS Window:** `840×560` to `1120×720`, outer `18px` window radius, `220px` translucent sidebar (`NSVisualEffectView` `.sidebar` / `.behindWindow`), main Bento canvas with `20px` outer padding and `12px` grid gap.
- **iOS 26:** Floating `.tabBar` + compact glass header pill + `LazyVGrid` (`12pt` gap) + bottom glass action dock.

## 6. Component & Motion Spec

- **Buttons:** Primary CTA solid `#0A84FF` (or monochrome high-contrast `#F5F6F8` on dark), secondary `.buttonStyle(.glass)`.
- **Sliders / Switches:** Native Cupertino toggle (`38×22` web / native `Toggle`), include a **Glass Opacity (0–100%)** slider in Settings for user control.
- **Motion:** SwiftUI `.spring(duration: 0.35, bounce: 0.15)` / Web `cubic-bezier(0.22, 1, 0.36, 1)` (`180–260ms`). No bouncing cards or idle float loops.

## 7. Anti-Slop Checklist

- [ ] No neon glow around cards or buttons (`box-shadow: 0 0 24px #0A84FF` is banned).
- [ ] Max 1 primary accent (`#0A84FF`) across the viewport; status colors reserved strictly for status dots/badges.
- [ ] `prefers-reduced-transparency` / macOS Reduce Transparency tested and legible (`>= 4.5:1` contrast).
- [ ] Zero decorative gradient blobs stacked behind text.
