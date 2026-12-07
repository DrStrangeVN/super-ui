#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SOURCES_PATH = path.join(ROOT, "sources.json");

const MAX_FILE_BYTES = 2 * 1024 * 1024;
const MEDIA_EXTS = new Set([
  ".mp4",
  ".mov",
  ".mkv",
  ".avi",
  ".webm",
  ".m4v",
  ".mp3",
  ".wav",
  ".m4a",
  ".ogg",
  ".flac",
  ".aac",
  ".gif",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".bmp",
  ".tif",
  ".tiff",
  ".ico",
  ".zip",
  ".gz",
  ".psd",
  ".aep",
  ".pdf",
]);

const DESIGN_MD_FAMILIES = {
  apple: {
    family: "Apple & Native OS",
    bestFor: "iOS/macOS native apps, Cupertino product showcases, hardware-grade clarity",
  },
  raycast: {
    family: "Apple & Native OS",
    bestFor: "macOS utilities, command palettes (⌘K), launcher & productivity tools",
  },
  oura: {
    family: "Apple & Native OS",
    bestFor: "Health, sleep, habit, and calm personal consumer mobile apps",
  },
  "linear.app": {
    family: "Precision Dark / Dev & Productivity",
    bestFor: "SaaS workspaces, issue trackers, keyboard-first dark precision UI",
  },
  vercel: {
    family: "Precision Dark / Dev & Productivity",
    bestFor: "Developer consoles, deployment platforms, monochrome Geist structural grids",
  },
  cursor: {
    family: "Precision Dark / Dev & Productivity",
    bestFor: "AI IDE, code copilots, minimal dark toolbars and inspector panels",
  },
  supabase: {
    family: "Precision Dark / Dev & Productivity",
    bestFor: "Backend/database consoles, table inspectors, SQL & auth dashboards",
  },
  resend: {
    family: "Precision Dark / Dev & Productivity",
    bestFor: "API dashboards, developer logs, transactional tools & minimalist docs",
  },
  mintlify: {
    family: "Calm Light / Editorial & Finance",
    bestFor: "Technical documentation, knowledge bases, clean 3-column docs portals",
  },
  notion: {
    family: "Calm Light / Editorial & Finance",
    bestFor: "Notes, documents, block editors, calm knowledge workspaces",
  },
  claude: {
    family: "Calm Light / Editorial & Finance",
    bestFor: "AI chat & writing interfaces, warm editorial surfaces, high readability",
  },
  cal: {
    family: "Calm Light / Editorial & Finance",
    bestFor: "Booking, calendar, scheduling flows, clean monochrome card forms",
  },
  mercury: {
    family: "Calm Light / Editorial & Finance",
    bestFor: "Fintech, business banking, treasury tables, restrained trust UI",
  },
  stripe: {
    family: "Calm Light / Editorial & Finance",
    bestFor: "Billing, checkout, fintech dashboards, crisp structured metrics",
  },
  superhuman: {
    family: "Precision Dark / Dev & Productivity",
    bestFor: "Inbox, triage workflows, ultra-fast keyboard-driven list/detail views",
  },
  figma: {
    family: "Consumer & Commerce Clarity",
    bestFor: "Canvas tools, multi-pane editors, crisp inspector/toolbar hierarchy",
  },
  wise: {
    family: "Calm Light / Editorial & Finance",
    bestFor: "Personal finance, currency/transfer clarity, accessible mobile/web flows",
  },
  revolut: {
    family: "Consumer & Commerce Clarity",
    bestFor: "Mobile banking, clean bento summary tiles, iOS card sheets",
  },
  airbnb: {
    family: "Consumer & Commerce Clarity",
    bestFor: "Booking marketplaces, clean photo-first cards, filter chips & sheets",
  },
  shopify: {
    family: "Consumer & Commerce Clarity",
    bestFor: "Merchant admin, order/inventory management, clean commerce storefronts",
  },
  dji: {
    family: "Apple & Native OS",
    bestFor: "Hardware-grade dark/light product showcases, precision telemetry & media apps",
  },
  warp: {
    family: "Precision Dark / Dev & Productivity",
    bestFor: "Modern developer terminals, command palettes, crisp dark operational tools",
  },
  "opencode.ai": {
    family: "Precision Dark / Dev & Productivity",
    bestFor: "Minimal monochrome AI coding interfaces, agent logs & clean CLI-inspired web UI",
  },
  framer: {
    family: "Consumer & Commerce Clarity",
    bestFor: "Minimal editorial showcases, crisp typography grids & smooth layout transitions",
  },
  intercom: {
    family: "Calm Light / Editorial & Finance",
    bestFor: "Customer inbox, AI support copilots, calm conversational SaaS workspaces",
  },
  anthropic: {
    family: "Calm Light / Editorial & Finance",
    bestFor: "AI research editorial sites, warm ivory paper surfaces, sans+serif pairing & oat pills",
  },
  openai: {
    family: "Calm Light / Editorial & Finance",
    bestFor: "Near-monochrome AI research & product publications, crisp paper-white clarity",
  },
  ollama: {
    family: "Precision Dark / Dev & Productivity",
    bestFor: "Local AI & developer docs-as-UI, pure monochrome palette, zero-gradient clarity",
  },
  perplexity: {
    family: "Calm Light / Editorial & Finance",
    bestFor: "Answer engines, research copilots, quiet left-rail navigation & hairline tonal fills",
  },
  v0: {
    family: "Calm Light / Editorial & Finance",
    bestFor: "Prompt-first AI builders, Geist tight-tracked headings & hairline white surfaces",
  },
  retool: {
    family: "Precision Dark / Dev & Productivity",
    bestFor: "Internal tools, admin builders, warm charcoal-and-bone (#151515/#e9ebdf) precision UI",
  },
  cohere: {
    family: "Calm Light / Editorial & Finance",
    bestFor: "Enterprise AI interfaces, stark white editorial space & restrained mineral bands",
  },
  arc: {
    family: "Apple & Native OS",
    bestFor: "Apple-inspired spatial chrome, frosted pill switchers & calm editorial product pages",
  },
  elevenlabs: {
    family: "Consumer & Commerce Clarity",
    bestFor: "Voice/audio AI studios, warm magazine-like off-white layout, zero neon accents",
  },
  expo: {
    family: "Precision Dark / Dev & Productivity",
    bestFor: "Cross-platform mobile/React Native SDK portals, crisp white+black CTAs & JetBrains Mono",
  },
};

