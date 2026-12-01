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

## 3. Vietnamese Typography & Formatting

- Never clamp headings under `line-height: 1.25` or body prose under `1.5` so Vietnamese diacritics (`â, ê, ô, ơ, ư` + tone marks) never clip.
- Prefer `"SF Pro Display" / "SF Pro Text"`, `"Inter"`, or `"Plus Jakarta Sans"` for UI; `"JetBrains Mono"` / `"SF Mono"` for numeric/code data.
- Clamp long-form reading measure to `65–72ch`.

## 4. Visual Verification Gate

- Before claiming UI work complete, verify both **Light and Dark** states (or target theme), **Mobile (`390px`) + Desktop (`1440px`)** for Web, and **Reduce Transparency** fallback on glass interfaces.
- Run `impeccable` / `web-design-guidelines` / `swiftui-performance-audit` when finishing major surfaces.
