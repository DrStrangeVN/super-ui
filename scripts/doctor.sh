#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

if command -v python3 >/dev/null 2>&1; then
  REAL_HOME="$(python3 -c 'import pwd,os; print(pwd.getpwuid(os.getuid()).pw_dir)')"
else
  REAL_HOME="$HOME"
fi

ERRORS=0

check_link() {
  local label="$1"
  local p="$2"
  if [ -L "$p" ] && [ -f "$p/SKILL.md" ]; then
    echo "[OK]      $label: $p -> $(readlink "$p")"
  else
    echo "[MISSING] $label: $p"
    ERRORS=$((ERRORS + 1))
  fi
}

echo "=== super-ui Skill Links ==="
check_link "Universal (.agents)" "$REAL_HOME/.agents/skills/super-ui"
check_link "Antigravity/Gemini" "$REAL_HOME/.gemini/config/skills/super-ui"
check_link "Claude Code" "$REAL_HOME/.claude/skills/super-ui"
if [ -d "$REAL_HOME/.codex" ]; then
  check_link "Codex" "$REAL_HOME/.codex/skills/super-ui"
fi
if [ "$HOME" != "$REAL_HOME" ] && [ -d "$HOME/.gemini/config/skills" ]; then
  check_link "Active profile" "$HOME/.gemini/config/skills/super-ui"
fi

echo ""
echo "=== Companions & Minimalist Presets ==="
for rel in \
  "recommender/SKILL.md" \
  "recommender/catalog.json" \
  "presets/INDEX.md" \
  "presets/apple-liquid-glass.md" \
  "presets/tahoe-inset-workspace.md" \
  "presets/linear-precision-dark.md" \
  "presets/swiss-editorial-light.md" \
  "presets/cupertino-native-ios.md" \
  "presets/minimal-bento-showcase.md" \
  "apple-liquid-glass/SKILL.md" \
  "tahoe-minimal-glass/SKILL.md" \
  "cross-platform-parity/SKILL.md" \
  "t-app-brand/SKILL.md" \
  "t-app-brand/tokens.css" \
  "t-app-brand/TAppBrandTokens.swift"; do
  if [ -f "$REPO_DIR/skills/super-ui/companions/$rel" ]; then
    echo "[OK]      companions/$rel"
  else
    echo "[MISSING] companions/$rel"
    ERRORS=$((ERRORS + 1))
  fi
done

echo ""
echo "=== Vendored Engines (sources.lock.json) ==="
if [ -f "$REPO_DIR/sources.lock.json" ]; then
  node -e '
    const fs = require("fs");
    const path = require("path");
    const root = process.argv[1];
    const lock = JSON.parse(fs.readFileSync(path.join(root, "sources.lock.json"), "utf8"));
    for (const [name, info] of Object.entries(lock.engines || {})) {
      const entry = path.join(root, "skills/super-ui/engines", name, info.entrySkill);
      const ok = fs.existsSync(entry);
      const rev = info.sha ? info.sha.slice(0, 10) : (info.version || "?");
      console.log(`${ok ? "[OK]     " : "[MISSING]"} ${name.padEnd(22)} rev=${rev} files=${info.fileCount}`);
      if (!ok) process.exitCode = 1;
    }
  ' "$REPO_DIR" || ERRORS=$((ERRORS + 1))
else
  echo "[MISSING] sources.lock.json"
  ERRORS=$((ERRORS + 1))
fi

echo ""
echo "=== Recommender Self-Test ==="
if node "$REPO_DIR/scripts/recommend.mjs" --self-test; then
  :
else
  ERRORS=$((ERRORS + 1))
fi

echo ""
echo "=== Local UI/Dev Runtimes ==="
check_cmd() {
  local level="$1"
  local cmd="$2"
  local note="$3"
  if command -v "$cmd" >/dev/null 2>&1; then
    echo "[OK]      $cmd ($(command -v "$cmd"))"
  else
    echo "[$level] $cmd missing ($note)"
  fi
}

check_cmd "WARN   " node "sync, recommender & web tooling"
check_cmd "INFO   " python3 "ui-ux-pro-max search & helpers"
check_cmd "INFO   " swift "iOS/macOS SwiftUI builds"
check_cmd "INFO   " xcodebuild "Xcode project builds"
check_cmd "INFO   " bun "fast JS/TS scripts"
check_cmd "INFO   " npx "shadcn / web CLI"

if [ "$ERRORS" -gt 0 ]; then
  echo ""
  echo "Doctor finished with $ERRORS error(s)."
  exit 1
fi
echo ""
echo "Doctor finished cleanly."
