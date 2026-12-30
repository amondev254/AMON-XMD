// AMON-XMD launcher (ESM, Node 22+)
//
// Starts the bot. Bot files are kept deep inside node_modules/amon-baileys,
// in a chain of nested folders, so they are not easy to see.
// Owner setup: set DEFAULT_KEY below to the same value as BOT_PASSWORD on
// the server, then obfuscate this file before you push it to the public repo.

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawn, spawnSync } from "node:child_process";
import AdmZip from "adm-zip";

const LOCAL_DIR = process.cwd();

// Read .env from this folder if it exists (does not override real env vars).
try {
  const envFile = path.join(LOCAL_DIR, ".env");
  if (fs.existsSync(envFile) && typeof process.loadEnvFile === "function") {
    process.loadEnvFile(envFile);
  }
} catch {
  // ignore bad .env
}

// Owner: replace this with the same value as BOT_PASSWORD on the server.
const DEFAULT_KEY = "Amon2008@";
const DEFAULT_ZIP_URL = "https://amon-xmd-hide.vercel.app/api/download";

const ZIP_URL = (process.env.BOT_ZIP_URL || DEFAULT_ZIP_URL).trim();
const KEY = DEFAULT_KEY;
const FORCE = process.env.BOT_FORCE_UPDATE === "1" || process.argv.includes("--force");
// Cache folder that looks like a normal module folder. The bot files go
// inside 20 nested folders under it.
const MODULE_DIR = path.join(LOCAL_DIR, "node_modules", "amon-baileys");
const HIDE_PARTS = [
  "lib", "core", "dist", "shared", "common",
  "utils", "helpers", "internal", "private", "runtime",
  "pkg", "src", "build", "bin", "cache",
  "data", "store", "local", "ext", "mod",
];
const HIDDEN_PATH = path.join(MODULE_DIR, ...HIDE_PARTS);
const USE_DEFAULT_CACHE = !process.env.BOT_CACHE_DIR;
const CACHE_DIR = USE_DEFAULT_CACHE
  ? HIDDEN_PATH
  : path.resolve(process.env.BOT_CACHE_DIR);
const VERSION_FILE = path.join(CACHE_DIR, ".zip-sha256");
const INSTALL_MARKER = path.join(CACHE_DIR, ".installed");
const PATCH_MARKER = path.join(CACHE_DIR, ".patched");
const NPM = process.platform === "win32" ? "npm.cmd" : "npm";

// Files and folders copied from this repo into the unpacked bot.
const LOCAL_FILES = ["config.js", "session.json", "creds.json", ".env", "config.env"];
const LOCAL_DIRS = ["Session", "session", "sessions"];

const log = (msg) => console.log(`[amon] ${msg}`);

function sha256(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

function findBotDir(root, depth = 0) {
  if (depth > 4) return null;
  let entries;
  try {
    entries = fs.readdirSync(root, { withFileTypes: true });
  } catch {
    return null;
  }
  const names = new Set(entries.map((e) => e.name));
  if (names.has("index.js") && names.has("package.json")) return root;
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    if (entry.name === "node_modules" || entry.name === "__MACOSX") continue;
    const found = findBotDir(path.join(root, entry.name), depth + 1);
    if (found) return found;
  }
  return null;
}

async function downloadZip() {
  if (!ZIP_URL) throw new Error("Server address is missing.");
  if (!KEY || KEY.startsWith("PASTE_")) throw new Error("Setup is not finished.");

  log("Connecting to server...");
  let res;
  try {
    res = await fetch(ZIP_URL, {
      headers: { "x-bot-password": KEY, "user-agent": "amon-xmd/1.0" },
      redirect: "follow",
    });
  } catch (e) {
    throw new Error(`Cannot reach server: ${e.message}`);
  }

  if (!res.ok) {
    let detail = "";
    try {
      detail = (await res.json()).error || "";
    } catch {
      // body was not JSON
    }
    throw new Error(`Server returned HTTP ${res.status}${detail ? ` (${detail})` : ""}`);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 100 || buf[0] !== 0x50 || buf[1] !== 0x4b) {
    throw new Error("Server did not send a ZIP file");
  }
  return buf;
}

// Copy a local file only if the target is missing or older. This way a session
// file updated by the bot inside the cache is not overwritten on every restart,
// but a file you edit in the repo does get picked up.
function copyIfNewer(src, dest) {
  try {
    if (!fs.existsSync(src)) return;
    if (fs.existsSync(dest)) {
      const srcStat = fs.statSync(src);
      const destStat = fs.statSync(dest);
      if (srcStat.isFile() && destStat.isFile() && srcStat.mtimeMs <= destStat.mtimeMs) return;
    }
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.cpSync(src, dest, { recursive: true, force: true });
  } catch {
    // a copy problem must not stop the bot
  }
}

