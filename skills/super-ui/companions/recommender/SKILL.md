---
name: ui-recommender
description: Deterministic feature-to-UI recommendation companion for super-ui. Selects the cleanest minimalist preset, glass budget, navigation shell, brand DESIGN.md references, and progressive-disclosure engine SKILL.md files for iOS, macOS, and Web apps.
---

# Feature-to-UI Recommender

Always run the recommender CLI **before** picking styles or writing UI code when the user describes app/web features:

```bash
super-ui-recommend --query "<feature description>" --platform <ios|macos|web|cross-platform>
```

Useful flags:
- `--theme dark|light|adaptive`
- `--glass auto|clear|balanced|solid|none`
- `--type <archetype-id>` (skip keyword scoring when archetype is explicit)
- `--json` (structured output for agent chaining)
- `--list` (view all 16 product archetypes and 6 presets)

## How to Use the Output

1. Read the recommended **Primary Preset** file (`companions/presets/<preset>.md`) for exact CSS/Tailwind/SwiftUI tokens and shell geometry.
2. Read the 1–2 recommended **Brand `DESIGN.md` References** under `engines/design-md/` for aesthetic calibration.
3. Read **only** the 2–3 recommended **Engine Skills** under `engines/` (do not load unrelated lanes).
4. Enforce every listed **Anti-Slop Rule** plus `overrides/preferences.md`.