function run(cmd, args, cwd = ROOT) {
  return execFileSync(cmd, args, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

function getRealHome() {
  if (process.env.REAL_HOME) return process.env.REAL_HOME;
  try {
    return os.userInfo().homedir;
  } catch {
    return os.homedir();
  }
}

function resolveLocalPath(rawPath) {
  if (!rawPath.startsWith("~/") && rawPath !== "~") return rawPath;
  const rel = rawPath === "~" ? "" : rawPath.slice(2);
  const candidates = [
    path.join(getRealHome(), rel),
    path.join(process.env.HOME || getRealHome(), rel),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return candidates[0];
}

function shouldSkipName(name) {
  return (
    name === ".git" ||
    name === "node_modules" ||
    name === "__pycache__" ||
    name === ".DS_Store" ||
    name.endsWith(".pyc")
  );
}

function isFilteredMedia(filePath, sizeBytes, allowMedia) {
  if (allowMedia) return false;
  if (sizeBytes > MAX_FILE_BYTES) return true;
  const lower = filePath.toLowerCase();
  if (lower.endsWith(".tar.gz")) return true;
  return MEDIA_EXTS.has(path.extname(lower));
}

function isExcludedRel(relPosix, excludeDirs) {
  if (!Array.isArray(excludeDirs) || excludeDirs.length === 0) return false;
  return excludeDirs.some((ex) => {
    const clean = ex.replace(/^\/+|\/+$/g, "");
    return relPosix === clean || relPosix.startsWith(`${clean}/`);
  });
}

function copyFiltered(src, dest, opts = {}, relPrefix = "") {
  const stat = fs.lstatSync(src);
  if (stat.isSymbolicLink()) return;
  if (stat.isDirectory()) {
    const relPosix = relPrefix.replace(/\\/g, "/");
    if (relPosix && isExcludedRel(relPosix, opts.excludeDirs)) return;
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (shouldSkipName(entry)) continue;
      const nextRel = relPrefix ? `${relPrefix}/${entry}` : entry;
      copyFiltered(path.join(src, entry), path.join(dest, entry), opts, nextRel);
    }
  } else if (stat.isFile()) {
    if (isFilteredMedia(src, stat.size, Boolean(opts.allowMedia))) return;
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
    const mode = stat.mode & 0o777;
    if (mode & 0o111) fs.chmodSync(dest, mode);
  }
}

function dirDigest(dir) {
  if (!fs.existsSync(dir)) return "";
  const hash = crypto.createHash("sha256");
  const walk = (cur, rel = "") => {
    for (const entry of fs.readdirSync(cur, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      if (shouldSkipName(entry.name)) continue;
      const full = path.join(cur, entry.name);
      const nextRel = rel ? `${rel}/${entry.name}` : entry.name;
      if (entry.isDirectory()) walk(full, nextRel);
      else if (entry.isFile()) {
        hash.update(nextRel).update("\0").update(fs.readFileSync(full)).update("\0");
      }
    }
  };
  walk(dir);
  return hash.digest("hex");
}

function countFiles(dir) {
  if (!fs.existsSync(dir)) return 0;
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (shouldSkipName(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) count += countFiles(full);
    else if (entry.isFile()) count += 1;
  }
  return count;
}

function parseFrontmatter(mdText) {
  const match = mdText.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const data = {};
  const lines = match[1].split(/\r?\n/);
  let activeKey = null;
  let blockLines = [];

  const flushBlock = () => {
    if (activeKey) {
      data[activeKey] = blockLines.join(" ").trim();
      activeKey = null;
      blockLines = [];
    }
  };

  for (const line of lines) {
    if (activeKey && (/^\s+/.test(line) || line.trim() === "")) {
      if (line.trim() !== "") blockLines.push(line.trim());
      continue;
    }
    flushBlock();
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1];
    const val = kv[2].trim();
    if (/^[>|][+-]?$/.test(val)) {
      activeKey = key;
      blockLines = [];
    } else {
      data[key] = val.replace(/^['"]|['"]$/g, "").trim();
    }
  }
  flushBlock();
  return data;
}

function findSkillFiles(dir, relBase = "") {
  const found = [];
  if (!fs.existsSync(dir)) return found;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (shouldSkipName(entry.name)) continue;
    const full = path.join(dir, entry.name);
    const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      found.push(...findSkillFiles(full, rel));
    } else if (entry.isFile() && entry.name.toLowerCase() === "skill.md") {
      found.push({ full, rel: rel.replace(/\\/g, "/") });
    }
  }
  return found.sort((a, b) => a.rel.localeCompare(b.rel));
}

function generateSkillIndex(name, spec, destDir) {
  const skills = findSkillFiles(destDir);
  const groups = new Map();

  for (const item of skills) {
    const dirRel = path.posix.dirname(item.rel);
    const topGroup = dirRel === "." ? "root" : dirRel.split("/")[0];
    if (!groups.has(topGroup)) groups.set(topGroup, []);
    const text = fs.readFileSync(item.full, "utf8");
    const fm = parseFrontmatter(text);
    const skillName = fm.name || (dirRel === "." ? name : path.posix.basename(dirRel));
    const desc = (fm.description || "Read entry SKILL.md for instructions.")
      .replace(/\|/g, "\\|")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 220);
    groups.get(topGroup).push({
      skillName,
      rel: item.rel,
      desc,
    });
  }

  const lines = [
    `# ${name} — Skill Index`,
    "",
    `Upstream: ${spec.repo}`,
    "",
    "Read **only** the specific `SKILL.md` needed for the current task.",
    "",
  ];

  const sortedGroups = [...groups.keys()].sort((a, b) => a.localeCompare(b));
  for (const grp of sortedGroups) {
    if (sortedGroups.length > 1) {
      lines.push(`## ${grp}`, "");
    }
    lines.push("| Skill | Entry | Purpose |", "|---|---|---|");
    for (const row of groups.get(grp)) {
      lines.push(`| \`${row.skillName}\` | [${row.rel}](${row.rel}) | ${row.desc} |`);
    }
    lines.push("");
  }

  fs.writeFileSync(path.join(destDir, "INDEX.md"), lines.join("\n"), "utf8");
}

function extractDesignMdSummary(filePath) {
  const text = fs.readFileSync(filePath, "utf8");
  const lines = text.split(/\r?\n/);
  let title = "";
  let summary = "";
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("---")) continue;
    if (!title && line.startsWith("#")) {
      title = line.replace(/^#+\s*/, "").trim();
      continue;
    }
    if (title && !summary && !line.startsWith("#") && !line.startsWith("|") && !line.startsWith("```")) {
      summary = line.replace(/^>\s*/, "").replace(/\|/g, "\\|").slice(0, 160);
      break;
    }
  }
  return { title, summary };
}

