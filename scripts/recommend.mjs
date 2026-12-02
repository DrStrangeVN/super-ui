#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SKILL_ROOT = path.join(ROOT, "skills/super-ui");
const CATALOG_PATH = path.join(SKILL_ROOT, "companions/recommender/catalog.json");

function normalize(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s/-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseArgs(argv) {
  const opts = {
    query: "",
    platform: "auto",
    type: "",
    theme: "auto",
    glass: "auto",
    json: false,
    list: false,
    selfTest: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--query" || a === "-q") opts.query = argv[++i] || "";
    else if (a === "--platform" || a === "-p") opts.platform = (argv[++i] || "auto").toLowerCase();
    else if (a === "--type" || a === "-t") opts.type = argv[++i] || "";
    else if (a === "--theme") opts.theme = (argv[++i] || "auto").toLowerCase();
    else if (a === "--glass") opts.glass = (argv[++i] || "auto").toLowerCase();
    else if (a === "--json") opts.json = true;
    else if (a === "--list") opts.list = true;
    else if (a === "--self-test") opts.selfTest = true;
    else if (a === "--help" || a === "-h") opts.help = true;
    else if (!a.startsWith("-") && !opts.query) opts.query = a;
  }
  return opts;
}

function inferPlatform(queryNorm, explicitPlatform) {
  if (explicitPlatform && explicitPlatform !== "auto") return explicitPlatform;
  const hasIos = /\b(ios|iphone|ipad|swiftui|uikit|apple watch)\b/.test(queryNorm);
  const hasMac = /\b(macos|mac|menubar|menu bar|appkit|electron|desktop)\b/.test(queryNorm);
  const hasWeb = /\b(web|webapp|saas|next|nextjs|react|vue|tailwind|browser|landing)\b/.test(queryNorm);

  const count = [hasIos, hasMac, hasWeb].filter(Boolean).length;
  if (count >= 2) return "cross-platform";
  if (hasIos) return "ios";
  if (hasMac) return "macos";
  if (hasWeb) return "web";
  return "web";
}

function scoreArchetype(arch, queryNorm, platform) {
  let score = 0;
  const matchedKeywords = [];

  for (const kw of arch.keywords || []) {
    const kwNorm = normalize(kw);
    if (!kwNorm) continue;
    const escaped = kwNorm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const wholeWordRe = new RegExp(`(?:^|\\s)${escaped}(?:$|\\s)`);
    if (wholeWordRe.test(queryNorm)) {
      const weight = kwNorm.includes(" ") ? 6 : 4;
      score += weight;
      matchedKeywords.push(kw);
    } else if (kwNorm.length >= 4 && queryNorm.includes(kwNorm)) {
      score += 2;
      matchedKeywords.push(kw);
    }
  }

  if (platform !== "auto" && arch.platforms.includes(platform)) {
    score += 2;
  } else if (platform === "ios" && !arch.platforms.includes("ios")) {
    score -= 2;
  }

  return { score, matchedKeywords };
}

function recommend(catalog, opts) {
  const queryNorm = normalize(opts.query);
  const platform = inferPlatform(queryNorm, opts.platform);

  let chosen = null;
  let scoreInfo = { score: 0, matchedKeywords: [] };

  if (opts.type) {
    chosen = catalog.archetypes.find((a) => a.id === opts.type);
    if (!chosen) {
      throw new Error(`Unknown archetype "${opts.type}". Run with --list to see valid IDs.`);
    }
    scoreInfo = { score: 100, matchedKeywords: [opts.type] };
  } else {
    const ranked = catalog.archetypes
      .map((arch) => ({ arch, ...scoreArchetype(arch, queryNorm, platform) }))
      .sort((a, b) => b.score - a.score);

    chosen = ranked[0].arch;
    scoreInfo = { score: ranked[0].score, matchedKeywords: ranked[0].matchedKeywords };

    // Fallback sensible default by platform if zero keyword match
    if (scoreInfo.score <= 2 && !queryNorm) {
      const fallbackId =
        platform === "ios"
          ? "ios-consumer-utility"
          : platform === "macos"
          ? "macos-utility-menubar"
          : "saas-workspace-admin";
      chosen = catalog.archetypes.find((a) => a.id === fallbackId) || chosen;
    }
  }

  // Platform-aware preset override for pure iOS apps when secondary is cupertino-native-ios
  let primaryPresetId = chosen.primaryPreset;
  let secondaryPresetId = chosen.secondaryPreset;
  if (platform === "ios" && chosen.secondaryPreset === "cupertino-native-ios" && primaryPresetId !== "apple-liquid-glass") {
    primaryPresetId = "cupertino-native-ios";
    secondaryPresetId = chosen.primaryPreset;
  }

  const primaryPreset = catalog.presets[primaryPresetId];
  const secondaryPreset = secondaryPresetId ? catalog.presets[secondaryPresetId] : null;
  const resolvedTheme = opts.theme !== "auto" ? opts.theme : primaryPreset.themeDefault;
  const resolvedGlass = opts.glass !== "auto" ? opts.glass : primaryPreset.glassMode;

  const shellGuide =
    platform === "cross-platform"
      ? chosen.shell
      : { [platform]: chosen.shell[platform] || chosen.shell.web || Object.values(chosen.shell)[0] };

  const extraEngines = [];
  if (platform === "cross-platform") {
    extraEngines.push("companions/cross-platform-parity/SKILL.md");
  }
  if (/viet|tieng viet|ban hang|don hang|chi tieu|khach hang/.test(queryNorm)) {
    extraEngines.push("engines/dnd-uiux/vietnamese/viet-font-kit/SKILL.md");
  }
  if (/\bt-app\b|\bt-[a-z0-9]+\b|\boption 0?1\b|\bcupertino liquid monolith\b/.test(queryNorm)) {
    extraEngines.push("companions/t-app-brand/SKILL.md");
  }

  const readFirst = [
    ...new Set([
      "overrides/preferences.md",
      primaryPreset.file,
      ...(primaryPreset.companion ? [primaryPreset.companion] : []),
      ...extraEngines,
    ]),
  ];

  return {
    query: opts.query,
    platform,
    archetype: {
      id: chosen.id,
      title: chosen.title,
      confidenceScore: scoreInfo.score,
      matchedKeywords: scoreInfo.matchedKeywords,
    },
    primaryPreset: {
      id: primaryPresetId,
      ...primaryPreset,
    },
    secondaryPreset: secondaryPreset
      ? {
          id: secondaryPresetId,
          name: secondaryPreset.name,
          file: secondaryPreset.file,
        }
      : null,
    theme: resolvedTheme,
    glassMode: resolvedGlass,
    shellGuide,
    readFirst,
    brandRefs: chosen.brandRefs,
    engineRefs: chosen.engineRefs,
    antiSlop: chosen.antiSlop,
  };
}

function printHuman(res) {
  console.log("=== super-ui Recommendation ===");
  if (res.query) console.log(`Query:       ${res.query}`);
  console.log(`Platform:    ${res.platform}`);
  console.log(`Archetype:   ${res.archetype.title} (${res.archetype.id})`);
  if (res.archetype.matchedKeywords.length > 0) {
    console.log(`Matched:     ${res.archetype.matchedKeywords.join(", ")}`);
  }
  console.log(`Primary UI:  ${res.primaryPreset.name} -> ${res.primaryPreset.file}`);
  if (res.secondaryPreset) {
    console.log(`Hybrid Alt:  ${res.secondaryPreset.name} -> ${res.secondaryPreset.file}`);
  }
  console.log(`Theme/Glass: ${res.theme} | ${res.glassMode}`);
  console.log("");
  console.log("Palette:");
  for (const [k, v] of Object.entries(res.primaryPreset.palette)) {
    console.log(`  - ${k}: ${v}`);
  }
  console.log("");
  console.log("Platform Shell:");
  for (const [plat, desc] of Object.entries(res.shellGuide)) {
    console.log(`  - ${plat}: ${desc}`);
  }
  console.log("");
  console.log("Read Only These Files (Progressive Disclosure):");
  for (const f of [...new Set(res.readFirst)]) console.log(`  - ${f}`);
  for (const f of res.brandRefs) console.log(`  - ${f}`);
  for (const f of res.engineRefs) console.log(`  - ${f}`);
  console.log("");
  console.log("Anti-Slop Guardrails:");
  for (const rule of res.antiSlop) console.log(`  * ${rule}`);
}

function runSelfTest(catalog) {
  const errors = [];
  for (const [id, p] of Object.entries(catalog.presets)) {
    const fp = path.join(SKILL_ROOT, p.file);
    if (!fs.existsSync(fp)) errors.push(`Missing preset file for "${id}": ${p.file}`);
    if (p.companion && !fs.existsSync(path.join(SKILL_ROOT, p.companion))) {
      errors.push(`Missing companion for "${id}": ${p.companion}`);
    }
  }
  for (const a of catalog.archetypes) {
    for (const ref of [...(a.brandRefs || []), ...(a.engineRefs || [])]) {
      if (!fs.existsSync(path.join(SKILL_ROOT, ref))) {
        errors.push(`Archetype "${a.id}" references missing file: ${ref}`);
      }
    }
  }

  const probes = [
    { query: "app macos quan ly vpn liquid glass", platform: "macos", expect: "vpn-network-control" },
    { query: "app ios theo doi chi tieu ca nhan", platform: "ios", expect: "finance-banking-expense" },
    { query: "web saas dashboard quan ly don hang", platform: "web", expect: "crm-ops-dashboard" },
    { query: "app chat ai web va ios", platform: "cross-platform", expect: "ai-chat-copilot" },
    { query: "developer console api logs", platform: "web", expect: "dev-tool-console" },
    { query: "T-Trading finance portfolio macos", platform: "macos", expect: "finance-banking-expense", expectReadFirst: "companions/t-app-brand/SKILL.md" },
    { query: "Option 01 finance dashboard", platform: "macos", expect: "finance-banking-expense", expectReadFirst: "companions/t-app-brand/SKILL.md" },
  ];

  for (const p of probes) {
    const out = recommend(catalog, p);
    if (out.archetype.id !== p.expect) {
      errors.push(`Probe "${p.query}" expected "${p.expect}", got "${out.archetype.id}"`);
    }
    if (p.expectReadFirst && !out.readFirst.includes(p.expectReadFirst)) {
      errors.push(`Probe "${p.query}" missing readFirst "${p.expectReadFirst}"`);
    }
    if (new Set(out.readFirst).size !== out.readFirst.length) {
      errors.push(`Probe "${p.query}" returned duplicate readFirst entries: ${out.readFirst.join(", ")}`);
    }
  }

  if (errors.length > 0) {
    console.error("Recommender self-test failed:");
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`Recommender self-test passed: ${Object.keys(catalog.presets).length} presets, ${catalog.archetypes.length} archetypes, and ${probes.length} probe queries verified.`);
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(
      "Usage: super-ui-recommend [--query \"...\"] [--platform ios|macos|web|cross-platform] [--type <id>] [--theme dark|light|adaptive] [--glass auto|clear|balanced|solid|none] [--json] [--list] [--self-test]"
    );
    return;
  }

  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, "utf8"));

  if (opts.selfTest) {
    runSelfTest(catalog);
    return;
  }

  if (opts.list) {
    console.log(`=== Presets (${Object.keys(catalog.presets).length}) ===`);
    for (const [id, p] of Object.entries(catalog.presets)) {
      console.log(`  - ${id.padEnd(24)} ${p.name} (${p.glassMode})`);
    }
    console.log(`\n=== Archetypes (${catalog.archetypes.length}) ===`);
    for (const a of catalog.archetypes) {
      console.log(`  - ${a.id.padEnd(26)} -> ${a.primaryPreset} [${a.platforms.join(", ")}]`);
    }
    return;
  }

  const res = recommend(catalog, opts);
  if (opts.json) {
    console.log(JSON.stringify(res, null, 2));
  } else {
    printHuman(res);
  }
}

main();
