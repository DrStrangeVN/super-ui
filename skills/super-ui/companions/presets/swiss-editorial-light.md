# Preset 4: Swiss Editorial Light (Warm Paper & High-Clarity Craft)

Reference brand files: `engines/design-md/claude/DESIGN.md`, `engines/design-md/notion/DESIGN.md`, `engines/design-md/mintlify/DESIGN.md`, `engines/design-md/mercury/DESIGN.md`, `engines/design-md/cal/DESIGN.md`.

## 1. When to Choose / When NOT to Choose

- **Choose for:** AI chat & writing assistants, knowledge bases, technical documentation, note-taking editors, personal finance/treasury apps, booking & scheduling flows, and calm form-heavy web apps.
- **Do NOT choose for:** Real-time NOC/monitoring dark consoles (use `linear-precision-dark`) or translucent macOS desktop utilities (use `apple-liquid-glass`).

## 2. Exact Color & Surface Tokens

```css
:root {
  --bg-page: #FAF9F6;        /* Warm editorial off-white (never harsh #FFFFFF everywhere) */
  --bg-card: #FFFFFF;        /* Pure white crisp focal surfaces */
  --bg-subtle: #F2F0EC;      /* Warm stone hover / sidebar / code block */
  --border-hairline: #E5E2DC;
  --border-strong: #D0CBC2;
  --text-primary: #18181B;   /* Rich charcoal ink (easier on eyes than #000000) */
  --text-secondary: #52525B;
  --text-muted: #8A8A93;
  --accent: #18181B;         /* Monochrome ink CTA by default; optional warm accent #C25934 */
  --accent-fg: #FAF9F6;
  --focus-ring: rgba(24, 24, 27, 0.25);
}
```

## 3. Glass & Material Rules

- **Paper-First Materiality:** Keep content surfaces opaque, crisp, and calm. No heavy dark blurs over light pages.
- **Minimal Sticky Header / Command Sheet:** If using translucency on the sticky topbar (`56px`), use `background: rgba(250, 249, 246, 0.86); backdrop-filter: blur(14px); border-bottom: 1px solid var(--border-hairline);`.

## 4. Typography & Vietnamese Diacritic Safety

- **UI & Headings:** `"Plus Jakarta Sans", "Inter", "SF Pro Display", system-ui, sans-serif` (or `"Newsreader"` / `"Instrument Serif"` *only* for editorial H1 titles when appropriate, never for form labels).
- **Body Measure:** Clamp long-form text, docs, and AI responses to `max-width: 68ch` (`~680px`), `15–16px`, `line-height: 1.65` for effortless Vietnamese reading.
- **Numbers / Money:** Always `font-variant-numeric: tabular-nums`.

## 5. Layout Shell Blueprint

- **Docs / Knowledge Base:** `240px` quiet left tree + `68ch` centered content column + `200px` right "On this page" TOC (`>= 1280px`).
- **AI Chat / Writing:** Centered `720px` conversation/document stream, sticky bottom composer (`16px` radius, `#FFFFFF`, `1px solid var(--border-strong)`, subtle `0 2px 8px rgba(0,0,0,0.04)` elevation), collapsible left history rail (`260px`).
- **Booking / Finance:** Centered `520–860px` card container with generous whitespace (`32–40px` padding), clean step indicator, zero visual clutter.

## 6. Component & Motion Spec

- **Buttons:** `36–40px` height, `8px` or `9999px` pill radius, crisp ink fill `#18181B` -> `#27272A` hover. Secondary uses `#FFFFFF` + `1px solid var(--border-strong)`.
- **Cards:** `#FFFFFF` on `#FAF9F6` with `1px solid var(--border-hairline)`, `12px` radius, `0` heavy shadows.
- **Motion:** Gentle opacity + `4px` Y-translate (`180ms cubic-bezier(0.22, 1, 0.36, 1)`). Text streams smoothly without layout jumping.

## 7. Anti-Slop Checklist

- [ ] Zero saturated rainbow gradients, floating 3D icons, or heavy SaaS drop shadows.
- [ ] Reading width never exceeds `72ch` on prose blocks.
- [ ] Forms show clear inline labels above inputs (never placeholder-only fields) and calm inline error text.
- [ ] Contrast between `--text-secondary` and `--bg-page` stays `>= 4.5:1`.
