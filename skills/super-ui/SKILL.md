---
name: super-ui
description: Unified minimalist UI/UX design router and feature-to-UI recommender for iOS, macOS, and Web. Enforces Apple Liquid Glass, Tahoe 26 Inset Workspace, Linear Precision, Swiss Editorial, Cupertino Native iOS, and Minimal Bento aesthetics — zero gaudy colors, zero neon slop.
---

# super-ui

One entry point for designing, building, and polishing **clean, restrained, functional UI/UX** across **iOS**, **macOS**, and **Web**. Never load all engines at once, never edit files inside `engines/` (auto-synced from upstream), and always enforce `overrides/preferences.md`.

`<super-ui-dir>` is the directory containing this `SKILL.md`. Resolve all relative paths from `<super-ui-dir>`.

## Rule 0 — Progressive Disclosure & Feature-First Selection

1. Read `overrides/preferences.md` first (Trí's Anti-Màu-Mè constitution).
2. Run the deterministic recommender for the user's app/web features (or match the table below):
   ```bash
   super-ui-recommend --query "<app/web features>" --platform <ios|macos|web|cross-platform>
   ```
3. Read **only** the selected preset in `companions/presets/<preset>.md`, plus the 1–3 exact `SKILL.md` / `DESIGN.md` files listed by the recommender or lane table.

## Feature-to-UI Quick Matrix

| Feature / App Type | Primary Preset | Glass Level | Brand References | Primary Lane |
|---|---|---|---|---|
| **VPN / Network / macOS Utility / Menu Bar** | `apple-liquid-glass` | Full (`0–100%` slider) | `apple`, `raycast` | Lane 1 + Lane 3 |
| **SaaS / CRM / Orders / Admin Workspace** | `tahoe-inset-workspace` | Chrome-only (`13px` matte sheet) | `linear.app`, `stripe`, `shopify` | Lane 2 + Lane 4 |
| **DevTools / API Console / Infra / Logs** | `linear-precision-dark` | `⌘K` palette only | `vercel`, `warp`, `opencode.ai`, `supabase` | Lane 4 + Lane 5 |
| **AI Chat / Copilot / Docs / Notes / Booking** | `swiss-editorial-light` | Sticky header only | `claude`, `notion`, `mintlify`, `cal`, `intercom` | Lane 4 + Lane 7 |
| **Finance / Banking / Expense Tracker** | `swiss-editorial-light` / `cupertino-native-ios` | Minimal / Native iOS 26 | `mercury`, `wise`, `revolut` | Lane 3 + Lane 7 |
| **iOS Native Utility / Health / Habit** | `cupertino-native-ios` | Native iOS 26 `TabView` / bar | `apple`, `oura` | Lane 3 |
| **Product Launch / Landing / Minimal Shop** | `minimal-bento-showcase` | Sticky pill nav only | `apple`, `framer`, `dji`, `vercel` | Lane 5 + Lane 6 |
| **Cross-Platform (iOS + macOS + Web)** | Match feature + `cross-platform-parity` | Platform-native per surface | `apple`, `linear.app` | Lane 8 + Lane 3/4 |

## 8-Lane Auto-Routing Table

| Lane | Scope & Intent | Entry File to Read | Notes |
|---|---|---|---|
| **1: Apple Liquid Glass & Tahoe Chrome** | True translucent T-VPN/Loon glass (`0–100%`), Tahoe 26 chrome-only glass, iOS/macOS 26 `.glassEffect()`, Web/React `glisse`, T-App Option 01 brand | `companions/apple-liquid-glass/SKILL.md` · `companions/tahoe-minimal-glass/SKILL.md` · `companions/t-app-brand/SKILL.md` · `engines/liquid-glass-apple/SKILL.md` · `engines/glisse/SKILL.md` · `engines/ecc-ui-pack/liquid-glass-design/SKILL.md` | Includes `swiftui-kit.swift`, `TAppBrandTokens.swift`, `tokens.css` & React `glisse` |
| **2: Recommender & Minimalist Presets** | Feature-to-UI matching across 16 archetypes & 6 clean design presets | `companions/recommender/SKILL.md` · `companions/presets/INDEX.md` | Run `super-ui-recommend` first |
| **3: iOS 26, macOS & Expo Native** | Apple HIG, SwiftUI Pro, `NavigationStack`, `MenuBarExtra`, Expo native UI | `engines/hig-agent-skills/SKILL.md` · `engines/dimillian-swiftui/INDEX.md` · `engines/swiftui-expert/SKILL.md` · `engines/swiftui-pro-twostraws/SKILL.md` · `engines/swift-ios-ui/INDEX.md` · `engines/expo-ui/INDEX.md` · `engines/wshobson-ui/mobile-ios-design/SKILL.md` | Load only the specific sub-skill needed |
| **4: Web App, SaaS & Component Craft** | Design engineering, Cal.com `coss-ui` (Base UI), shadcn, Vercel Web Guidelines, Anthropic frontend | `engines/interface-design/SKILL.md` · `engines/coss-ui/INDEX.md` · `engines/vercel-ui/INDEX.md` · `engines/shadcn/INDEX.md` · `engines/wshobson-ui/INDEX.md` · `engines/anthropic-frontend/INDEX.md` · `engines/ui-ux-local/SKILL.md` | Pair with `tahoe-inset-workspace` or `linear-precision-dark` |
| **5: Taste, Motion & Anti-Slop Polish** | Emil Kowalski & Jakub Krehel craft, `userinterface-wiki`, `oxfords` slop floor, `impeccable` | `engines/emil-design/INDEX.md` · `engines/jakub-design/INDEX.md` · `engines/userinterface-wiki/SKILL.md` · `engines/oxfords/SKILL.md` · `engines/taste-skill/SKILL.md` · `engines/impeccable/SKILL.md` | Ban generic AI gradients & over-animation |
| **6: Curated Brand `DESIGN.md` Vault** | 35 verified minimalist brand specs (Apple, Linear, Vercel, Warp, Anthropic, OpenAI, Perplexity, v0, Ollama, Arc, Retool, Cohere, ElevenLabs, Expo, Stripe, etc.) | `engines/design-md/INDEX.md` | Flashy/neon brands excluded |
| **7: UX Patterns, Vietnamese & Pro-Max Search** | Vietnamese font/diacritic safety, forms, dashboards, onboarding, chatbot UX, `ui-ux-pro-max` BM25 search | `engines/dnd-uiux/INDEX.md` · `engines/ui-ux-pro-max/INDEX.md` | Use `vietnamese/*` for VN apps |
| **8: Cross-Platform Parity & QA Audit** | iOS ↔ macOS ↔ Web parity, `loop-design-check`, WCAG audit, design QA | `companions/cross-platform-parity/SKILL.md` · `engines/ecc-ui-pack/loop-design-check/SKILL.md` · `engines/wshobson-ui/wcag-audit-patterns/SKILL.md` · `engines/dnd-uiux/audit-craft/design-qa-checklist/SKILL.md` | Verify Light/Dark + Reduce Transparency |

## Hybrid Chaining Patterns

- **New App / Web from Feature Brief:** `super-ui-recommend` (Lane 2) → load 1 Preset + 1 Brand `DESIGN.md` (Lane 6) → build with Lane 3 (Apple) or Lane 4 (Web) → polish micro-motion with `emil-design` / `jakub-design` / `userinterface-wiki` (Lane 5) → run `loop-design-check` + `wcag-audit-patterns` (Lane 8).
- **Existing App Minimalist Makeover (Bỏ màu mè):** Read `overrides/preferences.md` + `engines/oxfords/SKILL.md` + `engines/impeccable/SKILL.md` → strip gradients/glows/clutter → re-skin onto `tahoe-inset-workspace` or `apple-liquid-glass`.
- **Unified iOS + macOS + Web Suite:** `companions/cross-platform-parity/SKILL.md` (Lane 8) + shared semantic CSS/Swift tokens from `companions/tahoe-minimal-glass/` or `companions/apple-liquid-glass/`.

## Maintenance & CLI

- Recommend UI for features: `super-ui-recommend --query "..." --platform <ios|macos|web|cross-platform>`
- Health check: `super-ui-doctor`
- Pull repo & re-sync upstreams: `super-ui-update --sync`
- Sync one engine: `super-ui-sync --engine <name>`
- Validate integrity: `super-ui-sync --validate`
