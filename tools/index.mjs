// Prueft alle Presets und schreibt index.json fuer den Betaflight Configurator.
// Aufruf im Repo-Ordner: node tools/index.mjs
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const S = (type, optional = true) => ({ type, optional });
const PRIORITIES = { TUNE: 1e12, RATES: 1e4, OSD: 0, VTX: 1e6, LEDS: 0, MODES: 0, FILTERS: 1e2, RC_LINK: 1e10, BNF: 0, OTHER: 0 };
const TYPES = ["STRING", "STRING_ARRAY", "PRESET_CATEGORY", "FILE_PATH", "BOOLEAN", "WORDS_ARRAY", "FILE_PATH_ARRAY", "PRESET_STATUS", "PRIORITY", "PARSER"];
const same = (list) => Object.fromEntries(list.map((x) => [x, x]));

// Dieses Format erwartet der Configurator.
const settings = {
  MetapropertyDirective: "#$",
  PresetCategories: same(Object.keys(PRIORITIES)),
  PresetCategoriesPriorities: PRIORITIES,
  MetadataTypes: same(TYPES),
  OptionsDirectives: {
    OPTION_DIRECTIVE: "option",
    BEGIN_OPTION_DIRECTIVE: "option begin",
    END_OPTION_DIRECTIVE: "option end",
    OPTION_CHECKED: "(checked)",
    OPTION_UNCHECKED: "(unchecked)",
    BEGIN_OPTION_GROUP_DIRECTIVE: "option_group begin",
    END_OPTION_GROUP_DIRECTIVE: "option_group end",
    EXCLUSIVE_OPTION_GROUP: "(exclusive)",
  },
  PresetStatusEnum: ["OFFICIAL", "COMMUNITY", "EXPERIMENTAL"],
  ParserEnum: ["TEXT", "MARKED"],
  presetsDir: "presets",
  presetsFileEncoding: "utf-8",
  presetsFileMetadata: {
    title: S("STRING", false),
    firmware_version: S("STRING_ARRAY", false),
    category: S("PRESET_CATEGORY", false),
    status: S("PRESET_STATUS", false),
    author: S("STRING"),
    description: S("STRING_ARRAY"),
    include: S("FILE_PATH_ARRAY"),
    keywords: S("WORDS_ARRAY"),
    hidden: S("BOOLEAN"),
    discussion: S("STRING"),
    warning: S("STRING"),
    disclaimer: S("STRING"),
    include_warning: S("FILE_PATH_ARRAY"),
    include_disclaimer: S("FILE_PATH_ARRAY"),
    priority: S("PRIORITY"),
    force_options_review: S("BOOLEAN"),
    parser: S("PARSER"),
  },
};

const errors = [];
const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.posix.join(dir, e.name);
    return e.isDirectory() ? walk(p) : p.endsWith(".txt") ? [p] : [];
  }).sort();

function readPreset(file) {
  const raw = fs.readFileSync(file, "utf8").replaceAll("\r\n", "\n");
  const err = (n, msg) => errors.push(`${file}:${n}: ${msg}`);
  const p = { fullPath: file, hash: crypto.createHash("sha256").update(raw).digest("hex") };
  let option = false;
  let group = false;
  const names = new Set();
  const baustein = file.startsWith("presets/bausteine/");
  raw.split("\n").forEach((l, i) => {
    const line = l.trim();
    const n = i + 1;
    if (!line.startsWith("#$")) {
      if (/^(mcu_id|signature|(set )?(expresslrs_uid|acc_calibration|mag_calibration|gps_lap_timer_gate_l(at|on)))\b/.test(line)) err(n, `gehoert nur zu einer Drohne: ${line.split(" ")[0]}`);
      if (/^(save|defaults|batch)\b/.test(line)) err(n, `'${line}' darf nicht in einem Preset stehen`);
      return;
    }
    const text = line.slice(2).trim();
    const low = text.toLowerCase();
    if (low.startsWith("option_group begin")) { if (group) err(n, "Gruppe in Gruppe"); group = true; return; }
    if (low.startsWith("option_group end")) { if (!group) err(n, "Gruppe nicht offen"); group = false; return; }
    if (low.startsWith("option begin")) {
      if (option) err(n, "Option in Option");
      // Der Configurator liest Haken nur aus der Hauptdatei und unterscheidet sie nur nach Namen.
      if (baustein) err(n, "Haken gehoeren in die Preset-Datei, nicht in einen Baustein");
      const optionName = low.replace(/^option begin \((un)?checked\):\s*/, "");
      if (names.has(optionName)) err(n, `Haken-Name doppelt: ${optionName}`);
      names.add(optionName);
      if (!/^option begin \((un)?checked\): \S/.test(low)) err(n, "erwartet: OPTION BEGIN (CHECKED): Name");
      option = true;
      return;
    }
    if (low.startsWith("option end")) { if (!option) err(n, "Option nicht offen"); option = false; return; }

    const [, key, value] = /^(\w+):\s*(.*)$/.exec(text) ?? [];
    const name = key?.toLowerCase();
    const meta = settings.presetsFileMetadata[name];
    if (!meta) return err(n, `unbekannte Angabe: ${text}`);
    if (meta.type.endsWith("_ARRAY") && name !== "keywords") {
      if (meta.type === "FILE_PATH_ARRAY" && !fs.existsSync(value)) err(n, `Datei fehlt: ${value}`);
      (p[name] ??= []).push(value);
    } else {
      if (name in p) err(n, `doppelt: ${key}`);
      p[name] = name === "keywords" ? value.split(",").map((w) => w.trim()).filter(Boolean)
        : meta.type === "BOOLEAN" ? /^(true|yes)$/i.test(value)
        : meta.type === "PRIORITY" ? Number(value)
        : value;
    }
  });
  if (option || group) err("Ende", "OPTION END oder OPTION_GROUP END fehlt");
  for (const [k, m] of Object.entries(settings.presetsFileMetadata)) if (!m.optional && !p[k]?.length) err(1, `${k.toUpperCase()} fehlt`);
  if (p.category && !(p.category in PRIORITIES)) err(1, `unbekannte Kategorie ${p.category}`);
  if (p.status && !settings.PresetStatusEnum.includes(p.status)) err(1, `unbekannter Status ${p.status}`);
  p.priority ??= PRIORITIES[p.category];
  for (const k of ["description", "include", "discussion", "warning", "disclaimer", "include_warning", "include_disclaimer", "parser"]) delete p[k];
  return p;
}

// Bausteine werden geprueft, stehen aber nicht in der Liste im Configurator.
const presets = walk("presets").map(readPreset).filter((p) => !p.fullPath.startsWith("presets/bausteine/"));
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
const unique = (k) => [...new Set(presets.flatMap((p) => p[k] ?? []))].sort((a, b) => a.localeCompare(b));
const index = {
  majorVersion: 1,
  minorVersion: 0,
  settings,
  uniqueValues: Object.fromEntries(["firmware_version", "category", "author", "keywords"].map((k) => [k, unique(k)])),
  presets,
};
fs.writeFileSync("index.json", JSON.stringify(index, null, 2) + "\n");
console.log(`OK: ${presets.length} Presets in index.json`);
