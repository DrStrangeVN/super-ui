# Preset 6: Minimal Bento Showcase (Editorial Web Product & Portfolio)

Reference brand files: `engines/design-md/apple/DESIGN.md`, `engines/design-md/vercel/DESIGN.md`, `engines/design-md/stripe/DESIGN.md`.

## 1. When to Choose / When NOT to Choose

- **Choose for:** Product launch & landing pages, clean SaaS marketing sites, developer tool showcases, minimal portfolios, media/gallery storefronts where restraint signals high craft.
- **Do NOT choose for:** Multi-tab operational dashboards or data tables (use `tahoe-inset-workspace` or `linear-precision-dark`).

## 2. Exact Color & Surface Tokens (Light & Dark Monochrome)

```css
/* Light Showcase (Apple / Vercel Light) */
:root[data-theme="light"] {
  --bg-canvas: #FFFFFF;
  --bg-tile: #F5F5F7;        /* Apple calm neutral tile */
  --bg-tile-alt: #FAFAFA;
  --border-subtle: rgba(0, 0, 0, 0.08);
  --text-primary: #1D1D1F;
  --text-secondary: #6E6E73;
  --cta-bg: #1D1D1F;
  --cta-fg: #FFFFFF;
  --accent: #0071E3;         /* Optional single Apple link/focus blue */
}

/* Dark Showcase (Vercel / Linear Dark) */
:root[data-theme="dark"] {
  --bg-canvas: #09090B;
  --bg-tile: #111114;
  --bg-tile-alt: #16161A;
  --border-subtle: rgba(255, 255, 255, 0.09);
  --text-primary: #FAFAFA;
  --text-secondary: #A1A1AA;
  --cta-bg: #FAFAFA;
  --cta-fg: #09090B;
  --accent: #3B82F6;
}
```

## 3. Glass & Material Rules

- **Sticky Pill Navbar Only:** Centered floating topbar (`height: 52px`, `border-radius: 9999px` or full-width hairline), `backdrop-filter: blur(16px) saturate(140%)`, subtle `1px solid var(--border-subtle)`.
- **Bento Tiles Are Solid Matte:** Product showcase tiles use crisp flat `--bg-tile` (`20–24px` continuous radius) with high-res UI previews or clean typography — never rainbow mesh blobs.

## 4. Typography & Vietnamese Diacritic Safety

- **Display:** `"SF Pro Display", "Plus Jakarta Sans", "Inter", system-ui, sans-serif`, `font-weight: 600–700`, `letter-spacing: -0.02em`, `line-height: 1.15` (safe for Vietnamese diacritics).
- **Hero Scale:** Desktop `clamp(2.25rem, 4.5vw, 3.75rem)`, subtitle `18px / lh 1.55`, max width `58ch` centered or crisp left-aligned grid.

## 5. Layout Shell Blueprint

- **Container:** `max-width: 1120px`, `padding: 0 24px`.
- **Section Rhythm (4–5 tight sections max):**
  1. Floating minimal navbar (Logo + 3–4 links + 1 CTA).
  2. Crisp Hero (1 clear headline, 1-sentence value prop, max 2 CTAs + clean product frame/live interactive preview).
  3. **Bento Feature Grid** (`12-column` CSS grid: 2 wide `col-span-7`/`col-span-5` + 3 compact `col-span-4` tiles, `16px` gap).
  4. Pricing or Proof strip (clean 2–3 columns or `1px` comparison table — zero confetti/badges everywhere).
  5. Quiet Footer (links in 3–4 columns, no newsletter clutter).

## 6. Component & Motion Spec

- **Buttons:** `40–44px` height, `9999px` pill or `10px` radius, zero drop shadow, crisp contrast inversion on hover (`opacity: 0.9` or tonal shift).
- **Motion (Emil Kowalski / Motion.dev discipline):**
  - Only animate `transform` and `opacity`.
  - Hover micro-lift `translateY(-2px)` (`180ms cubic-bezier(0.22, 1, 0.36, 1)`).
  - Scroll reveal `once: true`, subtle `8px` rise — zero dizzying parallax or 3D tilt gimmicks.

## 7. Anti-Slop Checklist

- [ ] Zero generic "AI purple-blue gradient" text or glowing hero orbs.
- [ ] Zero fake 3-card testimonial carousels with stock-photo avatars.
- [ ] Zero wall-of-logos or noisy floating badges; every Bento tile shows real product structure.
- [ ] Mobile (`390px`) stacks cleanly to 1-column with `16px` padding and zero horizontal overflow.
