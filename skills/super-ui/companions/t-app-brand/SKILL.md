---
name: t-app-brand
description: Official T-App Ecosystem UI Brand Inheritance (Option 01 — Cupertino Liquid Monolith) for super-ui. Enforces Smoked Obsidian / Pearl Glass surfaces, 1px specular rim, 5 pillar accents (max 1 per app), and T- wordmark typography across all current and future T-Apps.
---

# T-App Ecosystem UI Brand Standard (Option 01 — Cupertino Liquid Monolith)

Every new or existing `T-*` application built with `super-ui` (macOS 26 Tahoe, iOS 26, Electron, or Web) **must** inherit Option 01 automatically alongside its platform preset (`apple-liquid-glass`, `tahoe-inset-workspace`, `cupertino-native-ios`, etc.).

## 1. Pillar-to-Accent Law (Strictly 1 Accent Per T-App)

Pick the app's exact pillar from the 5 canonical T-App pillars — never mix two pillar accents in the same app:

| Pillar | Accent Name | HEX | Target T-Apps |
|---|---|---|---|
| **Finance & Markets** | Emerald Studio | `#10B981` | T-Trading, T-VNindex, T-Money, T-Tax |
| **AI & Automation** | Cupertino Blue | `#0A84FF` | T-Switch, T-Nexus, T-Agent, T-Data, T-Google Trial, T-Sheerid |
| **Network & System** | Signal Cyan | `#06B6D4` | T-VPN, T-Proxy, T-Tool, T-Go |
| **Business & Office** | Warm Amber | `#F59E0B` | T-CRM, T-Office, T-PDF, T-Mind, T-Task, T-Shopee |
| **Media & Learning** | Studio Coral | `#F43F5E` | T-Mix Studio, T-Sound, T-Event 3D, T-Studio, T-CapCut, T-Sub, T-English |

## 2. Neutral Surface & Specular Rim Tokens

- **Dark Surface (Default macOS Tahoe):** Smoked Obsidian `#141821` (`#151923 → #0E1118` chassis), inner lens `rgba(255,255,255,0.055)`, hairline border `rgba(255,255,255,0.11)`, top 1px specular rim `rgba(255,255,255,0.22)`, primary ink `#F4F6FA`.
- **Light Surface (Pearl Glass):** `#EEF1F6` (`#FFFFFF → #E8ECF3` chassis), inner lens `rgba(255,255,255,0.68)`, hairline border `rgba(15,23,42,0.09)`, primary ink `#111827`.
- **Reduce Transparency Fallback:** Solid `#141821` / `#1B202C` (dark) or `#FFFFFF` / `#F3F5F9` (light).

## 3. Wordmark & Typography Lockup

- **Window Title / Sidebar Brand:** Single pillar dot (`6–8px`) + Bold **`T-`** + Medium product name (`SF Pro Display`, `-0.02em` tracking).
- **Vietnamese Safe Leading:** Headings `line-height >= 1.35`, body `>= 1.50`.
- **Metrics / Status / Latencies:** `SF Mono` with `tabular-nums`.

## 4. Shared Token Files & Icon Companion

- **Web / Electron CSS Tokens:** `companions/t-app-brand/tokens.css` (set `data-t-pillar="finance|ai|system|business|media"` on `<html>`).
- **SwiftUI Tokens:** `companions/t-app-brand/TAppBrandTokens.swift` (`TAppPillar`, `TAppBrand`, `TAppWordmark`).
- **App Icon & Logo Pipeline (Companion in `super-visual`):** Run `super-visual`'s `scripts/generate-t-app-brand.mjs --new --id t-<slug> --name "T-<Name>" --pillar <pillar>` to generate matching Option 01 `.icns`, iOS `AppIcon`, `favicon.svg`, and Menu Bar template icons automatically.