function generateDesignMdIndex(name, spec, destDir) {
  const entries = fs
    .readdirSync(destDir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b));

  const familyOrder = [
    "Apple & Native OS",
    "Precision Dark / Dev & Productivity",
    "Calm Light / Editorial & Finance",
    "Consumer & Commerce Clarity",
  ];
  const byFamily = new Map(familyOrder.map((f) => [f, []]));

  for (const brand of entries) {
    const designFile = path.join(destDir, brand, "DESIGN.md");
    if (!fs.existsSync(designFile)) continue;
    const meta = DESIGN_MD_FAMILIES[brand] || {
      family: "Calm Light / Editorial & Finance",
      bestFor: "Clean product interface reference",
    };
    const { summary } = extractDesignMdSummary(designFile);
    if (!byFamily.has(meta.family)) byFamily.set(meta.family, []);
    byFamily.get(meta.family).push({
      brand,
      rel: `${brand}/DESIGN.md`,
      bestFor: meta.bestFor,
      summary: summary || "Brand design tokens and component guidelines.",
    });
  }

  const lines = [
    `# ${name} — Curated Minimalist Brand DESIGN.md Index`,
    "",
    `Upstream: ${spec.repo}`,
    "",
    `Only restrained, clean, non-gaudy brand systems are vendored here (${entries.length} curated brands across 4 aesthetic families). Load **1–2** matching \`DESIGN.md\` files recommended by \`super-ui-recommend\`.`,
    "",
  ];

  for (const family of familyOrder) {
    const rows = byFamily.get(family) || [];
    if (rows.length === 0) continue;
    lines.push(`## ${family}`, "", "| Brand | Spec | Best Used For |", "|---|---|---|");
    for (const row of rows) {
      lines.push(`| \`${row.brand}\` | [${row.rel}](${row.rel}) | ${row.bestFor} |`);
    }
    lines.push("");
  }

  fs.writeFileSync(path.join(destDir, "INDEX.md"), lines.join("\n"), "utf8");
}