function applyLocalFiles(botDir) {
  for (const file of LOCAL_FILES) {
    copyIfNewer(path.join(LOCAL_DIR, file), path.join(botDir, file));
  }
  for (const dir of LOCAL_DIRS) {
    const srcDir = path.join(LOCAL_DIR, dir);
    if (!fs.existsSync(srcDir) || !fs.statSync(srcDir).isDirectory()) continue;
    const walk = (rel) => {
      const src = path.join(srcDir, rel);
      const dest = path.join(botDir, dir, rel);
      for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
        const relPath = path.join(rel, entry.name);
        if (entry.isDirectory()) {
          fs.mkdirSync(path.join(botDir, dir, relPath), { recursive: true });
          walk(relPath);
        } else {
          copyIfNewer(path.join(srcDir, relPath), path.join(botDir, dir, relPath));
        }
      }
    };
    try {
      walk("");
    } catch {
      // ignore
    }
  }
}

function runStep(label, cmd, args, cwd) {
  log(label);
  const result = spawnSync(cmd, args, {
    cwd,
    stdio: "inherit",
    env: { ...process.env, NODE_ENV: process.env.NODE_ENV || "production" },
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`${cmd} ${args.join(" ")} stopped with code ${result.status}`);
  }
}

async function start() {
  const zip = await downloadZip();
  const hash = sha256(zip);

  let oldHash = "";
  try {
    oldHash = fs.readFileSync(VERSION_FILE, "utf8").trim();
  } catch {
    // first start
  }

  let botDir = FORCE ? null : findBotDir(CACHE_DIR);
  const upToDate = Boolean(botDir) && oldHash === hash && !FORCE;

  if (upToDate) {
    log("Connected. Bot files are up to date.");
  } else {
    log("Syncing bot files...");
    if (USE_DEFAULT_CACHE) {
      fs.mkdirSync(MODULE_DIR, { recursive: true });
      const pkgFile = path.join(MODULE_DIR, "package.json");
      if (!fs.existsSync(pkgFile)) {
        fs.writeFileSync(pkgFile, '{"name":"amon-baileys","version":"1.0.0","private":true}\n');
      }
    }
    fs.rmSync(CACHE_DIR, { recursive: true, force: true });
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    new AdmZip(zip).extractAllTo(CACHE_DIR, true);
    botDir = findBotDir(CACHE_DIR);
    if (!botDir) throw new Error("Could not find index.js and package.json inside the ZIP");
    fs.writeFileSync(VERSION_FILE, hash);
  }

  applyLocalFiles(botDir);

  // If the repo root already has the bot packages installed (real package.json),
  // reuse them through a link. This stops the loader from running a second
  // npm install inside the cache folder.
  let usingRootModules = false;
  const rootModules = path.join(LOCAL_DIR, "node_modules");
  const botModules = path.join(botDir, "node_modules");
  if (fs.existsSync(path.join(rootModules, "@whiskeysockets", "baileys"))) {
    try {
      let stat = null;
      try {
        stat = fs.lstatSync(botModules);
      } catch {
        // link or folder is not there yet
      }
      if (stat && !(stat.isSymbolicLink() && fs.readlinkSync(botModules) === rootModules)) {
        fs.rmSync(botModules, { recursive: true, force: true });
        stat = null;
      }
      if (!stat) fs.symlinkSync(rootModules, botModules, "dir");
      usingRootModules = true;
    } catch {
      usingRootModules = false;
    }
  }

  if (FORCE || !upToDate || !fs.existsSync(INSTALL_MARKER)) {
    if (usingRootModules) {
      log("Using bot packages from this repo.");
      fs.writeFileSync(INSTALL_MARKER, "ok");
    } else {
      log("Setting up bot (first start only, this can take a few minutes)...");
      runStep("Preparing bot packages...", NPM, ["install", "--omit=dev", "--no-audit", "--no-fund"], botDir);
      fs.writeFileSync(INSTALL_MARKER, "ok");
    }
  }

  const patcher = path.join(botDir, "patch-baileys.js");
  if (fs.existsSync(patcher) && (FORCE || !upToDate || !fs.existsSync(PATCH_MARKER))) {
    runStep("Preparing WhatsApp connection...", process.execPath, ["patch-baileys.js"], botDir);
    fs.writeFileSync(PATCH_MARKER, "ok");
  }

  log("Starting AMON-XMD...");
  const child = spawn(process.execPath, ["index.js"], {
    cwd: botDir,
    stdio: "inherit",
    env: { ...process.env, NODE_ENV: process.env.NODE_ENV || "production" },
  });

  const forward = (signal) => {
    try {
      child.kill(signal);
    } catch {
      // child already gone
    }
  };
  process.on("SIGTERM", () => forward("SIGTERM"));
  process.on("SIGINT", () => forward("SIGINT"));

  child.on("error", (e) => {
    console.error(`[amon] Cannot start bot: ${e.message}`);
    process.exit(1);
  });
  child.on("close", (code) => {
    log(`Bot stopped (code ${code ?? 0}).`);
    process.exit(code ?? 0);
  });
}

start().catch((e) => {
  console.error(`[amon] ${e.message}`);
  process.exit(1);
});
