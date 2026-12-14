const $ = s => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const store = {
  get: id => { try { return localStorage.getItem("basemapkey:" + id) || ""; } catch { return memory[id] || ""; } },
  set: (id, v) => { try { v ? localStorage.setItem("basemapkey:" + id, v) : localStorage.removeItem("basemapkey:" + id); return true; } catch { memory[id] = v; return false; } },
};
const memory = {};

// URL hash keeps provider, variant and view across reloads. Keys are never put in the URL.
const params = new URLSearchParams(location.hash.slice(1));
const provider = PROVIDERS.find(p => p.id === params.get("p")) || PROVIDERS[0];
const vi = Math.min(Math.max(+params.get("v") || 0, 0), provider.variants.length - 1);
const variant = provider.variants[vi];
const view = (params.get("at") || "11/60.1699/24.9384").split("/").map(Number);

const map = L.map("map", { zoomControl: false }).setView([view[1], view[2]], view[0]);
L.control.zoom({ position: "topright" }).addTo(map);
L.control.scale({ imperial: false }).addTo(map);
map.attributionControl.setPrefix("Leaflet");

function writeHash(p = provider.id, v = vi) {
  const c = map.getCenter();
  history.replaceState(null, "", `#p=${p}&v=${v}&at=${map.getZoom()}/${c.lat.toFixed(4)}/${c.lng.toFixed(4)}`);
}
map.on("moveend", () => { writeHash(); $("#zoom").textContent = "Zoom " + map.getZoom(); });
function go(p, v = 0) { writeHash(p, v); location.reload(); }

// ---- status ----
let ok = 0, failed = 0;
const errors = new Set();
const started = performance.now();
let firstTile = null;
const redact = s => String(s).replace(/((?:key|apikey|apiKey|api_key|api-key|token|access_token|access-token|digitransit-subscription-key|session)=)[^&\s]+/g, "$1***");
function status() {
  $("#counts").textContent = `Tiles loaded: ${ok}, failed: ${failed}` + (firstTile ? `, first tile after ${firstTile} ms` : "");
}
function loaded() { ok++; firstTile ??= Math.round(performance.now() - started); status(); }
function problem(msg) {
  msg = redact(msg);
  if (errors.has(msg) || errors.size >= 5) return;
  errors.add(msg);
  $("#errors").append(el("li", { textContent: msg }));
}

// ---- layers ----
const fill = (url, key) => url.replaceAll("{key}", encodeURIComponent(key));

function watch(layer) {
  let probed = false;
  layer.on("tileload", loaded);
  layer.on("tileerror", async e => {
    failed++; status();
    if (probed) return;
    probed = true;
    try {
      const r = await fetch(e.tile.src);
      problem(r.ok ? "A tile failed to display although the server answered " + r.status : "Server answered HTTP " + r.status + (r.status === 401 || r.status === 403 ? " (check the key and its allowed origins)" : ""));
    } catch {
      problem("Tile request failed. The server may be unreachable or refusing this page.");
    }
  });
  return layer.addTo(map);
}

async function show(key) {
  const opts = { attribution: provider.attribution, maxZoom: 20, referrerPolicy: "strict-origin-when-cross-origin" };
  if (variant.maxNativeZoom) opts.maxNativeZoom = variant.maxNativeZoom;
  if (variant.bounds) opts.bounds = variant.bounds; // no requests outside the covered area
  if (variant.minZoom) opts.minZoom = variant.minZoom;
  if (variant.maxZoom) opts.maxZoom = variant.maxZoom;

  if (variant.type === "raster") {
    watch(L.tileLayer(fill(variant.url, key), { ...opts, r: L.Browser.retina ? "@2x" : "" }));
  } else if (variant.type === "wms") {
    watch(L.tileLayer.wms(variant.url, { ...opts, layers: variant.layers, format: variant.format || "image/png", version: "1.1.1" }));
  } else if (variant.type === "google") {
    const r = await fetch("https://tile.googleapis.com/v1/createSession?key=" + encodeURIComponent(key), {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mapType: variant.mapType, language: "en-US", region: "FI" }),
    });
    const data = await r.json();
    if (!r.ok) return problem("Google session failed: HTTP " + r.status + " " + (data.error?.message || ""));
    watch(L.tileLayer(`https://tile.googleapis.com/v1/2dtiles/{z}/{x}/{y}?session=${data.session}&key=${encodeURIComponent(key)}`, opts));
    googleCopyright(data.session, key);
  } else {
    map.attributionControl.addAttribution(provider.attribution);
    const gl = L.maplibreGL({
      style: fill(variant.url, key),
      attributionControl: false,
      transformRequest: url => {
        const [host, name] = provider.keyParam || [];
        if (host && url.includes(host) && !url.includes(name + "=")) url += (url.includes("?") ? "&" : "?") + name + "=" + encodeURIComponent(key);
        return { url };
      },
    }).addTo(map);
    const m = gl.getMaplibreMap();
    m.on("data", e => { if (e.tile && e.dataType === "source") loaded(); });
    m.on("error", e => {
      failed++; status();
      problem((e.error?.status ? "HTTP " + e.error.status + ": " : "") + (e.error?.message || "Unknown map error"));
    });
  }
  if (provider.logo) {
    const { src, href, alt } = provider.logo;
    const a = el("a", { href, target: "_blank", rel: "noopener", className: "maplogo" }, el("img", { src, alt, height: 24 }));
    $("#map").append(a);
  }
}

