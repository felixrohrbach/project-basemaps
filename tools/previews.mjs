// Takes one map snippet per style from the demo page and saves it in previews/.
//   node tools/previews.mjs [--url http://localhost:8000/] [provider-id ...]
// Needs Node 22+ and Chrome or Edge (set CHROME to its path if it is not found).
// Providers that need a key are skipped unless .env has a line such as KEY_THUNDERFOREST=...
// (.env is ignored by git). Check that a provider's terms allow stored map images first.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const args = process.argv.slice(2);
const u = args.indexOf("--url");
const base = u >= 0 ? args.splice(u, 2)[1] : "https://felixrohrbach.github.io/project-basemaps/";
const VIEW = "13/60.1699/24.9384";
const SKIP = new Set(["google"]); // terms do not allow stored map images

const PROVIDERS = new Function(readFileSync(join(root, "providers.js"), "utf8") + "\nreturn PROVIDERS;")();
const env = existsSync(join(root, ".env")) ? readFileSync(join(root, ".env"), "utf8") : "";
const keys = Object.fromEntries([...env.matchAll(/^KEY_(\w+)=(\S+)\s*$/gm)].map(m => [m[1].toLowerCase(), m[2]]));
const slug = s => s.toLowerCase().replace(/\(.*?\)/g, "").trim().replace(/[^a-z0-9]+/g, "-");

const chrome = [process.env.CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/usr/bin/google-chrome", "/usr/bin/chromium",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find(p => p && existsSync(p));
if (!chrome) throw new Error("Chrome not found. Set CHROME to its path.");

const profile = mkdtempSync(join(tmpdir(), "previews-"));
const proc = spawn(chrome, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`,
  "--no-first-run", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "--enable-unsafe-swiftshader", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const endpoint = await new Promise((ok, no) => {
  let s = "";
  proc.stderr.on("data", d => { s += d; const m = s.match(/ws:\/\/\S+/); if (m) ok(m[0]); });
  proc.on("exit", () => no(new Error("Chrome closed early")));
});
const ws = new WebSocket(endpoint);
await new Promise(r => ws.onopen = r);
let n = 0;
const pending = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); pending.get(m.id)?.(m); pending.delete(m.id); };
const send = (method, params = {}, sessionId) => new Promise((ok, no) => {
  const id = ++n;
  pending.set(id, m => m.error ? no(new Error(method + ": " + m.error.message)) : ok(m.result));
  ws.send(JSON.stringify({ id, method, params, sessionId }));
});
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function capture(p, i) {
  const { targetId } = await send("Target.createTarget", { url: "about:blank", newWindow: true });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  const s = (m, q) => send(m, q, sessionId);
  const run = async expression => (await s("Runtime.evaluate", { expression, returnByValue: true })).result.value;
  try {
    await s("Page.enable");
    await s("Emulation.setDeviceMetricsOverride", { width: 480, height: 300, deviceScaleFactor: 1, mobile: false });
    // Applied before the map starts, so that it measures the full window.
    const css = "aside,header,.leaflet-control-zoom,.leaflet-control-scale{display:none!important}.leaflet-control-attribution{font-size:9px!important}";
    const key = p.key ? `localStorage.setItem(${JSON.stringify("basemapkey:" + p.key.id)}, ${JSON.stringify(keys[p.key.id])});` : "";
    await s("Page.addScriptToEvaluateOnNewDocument", { source: `${key}new MutationObserver((_, o) => { if (document.body) { o.disconnect(); document.head.append(Object.assign(document.createElement("style"), { textContent: ${JSON.stringify(css)} })); } }).observe(document, { childList: true, subtree: true });` });
    await s("Page.navigate", { url: `${base}#p=${p.id}&v=${i}&at=${p.preview || VIEW}` });
    let last = "", still = 0;
    for (let t = 0; t < 80 && still < 6; t++) { // wait until the tile count has not changed for 3 seconds
      await sleep(500);
      const now = await run(`document.querySelector("#counts")?.textContent || ""`);
      still = now === last && /loaded: [1-9]/.test(now) ? still + 1 : 0;
      last = now;
    }
    if (!/loaded: [1-9]\d*, failed: 0/.test(last)) throw new Error(last + " " + await run(`document.querySelector("#errors")?.textContent || ""`));
    const size = await run(`[...document.querySelectorAll("#map, #map canvas")].map(e => Math.round(e.getBoundingClientRect().height)).join()`);
    if (size.split(",").some(h => +h < 300)) throw new Error("map does not fill the picture: " + size);
    const { data } = await s("Page.captureScreenshot", { format: "webp", quality: 82 });
    const file = `previews/${p.id}-${slug(p.variants[i].name)}.webp`;
    writeFileSync(join(root, file), Buffer.from(data, "base64"));
    console.log("ok    ", file, last);
  } finally { await send("Target.closeTarget", { targetId }); }
}

mkdirSync(join(root, "previews"), { recursive: true });
let bad = 0;
async function provider(p) {
  if (args.length && !args.includes(p.id)) return;
  if (SKIP.has(p.id) || (p.key && !keys[p.key.id])) return console.log("skipped", p.id);
  for (let i = 0; i < p.variants.length; i++) await capture(p, i).catch(e => { bad++; console.log("FAILED ", p.id, p.variants[i].name, e.message); });
}
// Up to 5 providers at the same time, but one style at a time per provider. Longest first.
const queue = [...PROVIDERS].sort((a, b) => b.variants.length - a.variants.length);
await Promise.all(Array.from({ length: 5 }, async () => { while (queue.length) await provider(queue.shift()); }));
const closed = new Promise(r => proc.on("exit", r));
await send("Browser.close").catch(() => {});
await Promise.race([closed, sleep(5000)]);
try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 }); } catch {}
process.exit(bad ? 1 : 0);