function cloneGitEngine(name, spec, srcTmp) {
  const branch = spec.branch || "main";
  const hasSparse = Array.isArray(spec.sparsePaths) && spec.sparsePaths.length > 0;

  if (hasSparse) {
    run("git", [
      "clone",
      "--depth",
      "1",
      "--filter=blob:none",
      "--no-checkout",
      "--branch",
      branch,
      spec.repo,
      srcTmp,
    ]);
    run("git", ["sparse-checkout", "init", "--cone"], srcTmp);
    run("git", ["sparse-checkout", "set", ...spec.sparsePaths], srcTmp);
    run("git", ["checkout"], srcTmp);
  } else {
    run("git", ["clone", "--depth", "1", "--branch", branch, spec.repo, srcTmp]);
  }

  return {
    branch,
    sha: run("git", ["rev-parse", "HEAD"], srcTmp),
    commitDate: run("git", ["show", "-s", "--format=%cI", "HEAD"], srcTmp),
  };
}

function syncEngine(name, spec, enginesRoot, tmpRoot, existingLockEntry, opts) {
  const destDir = path.join(enginesRoot, name);
  const srcTmp = path.join(tmpRoot, `src-${name}`);
  fs.mkdirSync(srcTmp, { recursive: true });

  const lockEntry = {
    type: spec.type,
    repo: spec.repo,
    license: spec.license,
    entrySkill: spec.entrySkill,
  };

  if (spec.type === "local") {
    const resolved = resolveLocalPath(spec.localPath);
    const hasExisting = fs.existsSync(path.join(destDir, spec.entrySkill));
    if (opts.ciMode || !fs.existsSync(resolved)) {
      if (hasExisting && existingLockEntry) {
        console.log(
          `  [SKIP] local engine "${name}" (${opts.ciMode ? "--ci mode" : "source missing"}); preserving vendored snapshot`
        );
        return existingLockEntry;
      }
      throw new Error(`Local source missing for "${name}": ${resolved}`);
    }

    const stageDir = path.join(tmpRoot, `stage-${name}`);
    fs.mkdirSync(stageDir, { recursive: true });
    for (const rule of spec.copies) {
      const srcPath = rule.from === "." ? resolved : path.join(resolved, rule.from);
      const destPath = rule.to === "." ? stageDir : path.join(stageDir, rule.to);
      copyFiltered(srcPath, destPath, {
        excludeDirs: spec.excludeDirs,
        allowMedia: spec.allowMedia,
      });
    }
    const prevDigest = hasExisting ? dirDigest(destDir) : "";
    const nextDigest = dirDigest(stageDir);
    if (prevDigest && prevDigest === nextDigest && existingLockEntry?.version) {
      lockEntry.version = existingLockEntry.version;
      lockEntry.fileCount = countFiles(destDir);
      return lockEntry;
    }
    fs.rmSync(destDir, { recursive: true, force: true });
    fs.mkdirSync(destDir, { recursive: true });
    copyFiltered(stageDir, destDir, { allowMedia: true });
    lockEntry.version = `local-${new Date().toISOString().slice(0, 10)}`;
    lockEntry.fileCount = countFiles(destDir);
    return lockEntry;
  }

  if (spec.type === "git") {
    const meta = cloneGitEngine(name, spec, srcTmp);
    lockEntry.branch = meta.branch;
    lockEntry.sha = meta.sha;
    lockEntry.commitDate = meta.commitDate;

    fs.rmSync(destDir, { recursive: true, force: true });
    fs.mkdirSync(destDir, { recursive: true });

    for (const rule of spec.copies) {
      const srcPath = rule.from === "." ? srcTmp : path.join(srcTmp, rule.from);
      if (!fs.existsSync(srcPath)) {
        throw new Error(`Missing upstream path "${rule.from}" in ${name}`);
      }
      const destPath = rule.to === "." ? destDir : path.join(destDir, rule.to);
      copyFiltered(srcPath, destPath, {
        excludeDirs: spec.excludeDirs,
        allowMedia: spec.allowMedia,
      });
    }

    if (spec.generateDesignMdIndex) {
      generateDesignMdIndex(name, spec, destDir);
    } else if (spec.generateIndex) {
      generateSkillIndex(name, spec, destDir);
    }

    const entryFile = path.join(destDir, spec.entrySkill);
    if (!fs.existsSync(entryFile)) {
      throw new Error(`Entry skill missing after sync for ${name}: ${entryFile}`);
    }

    lockEntry.fileCount = countFiles(destDir);
    return lockEntry;
  }

  throw new Error(`Unsupported engine type "${spec.type}" for ${name}`);
}