// Google requires the copyright text for the visible area.
function googleCopyright(session, key) {
  let shown = "";
  const update = async () => {
    const b = map.getBounds();
    const q = new URLSearchParams({ session, key, zoom: map.getZoom(), north: Math.min(b.getNorth(), 85), south: Math.max(b.getSouth(), -85), east: Math.min(b.getEast(), 180), west: Math.max(b.getWest(), -180) });
    const r = await fetch("https://tile.googleapis.com/tile/v1/viewport?" + q);
    const text = r.ok ? (await r.json()).copyright || "" : "";
    if (shown) map.attributionControl.removeAttribution(shown);
    shown = el("span", { textContent: text }).innerHTML;
    if (shown) map.attributionControl.addAttribution(shown);
  };
  map.on("moveend", () => update().catch(() => {}));
  update().catch(() => {});
}

// ---- sidebar ----
for (const scope of ["Global", "Finland", "Helsinki"]) {
  $("#list").append(el("h2", { textContent: scope }));
  for (const p of PROVIDERS.filter(p => p.scope === scope)) {
    const need = p.key ? (store.get(p.key.id) ? "key saved" : "needs key") : "no key";
    const b = el("button", { className: "item" + (p === provider ? " active" : ""), onclick: () => go(p.id) },
      el("span", { textContent: p.name }), el("small", { textContent: need, className: need.replace(" ", "-") }));
    $("#list").append(b);
  }
}

$("#title").textContent = provider.name;
$("#terms").textContent = provider.terms;
$("#docs").href = provider.docs;
provider.variants.forEach((v, i) => $("#variant").append(new Option(v.name, i, false, i === vi)));
$("#variant").onchange = e => go(provider.id, +e.target.value);
$("#zoom").textContent = "Zoom " + map.getZoom();
document.querySelectorAll("[data-at]").forEach(b => b.onclick = () => {
  const [z, lat, lng] = b.dataset.at.split("/").map(Number);
  map.setView([lat, lng], z);
});

const key = provider.key ? store.get(provider.key.id) : "";
if (provider.key) {
  $("#keybox").hidden = false;
  $("#how").textContent = provider.key.how;
  $("#keylink").href = provider.key.url;
  $("#keylink").textContent = "Get a key: " + new URL(provider.key.url).hostname;
  $("#keyinput").placeholder = key ? "A key is saved. Paste a new one to replace it." : "Paste your API key";
  $("#remove").hidden = !key;
  $("#keyform").onsubmit = e => {
    e.preventDefault();
    const v = $("#keyinput").value.trim();
    if (!v) return;
    if (!store.set(provider.key.id, v)) return problem("This browser blocks local storage, so the key cannot survive a reload.");
    writeHash(); location.reload();
  };
  $("#remove").onclick = () => { store.set(provider.key.id, ""); writeHash(); location.reload(); };
}

status();
writeHash();
if (provider.key && !key) $("#missing").hidden = false;
else show(key).catch(e => problem(e.message));
if (location.protocol === "file:") problem("Opened as a file. Serve the folder over http, otherwise some providers refuse requests.");
