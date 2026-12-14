# Basemap tester

An inventory of free and free-tier basemaps (global, Finland, Helsinki) for use in projects, with a small page to try each one.

**Demo: https://felixrohrbach.github.io/project-basemaps/**

Aerial and satellite layers are left out on purpose.

For a free start, use OpenFreeMap globally, National Land Survey tiles for Finland,
and HSL or City of Helsinki maps for Helsinki.

## Run it locally

```
python -m http.server 8000
```

or, with Node:

```
npx http-server -p 8000
```

Then open http://localhost:8000. Do not open `index.html` as a file: some providers refuse requests without a Referer.
The page also works on any static host, such as GitHub Pages.

## API keys

Pick a provider marked "needs key", follow the link to get a key, paste it and press "Save and reload".
The key is stored in your browser only (local storage). It is never written to this repository or to the page address.
On a public host, restrict each key to your page's address where the provider allows it.

## Providers

### Global

| Provider | Styles in the demo | Free use | Key |
|---|---|---|---|
| [OpenFreeMap](https://openfreemap.org/) | Liberty, Bright, Positron, Dark, Fiord | No request limits, commercial use allowed, no SLA. | not needed |
| [VersaTiles](https://docs.versatiles.org/guides/use_tiles_versatiles_org.html) | Colorful | Free public demo server without guarantees. | not needed |
| [Maptoolkit](https://www.maptoolkit.org/) | Winter, Summer, Light, Hiking, Cycling, Dark, Street | Free for non-commercial and small business use. Logo and credit required. No print. | not needed |
| [CyclOSM](https://www.cyclosm.org/) | CyclOSM | Donation funded. Check the usage policy before real use. | not needed |
| [OpenTopoMap](https://opentopomap.org/about#faq) | Topographic | Free. Check the usage notes. | not needed |
| [OSM standard tiles](https://operations.osmfoundation.org/policies/tiles/) | Standard | Light use only. Needs a Referer (serve the page over http). No bulk or offline use. | not needed |
| [ArcGIS Location Platform](https://location.arcgis.com/pricing/) | Navigation, Outdoor, Streets, OSM standard | 2 million basemap tiles or 1,000 sessions a month. | [get one](https://location.arcgis.com/) |
| [CARTO](https://github.com/cartodb/basemap-styles) | Voyager, Positron, Dark Matter | 5 million tiles a month non-commercial, 1 million commercial. | [get one](https://carto.com/basemaps/apikey/) |
| [Mapbox](https://www.mapbox.com/pricing) | streets-v12, outdoors-v12, light-v11, dark-v11 | 750,000 raster tiles a month. | [get one](https://account.mapbox.com/access-tokens/) |
| [Stadia Maps](https://stadiamaps.com/pricing) | alidade_smooth, alidade_smooth_dark, outdoors, osm_bright | 200,000 credits a month, non-commercial only. | [get one](https://client.stadiamaps.com/) |
| [Thunderforest](https://www.thunderforest.com/pricing/) | OpenCycleMap, Outdoors, Landscape, Transport, Atlas | 150,000 tiles a month. | [get one](https://manage.thunderforest.com/) |
| [Geoapify](https://www.geoapify.com/free-maps-api/) | osm-bright, positron, dark-matter, osm-carto | 3,000 credits a day. Commercial use allowed with attribution. | [get one](https://myprojects.geoapify.com/) |
| [MapTiler](https://www.maptiler.com/cloud/pricing/) | streets-v2, outdoor-v2, topo-v2, winter-v2 | 5,000 sessions and 100,000 requests a month, non-commercial. Logo required. | [get one](https://cloud.maptiler.com/account/keys/) |
| [Jawg](https://www.jawg.io/en/pricing/) | Streets, Terrain, Sunny, Dark | 25,000 map views a month, non-commercial. | [get one](https://www.jawg.io/lab/) |
| [Tracestrack](https://www.tracestrack.com/) | Topo | 100,000 credits, non-commercial, raster only. | [get one](https://console.tracestrack.com/) |
| [Protomaps API](https://protomaps.com/api) | light, dark, grayscale | Free for non-commercial use (soft limit about 1 million tiles a month). | [get one](https://protomaps.com/api) |
| [Google Maps Platform](https://developers.google.com/maps/documentation/tile/overview) | Roadmap | 100,000 2D tiles a month. Needs a billing account. | [get one](https://console.cloud.google.com/google/maps-apis/credentials) |

### Finland

| Provider | Styles in the demo | Free use | Key |
|---|---|---|---|
| [National Land Survey (WMTS)](https://www.maanmittauslaitos.fi/en/maps-and-spatial-data/datasets-and-interfaces/map-interface-services/map-image-service-wms-wmts-1) | Topographic, Background, Plain | Free key. Meant for testing and small-scale use. | [get one](https://www.maanmittauslaitos.fi/en/rajapinnat/api-avaimen-ohje) |
| [National Land Survey (vector)](https://www.maanmittauslaitos.fi/en/maps-and-spatial-data/datasets-and-interfaces/map-interface-services/map-image-service-wms-wmts-2) | Background map | Free key, open data license. | [get one](https://www.maanmittauslaitos.fi/en/rajapinnat/api-avaimen-ohje) |
| [Kapsi map tiles](https://kartat.kapsi.fi/) | Basic map, Background map | No key. Credit the National Land Survey, dataset and date. No availability guarantee. | not needed |
| [MapAnt](https://www.mapant.fi/about.php) | Orienteering map | Free with attribution. Laser data from 2008 to 2016. | not needed |
| [Traficom nautical charts](https://www.traficom.fi/en/transport-system/geoinformationsmaterial/interfaces) | Nautical chart series | CC BY 4.0. Not for navigation. | not needed |

### Helsinki

| Provider | Styles in the demo | Free use | Key |
|---|---|---|---|
| [City of Helsinki guide maps](https://www.hel.fi/en/decision-making/information-on-helsinki/maps-and-geospatial-data/make-better-use-of-geospatial-data/open-geographic-data) | Metropolitan area, Metropolitan, grayscale, Helsinki, Helsinki, grayscale | CC BY 4.0, no key. | not needed |
| [HSL background map](https://digitransit.fi/en/developers/apis/4-map-api/background-map/) | Finnish, Swedish | Free with registration. CC BY 4.0, may be rate limited. | [get one](https://portal-api.digitransit.fi/) |

## Status and caveats

- All providers without a key were tested with real tiles around Helsinki on 2026-12-14. Providers that need a key have not been tested with a real key yet.
- Kapsi is loaded over WMS. Its Web Mercator XYZ tiles redirect to `kapsi-tiles.y2k.fi`, whose certificate did not match on 2026-12-14, so browsers reject them. Its background map has no data below zoom 8, so the demo does not zoom out further.
- Traficom charts cover the Finnish coast from zoom 5. Elsewhere the map stays empty.
- Some allowances come from third-party comparisons or search excerpts. Check the linked terms before relying on them.
- Mapbox requires its logo on real projects. This test page shows only the text credit for Mapbox.