function syncTrackedRuntimes(trackedSpec = {}) {
  const locked = {};
  for (const name of Object.keys(trackedSpec).sort()) {
    const info = trackedSpec[name];
    const branch = info.branch || "main";
    let sha = "";
    try {
      const out = run("git", ["ls-remote", info.repo, `refs/heads/${branch}`]);
      sha = out.split(/\s+/)[0] || "";
    } catch {
      sha = "";
    }
    locked[name] = {
      repo: info.repo,
      branch,
      role: info.role,
      sha,
    };
  }
  return locked;
}

function writeUpstreamWatch(manifest, lockPayload) {
  const watchPath = path.join(ROOT, manifest.watchFile || "UPSTREAM-WATCH.md");
  const lines = [
    "# Upstream Watch",
    "",
    `Auto-generated by \`scripts/sync.mjs\`. Locked snapshot timestamp: \`${lockPayload.updatedAt}\`.`,
    "",
    "## Vendored UI/UX Engines",
    "",
    "| Engine | Source | Ref / Version | Files |",
    "|---|---|---|---|",
  ];

  for (const [name, info] of Object.entries(lockPayload.engines || {})) {
    const rev = info.sha ? `\`${info.sha.slice(0, 12)}\`` : `\`${info.version || "local"}\``;
    const url = info.repo.startsWith("http") ? info.repo.replace(/\.git$/, "") : info.repo;
    lines.push(`| \`${name}\` | ${url} | ${rev} | ${info.fileCount} |`);
  }

  lines.push(
    "",
    "## Tracked UI Runtime Repositories (SHA Watch)",
    "",
    "| Runtime | Repo | Branch | Latest SHA | Role |",
    "|---|---|---|---|---|"
  );

  for (const [name, info] of Object.entries(lockPayload.trackedRuntimes || {})) {
    const url = info.repo.replace(/\.git$/, "");
    const shaShort = info.sha ? `\`${info.sha.slice(0, 12)}\`` : "`unresolved`";
    lines.push(`| \`${name}\` | ${url} | \`${info.branch}\` | ${shaShort} | ${info.role} |`);
  }
  lines.push("");

  fs.writeFileSync(watchPath, lines.join("\n"), "utf8");
}

