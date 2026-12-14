// All basemaps of the demo page. Aerial and satellite layers are left out on purpose.
// type: "raster" (XYZ tiles), "wms", "vector" (MapLibre style JSON), "google" (Map Tiles API)
// {key} is replaced by the API key stored in your browser. Keys are never part of this repository.
const OSM = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const MML = '&copy; National Land Survey of Finland';
const HKI = 'Data and maps &copy; City of Helsinki (CC BY 4.0)';

const raster = (name, url, opts = {}) => ({ name, type: "raster", url, ...opts });
const vector = (name, url, opts = {}) => ({ name, type: "vector", url, ...opts });
const wms = (name, url, layers, opts = {}) => ({ name, type: "wms", url, layers, ...opts });

const mtk = n => vector(n[0].toUpperCase() + n.slice(1), `https://styles.maptoolkit.org/${n}.json`);
const tf = (name, id) => raster(name, `https://tile.thunderforest.com/${id}/{z}/{x}/{y}{r}.png?apikey={key}`, { maxZoom: 22 });
const carto = (name, id) => raster(name, `https://basemaps.cartocdn.com/rastertiles/${id}/{z}/{x}/{y}{r}.png?key={key}`);
const jawg = (name, id) => raster(name, `https://tile.jawg.io/${id}/{z}/{x}/{y}{r}.png?access-token={key}`);
const mml = (name, id) => raster(name, `https://avoin-karttakuva.maanmittauslaitos.fi/avoin/wmts/1.0.0/${id}/default/WGS84_Pseudo-Mercator/{z}/{y}/{x}.png?api-key={key}`, { maxNativeZoom: 16 });
// Kapsi redirects its Web Mercator XYZ tiles to a proxy with an invalid certificate, so use its WMS instead.
// Its background map has no data below zoom 8.
const kapsi = (name, id, opts = {}) => wms(name, `https://tiles.kartat.kapsi.fi/${id}`, id, { format: "image/jpeg", bounds: [[59.3, 19], [70.2, 31.7]], ...opts });
const HELWMS = "https://kartta.hel.fi/ws/geoserver/avoindata/wms";

