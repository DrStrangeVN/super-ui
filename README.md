# super-ui

Unified minimalist UI/UX skill hub, design-system vault, and feature-to-UI recommender for **iOS**, **macOS**, and **Web**. One `/super-ui` entry point curates the cleanest **Apple Liquid Glass**, **macOS Tahoe 26 Inset Workspace**, **Linear Precision**, **Swiss Editorial**, **Cupertino Native iOS**, and **Minimal Bento** systems — zero gaudy colors, zero neon/floral clutter — and automatically selects the right layout, tokens, and skills for your app's features.

## Architecture

```text
super-ui/
├── sources.json                          # 25 curated upstream/local engines + 15 tracked UI runtimes
├── sources.lock.json                     # Deterministic locked commits, versions & file counts
├── UPSTREAM-WATCH.md                     # Auto-generated upstream status table (engines + runtime SHAs)
├── skills/super-ui/
│   ├── SKILL.md                          # Thin router (< 8 KB): 8-lane routing + feature quick matrix
│   ├── overrides/
│   │   ├── preferences.md                # Trí's Anti-Màu-Mè constitution (never overwritten by sync)
│   │   └── local-skills/                 # Staging drop-zone for local-only UI skills
│   ├── companions/
│   │   ├── recommender/                  # Deterministic Feature-to-UI engine (16 product archetypes)
│   │   ├── presets/                      # 6 complete restrained design presets (CSS + Tailwind + SwiftUI)
│   │   ├── apple-liquid-glass/           # True translucent T-VPN / Loon grade glass kit
│   │   ├── tahoe-minimal-glass/          # Tahoe 26 chrome-only glass + matte inset sheet kit
│   │   └── cross-platform-parity/        # iOS 26 <-> macOS 26 <-> Web 1:1 token & navigation parity
│   └── engines/                          # Read-only vendored upstream snapshots (auto-synced)
├── scripts/
│   ├── recommend.mjs                     # Feature-to-UI CLI (super-ui-recommend)
│   ├── sync.mjs                          # Sparse-clone & sync engines, generate INDEX.md & UPSTREAM-WATCH.md
│   ├── install.sh                        # Symlink skill across agents + install CLI wrappers
│   ├── update.sh                         # Pull latest repo + optional upstream sync + doctor
│   └── doctor.sh                         # Verify symlinks, presets, recommender, engines & runtimes
└── .github/workflows/
    ├── validate.yml                      # Validates router, presets, recommender & lockfile on push/PR
    └── upstream-sync.yml                 # Daily scheduled upstream sync -> PR
```

## 6 Minimalist Presets (Zero Clutter, Zero Gaudy Color)

| Preset | Aesthetic | Best For | Glass Budget |
|---|---|---|---|
| `apple-liquid-glass` | True translucent charcoal/milk glass + wallpaper bleed | macOS utilities, VPN/network monitors, media players | Full (`0–100%` slider) |
| `tahoe-inset-workspace` | Frosted outer rail + solid `13px` matte Inset Sheet | SaaS workspaces, CRM/orders, admin portals | Chrome-only |
| `linear-precision-dark` | Deep `#08090B` tonal layers + `1px` borders + `⌘K` | DevTools, API consoles, infra dashboards | `⌘K` palette only |
| `swiss-editorial-light` | Warm `#FAF9F6` paper + `#FFFFFF` cards + `68ch` prose | AI chat, docs, notes, personal finance, booking | Sticky header only |
| `cupertino-native-ios` | Native iOS 26 `TabView` + grouped inset cards + Dynamic Type | iPhone/iPad consumer utilities, health, habits | Native iOS 26 bars |
| `minimal-bento-showcase` | Monochrome neutral grid + asymmetric Bento tiles | Product launches, SaaS marketing, minimal storefronts | Sticky pill nav only |

## 8-Lane Coverage (25 Engines · 35 Brand Specs · 15 Tracked Runtimes)

| Lane | Engines / Companions | Focus |
|---|---|---|
| **1** | `apple-liquid-glass`, `tahoe-minimal-glass`, `liquid-glass-apple`, `glisse`, `ecc-ui-pack` | True translucent Liquid Glass (SwiftUI & React/Web `glisse`), Tahoe 26 Chrome-Only Inset, `.glassEffect()` |
| **2** | `recommender`, `presets` | Feature-to-UI recommendation across 16 product archetypes & 6 clean presets |
| **3** | `hig-agent-skills`, `dimillian-swiftui`, `swiftui-expert`, `swiftui-pro-twostraws`, `swift-ios-ui`, `expo-ui`, `wshobson-ui` | iOS 26 & macOS SwiftUI Pro, HIG, navigation, MenuBarExtra, Expo native UI |
| **4** | `interface-design`, `coss-ui`, `vercel-ui`, `shadcn`, `wshobson-ui`, `anthropic-frontend`, `ui-ux-local` | Web/SaaS design engineering, Cal.com `coss-ui` (Base UI), shadcn, Vercel Web Guidelines |
| **5** | `emil-design`, `jakub-design`, `userinterface-wiki`, `oxfords`, `taste-skill`, `impeccable` | Emil Kowalski & Jakub Krehel craft, `userinterface-wiki`, `oxfords` slop checker, anti-slop polish |
| **6** | `design-md` | 35 curated minimalist brand `DESIGN.md` specs (Apple, Linear, Vercel, Warp, Anthropic, OpenAI, Perplexity, v0, Ollama, Arc, Retool, Cohere, ElevenLabs, Expo, etc.) |
| **7** | `dnd-uiux`, `ui-ux-pro-max` | Vietnamese typography/diacritics (`viet-font-kit`), forms, dashboards, BM25 search |
| **8** | `cross-platform-parity`, `ecc-ui-pack`, `wshobson-ui`, `dnd-uiux/audit-craft` | iOS <-> macOS <-> Web 1:1 parity, `loop-design-check`, WCAG & Light/Dark/Reduce-Transparency QA |

## Installation (macOS / Shared Agents)

```bash
git clone https://github.com/DrStrangeVN/super-ui.git
cd super-ui
./scripts/install.sh
```

`install.sh` symlinks `skills/super-ui` into `~/.agents/skills/super-ui`, `~/.gemini/config/skills/super-ui`, `~/.claude/skills/super-ui`, and `~/.codex/skills/super-ui` (if present), and installs CLI helpers in `~/.local/bin/`:
- `super-ui-recommend`
- `super-ui-doctor`
- `super-ui-update`
- `super-ui-sync`

*(Pass `--archive-dupes` to `install.sh` only if you want to archive older standalone UI skills.)*

## Feature-to-UI Usage & Maintenance

Invoke `/super-ui <goal>` in any coding agent, or run the recommender directly:

```bash
super-ui-recommend --query "app macos quan ly vpn liquid glass" --platform macos
super-ui-recommend --query "web saas dashboard quan ly don hang" --platform web
super-ui-recommend --query "app ios theo doi chi tieu ca nhan" --platform ios
super-ui-recommend --list
```

Maintenance commands:

```bash
super-ui-doctor                  # Check symlinks, presets, recommender, locked engines, and local runtimes
super-ui-update --sync           # Pull latest super-ui + re-sync upstream engines locally
super-ui-sync --engine design-md # Sync a single upstream engine
super-ui-sync --validate         # Offline integrity & schema check
```
