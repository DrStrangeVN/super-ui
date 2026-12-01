# Preset 2: Tahoe Inset Workspace (macOS 26 Chrome-Only Glass + Matte Sheet)

Deep implementation guide: `companions/tahoe-minimal-glass/SKILL.md` (with `references/tokens.css`, `references/native-macos-host.md`, `references/web-ui-architecture.md`, and `examples/web-ui-demo.html`).

## 1. When to Choose / When NOT to Choose

- **Choose for:** Web SaaS workspaces, CRM/order management, admin portals, desktop Electron/WKWebView apps, project & inventory tools where users spend hours reading tables, inspecting records, and switching views.
- **Do NOT choose for:** Simple consumer marketing landing pages (use `minimal-bento-showcase`) or iOS-first mobile utilities (use `cupertino-native-ios`).

## 2. Exact Color & Surface Tokens

```css
/* Dark Mode (Default Workspace) */
:root[data-theme="dark"] {
  --bg-chrome: rgba(14, 16, 22, 0.78);   /* Outer sidebar rail / topbar */
  --bg-sheet: #101217;                   /* Crisp matte Inset Content Sheet */
  --bg-elevated: #161921;                /* Popover, command palette, drawer */
  --bg-subtle: #1B1F29;                  /* Hover row, secondary chip */
  --line: rgba(255, 255, 255, 0.08);     /* 1px structural divider */
  --line-strong: rgba(255, 255, 255, 0.14);
  --text-1: #F3F4F6;
  --text-2: #9CA3AF;
  --text-3: #6B7280;
  --accent: #3B82F6;                     /* Single calm cobalt accent */
  --accent-fg: #FFFFFF;
}

/* Light Mode */
:root[data-theme="light"] {
  --bg-chrome: rgba(244, 245, 248, 0.82);
  --bg-sheet: #FFFFFF;
  --bg-elevated: #FFFFFF;
  --bg-subtle: #F3F4F6;
  --line: rgba(15, 23, 42, 0.08);
  --line-strong: rgba(15, 23, 42, 0.14);
  --text-1: #0F172A;
  --text-2: #475569;
  --text-3: #94A3B8;
  --accent: #2563EB;
  --accent-fg: #FFFFFF;
}
```

### Glass Intensity Modes
- `glass-clear`: `blur(24px) saturate(140%)`, chrome alpha `0.62`.
- `glass-balanced` *(default)*: `blur(20px) saturate(135%)`, chrome alpha `0.78`.
- `glass-solid` / `reduce-transparency`: `blur(0)`, opaque `--bg-sheet`.

## 3. Glass & Material Rules

1. **Chrome-Only Glass Rule:** Frosted blur is allowed **ONLY** on the recessed outer sidebar rail, sticky top bar, `⌘K` command palette, floating dock, and modal overlays (`364px` popovers).
2. **Matte Inset Content Sheet:** The main workspace sits inside a rounded inset container (`border-radius: 13px`, `margin: 8px 8px 8px 0` on desktop, `1px solid var(--line)`) with a flat, solid `--bg-sheet` background. Tables, forms, and charts NEVER sit on translucent glass.
3. **Structural Grid:** Separate KPI cells and toolbars with `1px solid var(--line)` shared borders (Geist 2.0 style) instead of floating 12 detached rounded boxes with shadows.

## 4. Typography & Vietnamese Diacritic Safety

- **Sans:** `"SF Pro Text", "Inter", "Plus Jakarta Sans", system-ui, sans-serif`.
- **Mono:** `"JetBrains Mono", "SF Mono", ui-monospace, monospace` with `tabular-nums` for IDs, prices, and timestamps.
- **Hierarchy:** Page title `20px / 600 / lh 1.3`, Section `14px / 600`, Body/Table cell `13.5px / 400 / lh 1.5`, Meta `12px / 500`.

## 5. Layout Shell Blueprint

```text
+-------------------------------------------------------------------+
| [Sidebar 232px]  |  [Inset Content Sheet — radius 13px, solid]     |
|  - App Logo      |  Header Bar (52px, border-b 1px, ⌘K trigger)    |
|  - Search ⌘K     |  ---------------------------------------------- |
|  - Nav Groups    |  KPI Strip (1px structural grid, 3–4 metrics)   |
|  - Status        |  Filter Bar + Primary Action Button             |
|  - Theme/Glass   |  Clean Data Table / Kanban / Detail Drawer      |
+-------------------------------------------------------------------+
```
- **Mobile (`< 768px`):** Sidebar collapses to bottom sheet / drawer; Inset Sheet fills viewport (`margin: 0`, `border-radius: 0`), single-column cards replace wide tables.

## 6. Component & Motion Spec

- **Buttons:** `34px` desktop height (`44px` mobile), `8px` radius, `0` shadow. Primary = solid `--accent` or solid monochrome inverse; Secondary = `1px solid var(--line-strong)` ghost.
- **Inputs & Tables:** `36px` input height, `44px` table row height, subtle hover `var(--bg-subtle)`, inline status dots (`8px`) + muted pill (`rgba` 10% tint, zero loud borders).
- **Motion:** Drawer/sheet transition `180ms cubic-bezier(0.22, 1, 0.36, 1)`; instant `100ms` row hover; zero layout bounce.

## 7. Anti-Slop Checklist

- [ ] Zero `linear-gradient` or `radial-gradient` backgrounds on page, cards, charts, or CTA buttons.
- [ ] Every table numeric column uses `tabular-nums` and right alignment.
- [ ] Empty states, loading skeletons, and error banners fit inside the same `1px` grid without cartoon illustrations.
- [ ] Both Light and Dark modes pass WCAG AA contrast (`>= 4.5:1`).