const PROVIDERS = [
  // ---------------- Global, no key ----------------
  { id: "openfreemap", scope: "Global", name: "OpenFreeMap",
    terms: "No request limits, commercial use allowed, no SLA.", docs: "https://openfreemap.org/",
    attribution: 'OpenFreeMap &copy; OpenMapTiles ' + OSM,
    variants: ["liberty", "bright", "positron", "dark", "fiord"].map(s => vector(s[0].toUpperCase() + s.slice(1), `https://tiles.openfreemap.org/styles/${s}`)) },
  { id: "versatiles", scope: "Global", name: "VersaTiles",
    terms: "Free public demo server without guarantees.", docs: "https://docs.versatiles.org/guides/use_tiles_versatiles_org.html",
    attribution: OSM,
    variants: [vector("Colorful", "https://tiles.versatiles.org/assets/styles/colorful/style.json")] },
  { id: "maptoolkit", scope: "Global", name: "Maptoolkit", logo: { src: "assets/maptoolkit-logo.png", href: "https://www.maptoolkit.org/", alt: "Maptoolkit" },
    terms: "Free for non-commercial and small business use. Logo and credit required. No print.", docs: "https://www.maptoolkit.org/",
    attribution: '&copy; <a href="https://www.maptoolkit.org/">Maptoolkit</a> ' + OSM,
    variants: ["winter", "summer", "light", "hiking", "cycling", "dark", "street"].map(mtk) },
  { id: "cyclosm", scope: "Global", name: "CyclOSM",
    terms: "Donation funded. Check the usage policy before real use.", docs: "https://www.cyclosm.org/",
    attribution: 'CyclOSM ' + OSM,
    variants: [raster("CyclOSM", "https://a.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png", { maxNativeZoom: 19 })] },
  { id: "opentopomap", scope: "Global", name: "OpenTopoMap",
    terms: "Free. Check the usage notes.", docs: "https://opentopomap.org/about#faq",
    attribution: OSM + ', SRTM | &copy; OpenTopoMap (CC-BY-SA)',
    variants: [raster("Topographic", "https://a.tile.opentopomap.org/{z}/{x}/{y}.png", { maxNativeZoom: 17 })] },
  { id: "osm", scope: "Global", name: "OSM standard tiles",
    terms: "Light use only. Needs a Referer (serve the page over http). No bulk or offline use.", docs: "https://operations.osmfoundation.org/policies/tiles/",
    attribution: OSM,
    variants: [raster("Standard", "https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxNativeZoom: 19 })] },

  // ---------------- Global, key ----------------
  { id: "arcgis", scope: "Global", name: "ArcGIS Location Platform",
    terms: "2 million basemap tiles or 1,000 sessions a month.", docs: "https://location.arcgis.com/pricing/",
    key: { id: "arcgis", url: "https://location.arcgis.com/", how: "Create a free account, then create an API key with the basemaps privilege." },
    attribution: 'Powered by <a href="https://www.esri.com/">Esri</a> ' + OSM,
    variants: [["Navigation", "arcgis/navigation"], ["Outdoor", "arcgis/outdoor"], ["Streets", "arcgis/streets"], ["OSM standard", "open/osm-style"]]
      .map(([n, s]) => vector(n, `https://basemapstyles-api.arcgis.com/arcgis/rest/services/styles/v2/styles/${s}?token={key}`)) },
  { id: "carto", scope: "Global", name: "CARTO",
    terms: "5 million tiles a month non-commercial, 1 million commercial.", docs: "https://github.com/cartodb/basemap-styles",
    key: { id: "carto", url: "https://carto.com/basemaps/apikey/", how: "Request a key with your email address." },
    attribution: OSM + ' &copy; CARTO',
    variants: [carto("Voyager", "voyager"), carto("Positron", "light_all"), carto("Dark Matter", "dark_all")] },
  { id: "mapbox", scope: "Global", name: "Mapbox",
    terms: "750,000 raster tiles a month.", docs: "https://www.mapbox.com/pricing",
    key: { id: "mapbox", url: "https://account.mapbox.com/access-tokens/", how: "Sign up and copy the default public token (pk...)." },
    attribution: '&copy; <a href="https://www.mapbox.com/about/maps/">Mapbox</a> ' + OSM,
    variants: ["streets-v12", "outdoors-v12", "light-v11", "dark-v11"].map(s => raster(s, `https://api.mapbox.com/styles/v1/mapbox/${s}/tiles/256/{z}/{x}/{y}{r}?access_token={key}`)) },
  { id: "stadia", scope: "Global", name: "Stadia Maps",
    terms: "200,000 credits a month, non-commercial only.", docs: "https://stadiamaps.com/pricing",
    key: { id: "stadia", url: "https://client.stadiamaps.com/", how: "Create an account, add a property and create an API key." },
    attribution: '&copy; Stadia Maps &copy; OpenMapTiles ' + OSM, keyParam: ["stadiamaps.com", "api_key"],
    variants: ["alidade_smooth", "alidade_smooth_dark", "outdoors", "osm_bright"].map(s => vector(s, `https://tiles.stadiamaps.com/styles/${s}.json?api_key={key}`)) },
  { id: "thunderforest", scope: "Global", name: "Thunderforest",
    terms: "150,000 tiles a month.", docs: "https://www.thunderforest.com/pricing/",
    key: { id: "thunderforest", url: "https://manage.thunderforest.com/", how: "Sign up for the free Hobby Project plan and copy the API key." },
    attribution: 'Maps &copy; <a href="https://www.thunderforest.com/">Thunderforest</a>, Data ' + OSM,
    variants: [tf("OpenCycleMap", "cycle"), tf("Outdoors", "outdoors"), tf("Landscape", "landscape"), tf("Transport", "transport"), tf("Atlas", "atlas")] },
  { id: "geoapify", scope: "Global", name: "Geoapify",
    terms: "3,000 credits a day. Commercial use allowed with attribution.", docs: "https://www.geoapify.com/free-maps-api/",
    key: { id: "geoapify", url: "https://myprojects.geoapify.com/", how: "Create a project and copy its API key." },
    attribution: 'Powered by <a href="https://www.geoapify.com/">Geoapify</a> ' + OSM,
    variants: ["osm-bright", "positron", "dark-matter", "osm-carto"].map(s => vector(s, `https://maps.geoapify.com/v1/styles/${s}/style.json?apiKey={key}`)) },
  { id: "maptiler", scope: "Global", name: "MapTiler",
    logo: { src: "https://api.maptiler.com/resources/logo.svg", href: "https://www.maptiler.com/", alt: "MapTiler" },
    terms: "5,000 sessions and 100,000 requests a month, non-commercial. Logo required.", docs: "https://www.maptiler.com/cloud/pricing/",
    key: { id: "maptiler", url: "https://cloud.maptiler.com/account/keys/", how: "Create a free account and copy the API key." },
    attribution: '&copy; <a href="https://www.maptiler.com/copyright/">MapTiler</a> ' + OSM,
    variants: ["streets-v2", "outdoor-v2", "topo-v2", "winter-v2"].map(s => vector(s, `https://api.maptiler.com/maps/${s}/style.json?key={key}`)) },
  { id: "jawg", scope: "Global", name: "Jawg",
    terms: "25,000 map views a month, non-commercial.", docs: "https://www.jawg.io/en/pricing/",
    key: { id: "jawg", url: "https://www.jawg.io/lab/", how: "Sign up and copy the access token in Jawg Lab." },
    attribution: '&copy; <a href="https://www.jawg.io/">JawgMaps</a> ' + OSM,
    variants: [jawg("Streets", "jawg-streets"), jawg("Terrain", "jawg-terrain"), jawg("Sunny", "jawg-sunny"), jawg("Dark", "jawg-dark")] },
  { id: "tracestrack", scope: "Global", name: "Tracestrack",
    terms: "100,000 credits, non-commercial, raster only.", docs: "https://www.tracestrack.com/",
    key: { id: "tracestrack", url: "https://console.tracestrack.com/", how: "Create a free account and copy the API key." },
    attribution: '&copy; Tracestrack ' + OSM,
    variants: [raster("Topo", "https://tile.tracestrack.com/topo__/{z}/{x}/{y}.png?key={key}", { maxNativeZoom: 19 })] },
  { id: "protomaps", scope: "Global", name: "Protomaps API",
    terms: "Free for non-commercial use (soft limit about 1 million tiles a month).", docs: "https://protomaps.com/api",
    key: { id: "protomaps", url: "https://protomaps.com/api", how: "Request a free key. Add this page's address to its allowed origins." },
    attribution: 'Protomaps ' + OSM,
    variants: ["light", "dark", "grayscale"].map(s => vector(s, `https://api.protomaps.com/styles/v5/${s}/en.json?key={key}`)) },
  { id: "google", scope: "Global", name: "Google Maps Platform",
    terms: "100,000 2D tiles a month. Needs a billing account.", docs: "https://developers.google.com/maps/documentation/tile/overview",
    key: { id: "google", url: "https://console.cloud.google.com/google/maps-apis/credentials", how: "Create a project with billing, enable the Map Tiles API and create an API key." },
    attribution: '<b>Google</b> Map data &copy; Google',
    variants: [{ name: "Roadmap", type: "google", mapType: "roadmap" }] },

  // ---------------- Finland ----------------
  { id: "mml", scope: "Finland", name: "National Land Survey (WMTS)",
    terms: "Free key. Meant for testing and small-scale use.", docs: "https://www.maanmittauslaitos.fi/en/maps-and-spatial-data/datasets-and-interfaces/map-interface-services/map-image-service-wms-wmts-1",
    key: { id: "mml", url: "https://www.maanmittauslaitos.fi/en/rajapinnat/api-avaimen-ohje", how: "Follow the instructions to register and get your user-specific API key." },
    attribution: MML,
    variants: [mml("Topographic", "maastokartta"), mml("Background", "taustakartta"), mml("Plain", "selkokartta")] },
  { id: "mmlvector", scope: "Finland", name: "National Land Survey (vector)",
    terms: "Free key, open data license.", docs: "https://www.maanmittauslaitos.fi/en/maps-and-spatial-data/datasets-and-interfaces/map-interface-services/map-image-service-wms-wmts-2",
    key: { id: "mml", url: "https://www.maanmittauslaitos.fi/en/rajapinnat/api-avaimen-ohje", how: "Same key as for the WMTS service." },
    attribution: MML, keyParam: ["maanmittauslaitos.fi", "api-key"],
    variants: [vector("Background map", "https://avoin-karttakuva.maanmittauslaitos.fi/vectortiles/stylejson/v20/taustakartta.json?TileMatrixSet=WGS84_Pseudo-Mercator&api-key={key}")] },
  { id: "kapsi", scope: "Finland", name: "Kapsi map tiles",
    terms: "No key. Credit the National Land Survey, dataset and date. No availability guarantee.", docs: "https://kartat.kapsi.fi/",
    attribution: MML + ' (CC BY 4.0), served by Kapsi',
    variants: [kapsi("Basic map", "peruskartta"), kapsi("Background map (zoom 8 and closer)", "taustakartta", { minZoom: 8 })] },
  { id: "mapant", scope: "Finland", name: "MapAnt",
    terms: "Free with attribution. Laser data from 2008 to 2016.", docs: "https://www.mapant.fi/about.php",
    attribution: '<a href="https://www.mapant.fi/">MapAnt</a>, data ' + MML,
    variants: [raster("Orienteering map", "https://wmts.mapant.fi/wmts_EPSG3857.php?z={z}&x={x}&y={y}", { maxNativeZoom: 17 })] },
  { id: "traficom", scope: "Finland", name: "Traficom nautical charts",
    terms: "CC BY 4.0. Not for navigation.", docs: "https://www.traficom.fi/en/transport-system/geoinformationsmaterial/interfaces",
    attribution: 'Source: Traficom (CC BY 4.0). Not for navigation.',
    variants: [raster("Nautical chart series", "https://julkinen.traficom.fi/rasteripalvelu/wmts?service=wmts&request=GetTile&version=1.0.0&layer=Traficom:Merikarttasarjat%20public&style=default&format=image/png&TILEMATRIXSET=WGS84_Pseudo-Mercator&TileMatrix=WGS84_Pseudo-Mercator:{z}&TileRow={y}&TileCol={x}", { minZoom: 5, maxNativeZoom: 15, bounds: [[59.68, 19.13], [65.84, 30.38]] })] },

  // ---------------- Helsinki ----------------
  { id: "helsinki", scope: "Helsinki", name: "City of Helsinki guide maps",
    terms: "CC BY 4.0, no key.", docs: "https://www.hel.fi/en/decision-making/information-on-helsinki/maps-and-geospatial-data/make-better-use-of-geospatial-data/open-geographic-data",
    attribution: HKI,
    variants: [wms("Metropolitan area", HELWMS, "avoindata:Opaskartta_PKS"), wms("Metropolitan, grayscale", HELWMS, "avoindata:Opaskartta_PKS_harmaa"),
               wms("Helsinki", HELWMS, "avoindata:Opaskartta_Helsinki"), wms("Helsinki, grayscale", HELWMS, "avoindata:Opaskartta_Helsinki_harmaa")] },
  { id: "hsl", scope: "Helsinki", name: "HSL background map",
    terms: "Free with registration. CC BY 4.0, may be rate limited.", docs: "https://digitransit.fi/en/developers/apis/4-map-api/background-map/",
    key: { id: "digitransit", url: "https://portal-api.digitransit.fi/", how: "Register, verify your email and create a subscription key." },
    attribution: '&copy; Digitransit ' + new Date().getFullYear() + ' ' + OSM,
    variants: ["hsl-map-256", "hsl-map-sv-256"].map(s => raster(s.includes("-sv") ? "Swedish" : "Finnish", `https://cdn.digitransit.fi/map/v3/${s}/{z}/{x}/{y}.png?digitransit-subscription-key={key}`)) },
];
