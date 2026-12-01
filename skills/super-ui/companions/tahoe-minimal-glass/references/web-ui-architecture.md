# Web UI Architecture (`HTML` / `React` / `Next.js` / `Tailwind` / `Electron`)

Because standard web browsers do not expose macOS `NSVisualEffectView`, Web UIs achieve an elite **Tahoe 26 Minimal Liquid Glass + Linear Inset Sheet** hierarchy without color washes or gradients:

- **Chrome-Only Glass vs. Matte Inset Sheet**: Keep glass blur strictly on navigation & floating chrome (outer rail `#08090C` / `#EFF1F5`, sticky `.top`, `.dock`, `.pal`, `.menu`, `.pop-float`, `.sheet`), while housing primary tables, diffs, ledgers, and charts inside a crisp matte **Inset Sheet** (`margin: 8px 8px 8px 0` on desktop `>= 769px`, `border-radius: 13px`, `#101217` Dark / `#FFFFFF` Light, `border: 1px solid var(--line)`).
- **Geist 1px Structural Grid**: Prefer zero-gap collapsed `1px` structural grid dividers (`border-bottom`, `border-right`) inside the Inset Sheet rather than chopping every stat into detached floating cards.
- **Dual Web / App Preview (`body.app-frame`)**: Framing `.shell` at `calc(100% - 32px)` (`max-width: 1400px`, `border-radius: 18px`) with window traffic lights over `#050608` / `#E2E5EC` allows identical components to serve Web and macOS Desktop wrappers.

---

## 1. Calm Neutral Canvas & Specular Surface Discipline (No Heavy Gradients)

Avoid decorative rainbow/aurora radial gradients on page backgrounds or linear-gradient fills inside cards, table rows, badges, and CTA buttons. Keep `.lg-wallpaper` (or `body`) a simple, clean flat surface so typography, telemetry, and scrolled content remain razor-sharp:

```css
.lg-wallpaper {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-color: #0C0E14;
}

html.light .lg-wallpaper,
body.light .lg-wallpaper {
  background-color: #F4F5F8;
}
```
> **Surface Rules for Clean Web UI**:
> - Keep `.lg-wallpaper` free of `transition: background-color` driven by CSS custom properties (Safari/WebKit can stall custom-property interpolation on `.light` toggle); switch `#0C0E14` / `#F4F5F8` explicitly.
> - Do **not** apply `backdrop-filter` to the full-viewport `.shell` wrapper (`height: 100dvh`); keep `backdrop-filter: var(--glass-blur)` strictly on discrete surfaces (`.side`, `.card`, `.ins`, `.list`, `.lh`, `.search`, `.menu`, `.pal`) so sticky headers and menus blur scrolled content underneath without darkening Light Mode.
> - Use flat solid fills on CTA buttons (`.pb`: `#2563EB` Dark / `#0071E3` Light) and neutral glass on badges/avatars (`.av`, `.tag`) instead of gradients or glowing neon strips.

---

## 2. Responsive Layout Breakpoints (Desktop -> Tablet -> Mobile)

| Viewport | Sidebar Width | Behavior | Grid / Table Adaptation |
| :--- | :--- | :--- | :--- |
| `>= 1021px` | `246px` fixed (`0px` collapsed via `⌘\`) | Persistent glass rail | 2-column `.cards` (`repeat(2, minmax(0,1fr))`), 3–4 col KPI strip |
| `769px – 1020px` | `214px` | Compact persistent rail | 2-column KPIs, hide secondary status column in `.list` |
| `<= 768px` | `268px` fixed slide-over drawer | Closes by default; opens via top-left Menu button over blurred `.drawer-scrim` | 1-column `.cards`, compact header toolbar (`+` button + search trigger) |

CSS pattern for responsive mobile drawer:
```css
@media (max-width: 768px) {
  .shell { grid-template-columns: 1fr; }
  .side {
    position: fixed;
    left: 0; top: 0; bottom: 0;
    width: 268px;
    z-index: 140;
    transform: translateX(-106%);
    visibility: hidden;
    pointer-events: none;
    transition: transform var(--dur-med) var(--ease), visibility 0s linear var(--dur-med);
    background: var(--menu-bg);
    backdrop-filter: blur(40px) saturate(200%);
    -webkit-backdrop-filter: blur(40px) saturate(200%);
    box-shadow: var(--pop);
  }
  body.mobile-nav-open .side {
    transform: translateX(0);
    visibility: visible;
    pointer-events: auto;
    transition: transform var(--dur-med) var(--ease), visibility 0s;
  }
  body.sb-off .side { padding: 20px 12px 16px; opacity: 1; }
  .kpis, .cards, .grid2 { grid-template-columns: 1fr; }
  /* Prevent header overlap & squished controls on narrow viewports */
  .top-l, .top-l > div { min-width: 0; overflow: hidden; }
  .top-l h1 span:first-child { overflow: hidden; text-overflow: ellipsis; }
  .p-hero-ic, .top-l .ver-pill, .top-l .sub { display: none; }
  .chk, .av { flex-shrink: 0; }
}
```

---

## 3. Web Browser Feature Fallback (`@supports`)

For browsers or GPU drivers with `backdrop-filter` disabled, automatically promote surfaces to solid crisp fallback colors so legibility never drops:

```css
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  :root, body.light {
    --panel: var(--panel-solid);
    --side-bg: var(--panel-solid);
    --menu-bg: var(--panel-solid);
    --bg: var(--panel-solid);
  }
}
```

---

## 4. Mapping to React / Tailwind CSS

When implementing inside React + Tailwind:
- Keep `:root`, `body.light`, `body.glass-*`, and `body.reduce-transparency` CSS custom properties in `globals.css`.
- Consume tokens via Tailwind arbitrary utilities rather than fixed hex classes:
  - Card: `rounded-[16px] bg-[var(--panel)] border border-[var(--line)] shadow-[var(--card-shadow)] backdrop-blur-[20px] backdrop-saturate-[130%]`
  - Menu overlay: `rounded-[14px] bg-[var(--menu-bg)] border border-[var(--line2)] shadow-[var(--pop)] backdrop-blur-[40px] backdrop-saturate-[200%]`
  - Primary Pill Button: `rounded-full h-[30px] px-3.5 bg-[#2563EB] text-white border border-white/20` (Light: `#0071E3`, flat solid fill, no gradient)
  - Switch: keep `<input type="checkbox" role="switch" aria-checked={checked} className="absolute inset-0 opacity-0 cursor-pointer z-[2]" />` with `peer-focus-visible` cyan ring.
