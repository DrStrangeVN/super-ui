# Preset 3: Linear Precision Dark (Keyboard-First Monochrome Dark)

Reference brand files: `engines/design-md/linear.app/DESIGN.md`, `engines/design-md/vercel/DESIGN.md`, `engines/design-md/raycast/DESIGN.md`.

## 1. When to Choose / When NOT to Choose

- **Choose for:** Developer consoles, deployment/API dashboards, issue trackers, AI code copilots, SQL/database inspectors, high-density productivity tools built for keyboard-first power users.
- **Do NOT choose for:** Consumer lifestyle apps, personal finance/banking needing warm human trust (use `swiss-editorial-light` or `cupertino-native-ios`), or casual reading/docs.

## 2. Exact Color & Surface Tokens

```css
:root {
  --bg-canvas: #08090B;      /* Deepest background */
  --bg-surface-1: #0F1014;   /* Sidebar & panel base */
  --bg-surface-2: #15171D;   /* Card, elevated row, popover */
  --bg-surface-3: #1C1F27;   /* Active hover / selected item */
  --border-subtle: rgba(255, 255, 255, 0.075);
  --border-strong: rgba(255, 255, 255, 0.14);
  --text-primary: #F7F8F8;
  --text-secondary: #9BA1A6;
  --text-muted: #5E646E;
  --accent: #5E6AD2;         /* Restrained indigo — ONLY focus ring, active nav, primary CTA */
  --accent-hover: #6E79DF;
  --ring-focus: rgba(94, 106, 210, 0.45);
}
```

### Tailwind v4 `@theme`
```css
@theme {
  --color-canvas: #08090B;
  --color-surface: #0F1014;
  --color-elevated: #15171D;
  --color-border: rgba(255, 255, 255, 0.075);
  --color-ink: #F7F8F8;
  --color-muted: #9BA1A6;
  --color-accent: #5E6AD2;
}
```

## 3. Glass & Material Rules

- **Default flat tonal layers:** Elevation is expressed through `#08090B` -> `#0F1014` -> `#15171D` + `1px solid var(--border-subtle)`, NOT blur.
- **Glass reserved strictly for `⌘K` Command Palette & Context Menus:** `background: rgba(18, 20, 26, 0.84); backdrop-filter: blur(18px); border: 1px solid var(--border-strong);`.

## 4. Typography & Vietnamese Diacritic Safety

- **Primary Font:** `"Inter", "SF Pro Display", system-ui, sans-serif` (`font-feature-settings: "cv02", "cv03", "cv04", "cv11"`).
- **Mono Font:** `"Geist Mono", "JetBrains Mono", ui-monospace, monospace` for IDs (`UI-104`), shortcuts (`⌘K`, `G then D`), timestamps, and logs.
- **Scale:** Compact operational sizing — Header `16px / 600`, List item `13px / 500`, Metadata `12px / 400`, Micro badge `11px / 500`. Maintain `line-height >= 1.45` for Vietnamese copy.

## 5. Layout Shell Blueprint

- **3-Pane / 2-Pane Split:** Left sidebar (`220px` collapsible) + Center list/canvas + Optional right inspector (`340px` slide-over, `1px` left border).
- **Keyboard Navigation:** Every primary list supports `↑/↓` row selection, `Enter` to open detail, `⌘K` command bar, `/` to filter, `Esc` to close. Display muted `<kbd>` hints cleanly (`11px`, `--bg-surface-3`, `1px` border).

## 6. Component & Motion Spec

- **Buttons:** `30–32px` compact height, `6px` radius. Primary CTA uses `--accent` (`#5E6AD2`) or crisp `#F7F8F8` with `#08090B` text (Vercel monochrome).
- **Status Badges:** `12px` inline icon + text (`Running`, `Queued`, `Failed`) — avoid oversized pill backgrounds when a crisp `6px` dot + label is cleaner.
- **Motion:** Fast, crisp transitions (`120–160ms ease-out`). No slow floaty reveals on operational views.

## 7. Anti-Slop Checklist

- [ ] No purple-pink cyberpunk gradients or glowing neon borders.
- [ ] Sidebar never holds more than 2 nested levels; secondary tools live in `⌘K`.
- [ ] Every interactive control has a crisp `:focus-visible` ring (`2px solid var(--ring-focus)`).
- [ ] Scrollbars stay slim and non-intrusive; sticky headers preserve `1px` bottom border.