function validateRepo(manifest) {
  const errors = [];
  const skillRoot = path.join(ROOT, "skills/super-ui");
  const coreSkill = path.join(skillRoot, "SKILL.md");

  if (!fs.existsSync(coreSkill)) {
    errors.push("Missing core skills/super-ui/SKILL.md");
  } else {
    const stat = fs.statSync(coreSkill);
    if (stat.size > 8192) {
      errors.push(`Core SKILL.md exceeds 8192 bytes (${stat.size} bytes)`);
    }
    const fm = parseFrontmatter(fs.readFileSync(coreSkill, "utf8"));
    if (fm.name !== "super-ui") {
      errors.push(`Core SKILL.md frontmatter name must be "super-ui", got "${fm.name || ""}"`);
    }
    if (!fm.description || fm.description.length < 40) {
      errors.push("Core SKILL.md frontmatter description missing or too short");
    }
  }

  const prefsPath = path.join(skillRoot, "overrides/preferences.md");
  if (!fs.existsSync(prefsPath)) {
    errors.push("Missing skills/super-ui/overrides/preferences.md");
  }

  const companions = [
    "recommender/SKILL.md",
    "presets/INDEX.md",
    "apple-liquid-glass/SKILL.md",
    "tahoe-minimal-glass/SKILL.md",
    "cross-platform-parity/SKILL.md",
    "t-app-brand/SKILL.md",
    "t-app-brand/tokens.css",
    "t-app-brand/TAppBrandTokens.swift",
  ];
  for (const rel of companions) {
    const p = path.join(skillRoot, "companions", rel);
    if (!fs.existsSync(p)) errors.push(`Missing companion file: companions/${rel}`);
  }

  const presets = [
    "apple-liquid-glass.md",
    "tahoe-inset-workspace.md",
    "linear-precision-dark.md",
    "swiss-editorial-light.md",
    "cupertino-native-ios.md",
    "minimal-bento-showcase.md",
  ];
  for (const preset of presets) {
    const p = path.join(skillRoot, "companions/presets", preset);
    if (!fs.existsSync(p)) errors.push(`Missing preset file: companions/presets/${preset}`);
  }

  const catalogPath = path.join(skillRoot, "companions/recommender/catalog.json");
  if (!fs.existsSync(catalogPath)) {
    errors.push("Missing companions/recommender/catalog.json");
  } else {
    try {
      const cat = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
      if (!cat.presets || typeof cat.presets !== "object") {
        errors.push("catalog.json missing presets map");
      } else {
        for (const [id, pInfo] of Object.entries(cat.presets)) {
          if (!pInfo.file || !fs.existsSync(path.join(skillRoot, pInfo.file))) {
            errors.push(`catalog.json preset "${id}" points to missing file: ${pInfo.file}`);
          }
        }
      }
      if (!Array.isArray(cat.archetypes) || cat.archetypes.length === 0) {
        errors.push("catalog.json missing archetypes array");
      } else {
        for (const arch of cat.archetypes) {
          if (!cat.presets?.[arch.primaryPreset]) {
            errors.push(`Archetype "${arch.id}" references unknown primaryPreset "${arch.primaryPreset}"`);
          }
          if (arch.secondaryPreset && !cat.presets?.[arch.secondaryPreset]) {
            errors.push(`Archetype "${arch.id}" references unknown secondaryPreset "${arch.secondaryPreset}"`);
          }
          for (const ref of arch.brandRefs || []) {
            if (!fs.existsSync(path.join(skillRoot, ref))) {
              errors.push(`Archetype "${arch.id}" missing brandRef on disk: ${ref}`);
            }
          }
          for (const skillRef of arch.engineRefs || []) {
            if (!fs.existsSync(path.join(skillRoot, skillRef))) {
              errors.push(`Archetype "${arch.id}" missing engineRef on disk: ${skillRef}`);
            }
          }
        }
      }
    } catch (err) {
      errors.push(`Invalid JSON in catalog.json: ${err.message}`);
    }
  }

  const lockPath = path.join(ROOT, manifest.lockFile);
  if (!fs.existsSync(lockPath)) {
    errors.push(`Missing lock file: ${manifest.lockFile}`);
  } else {
    const lock = JSON.parse(fs.readFileSync(lockPath, "utf8"));
    const enginesRoot = path.join(ROOT, manifest.enginesDir);
    for (const [name, spec] of Object.entries(manifest.engines)) {
      if (!lock.engines || !lock.engines[name]) {
        errors.push(`Engine "${name}" missing from ${manifest.lockFile}`);
        continue;
      }
      const entry = path.join(enginesRoot, name, spec.entrySkill);
      if (!fs.existsSync(entry)) {
        errors.push(`Missing entrySkill for "${name}": ${path.relative(ROOT, entry)}`);
      }
    }
  }

  for (const sh of ["install.sh", "update.sh", "doctor.sh"]) {
    const p = path.join(ROOT, "scripts", sh);
    if (!fs.existsSync(p)) {
      errors.push(`Missing script: scripts/${sh}`);
    } else {
      try {
        run("bash", ["-n", p]);
      } catch (err) {
        errors.push(`Bash syntax check failed for scripts/${sh}: ${err.message}`);
      }
    }
  }

  for (const js of ["sync.mjs", "recommend.mjs"]) {
    const p = path.join(ROOT, "scripts", js);
    if (!fs.existsSync(p)) {
      errors.push(`Missing script: scripts/${js}`);
    } else {
      try {
        run(process.execPath, ["--check", p]);
      } catch (err) {
        errors.push(`Node syntax check failed for scripts/${js}: ${err.message}`);
      }
    }
  }

  if (errors.length > 0) {
    console.error("Validation failed:");
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  const count = Object.keys(manifest.engines).length;
  console.log(
    `Validation passed: core SKILL.md, overrides, 6 companions, 6 presets, recommender catalog, lockfile, and all ${count} engines verified.`
  );
}

function main() {
  const args = process.argv.slice(2);
  const manifest = JSON.parse(fs.readFileSync(SOURCES_PATH, "utf8"));

  if (args.includes("--validate")) {
    validateRepo(manifest);
    return;
  }

  const ciMode = args.includes("--ci");
  let onlyEngine = null;
  const engIdx = args.indexOf("--engine");
  if (engIdx !== -1) {
    onlyEngine = args[engIdx + 1];
    if (!onlyEngine || !manifest.engines[onlyEngine]) {
      console.error("Unknown or missing engine name after --engine");
      process.exit(1);
    }
  }

  const enginesRoot = path.join(ROOT, manifest.enginesDir);
  const lockPath = path.join(ROOT, manifest.lockFile);
  let existingLock = { schemaVersion: 1, engines: {}, trackedRuntimes: {} };
  if (fs.existsSync(lockPath)) {
    try {
      existingLock = JSON.parse(fs.readFileSync(lockPath, "utf8"));
    } catch {
      existingLock = { schemaVersion: 1, engines: {}, trackedRuntimes: {} };
    }
  }

  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "super-ui-sync-"));
  try {
    const nextEngines = { ...(existingLock.engines || {}) };
    const names = onlyEngine ? [onlyEngine] : Object.keys(manifest.engines).sort();
    for (const name of names) {
      console.log(`Syncing ${name}...`);
      const result = syncEngine(
        name,
        manifest.engines[name],
        enginesRoot,
        tmpRoot,
        existingLock.engines ? existingLock.engines[name] : null,
        { ciMode }
      );
      nextEngines[name] = result;
      const rev = result.sha ? result.sha.slice(0, 12) : result.version;
      console.log(`  ok (${rev}, ${result.fileCount} files)`);
    }

    const sortedEngines = {};
    for (const k of Object.keys(nextEngines).sort()) {
      sortedEngines[k] = nextEngines[k];
    }

    const trackedRuntimes = onlyEngine
      ? existingLock.trackedRuntimes || {}
      : syncTrackedRuntimes(manifest.trackedRuntimes);

    const unchanged =
      !onlyEngine &&
      Boolean(existingLock.updatedAt) &&
      fs.existsSync(path.join(ROOT, manifest.watchFile || "UPSTREAM-WATCH.md")) &&
      JSON.stringify({ engines: sortedEngines, trackedRuntimes }) ===
        JSON.stringify({ engines: existingLock.engines || {}, trackedRuntimes: existingLock.trackedRuntimes || {} });
    if (unchanged) {
      console.log(`All engines & tracked runtimes unchanged; keeping existing ${path.relative(ROOT, lockPath)} and ${manifest.watchFile || "UPSTREAM-WATCH.md"}.`);
      return;
    }

    const lockPayload = {
      schemaVersion: 1,
      updatedAt: new Date().toISOString(),
      engines: sortedEngines,
      trackedRuntimes,
    };

    fs.writeFileSync(lockPath, JSON.stringify(lockPayload, null, 2) + "\n", "utf8");
    writeUpstreamWatch(manifest, lockPayload);
    console.log(`Wrote ${path.relative(ROOT, lockPath)} and ${manifest.watchFile || "UPSTREAM-WATCH.md"}`);
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
}

main();
