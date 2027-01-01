# Basemap index

An index of free and free-tier basemaps (global, Finland, Helsinki) for use in projects.
Most styles that work without an API key have a map snippet. All snippets show the same place, central Helsinki at zoom 13.
Click a snippet to open that style in the [live demo](https://felixrohrbach.github.io/project-basemaps/).

**Live tester:** https://felixrohrbach.github.io/project-basemaps/ (nothing to install, [how to use it](#live-tester))

Aerial and satellite layers are left out on purpose.

For a free start, use OpenFreeMap globally, National Land Survey tiles for Finland,
and HSL or City of Helsinki maps for Helsinki.

**No key needed:** [Global](#global) · [Finland](#finland) · [Helsinki](#helsinki)  
**Free key needed:** [Services that need a key](#services-that-need-a-key)

## How to use the addresses

- **Raster tiles:** use the address as the tile URL in Leaflet, OpenLayers, MapLibre or QGIS. `{z}`, `{x}` and `{y}` are filled in by the map library.
  `{r}` is Leaflet's placeholder for sharp screens: it becomes `@2x` or nothing. Remove it for other tools.
- **Vector style:** use the address as the `style` in MapLibre GL JS. It contains the tile, font and icon addresses.
- **WMS:** use the address and layer name in any WMS client, with `EPSG:3857` for web maps.

## Global

### OpenFreeMap

No request limits, commercial use allowed, no SLA. [Terms and docs](https://openfreemap.org/)

<table>
<tr>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=openfreemap&amp;v=0&amp;at=13/60.1699/24.9384"><img src="previews/openfreemap-liberty.webp" width="270" alt="OpenFreeMap, Liberty style, central Helsinki"></a><br>Liberty</td>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=openfreemap&amp;v=1&amp;at=13/60.1699/24.9384"><img src="previews/openfreemap-bright.webp" width="270" alt="OpenFreeMap, Bright style, central Helsinki"></a><br>Bright</td>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=openfreemap&amp;v=2&amp;at=13/60.1699/24.9384"><img src="previews/openfreemap-positron.webp" width="270" alt="OpenFreeMap, Positron style, central Helsinki"></a><br>Positron</td>
</tr>
<tr>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=openfreemap&amp;v=3&amp;at=13/60.1699/24.9384"><img src="previews/openfreemap-dark.webp" width="270" alt="OpenFreeMap, Dark style, central Helsinki"></a><br>Dark</td>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=openfreemap&amp;v=4&amp;at=13/60.1699/24.9384"><img src="previews/openfreemap-fiord.webp" width="270" alt="OpenFreeMap, Fiord style, central Helsinki"></a><br>Fiord</td>
</tr>
</table>

**Addresses** (vector style)

- Liberty: `https://tiles.openfreemap.org/styles/liberty`
- Bright: `https://tiles.openfreemap.org/styles/bright`
- Positron: `https://tiles.openfreemap.org/styles/positron`
- Dark: `https://tiles.openfreemap.org/styles/dark`
- Fiord: `https://tiles.openfreemap.org/styles/fiord`

<sub>OpenFreeMap &copy; OpenMapTiles &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors</sub>

### VersaTiles

Free public demo server without guarantees. [Terms and docs](https://docs.versatiles.org/guides/use_tiles_versatiles_org.html)

<table>
<tr>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=versatiles&amp;v=0&amp;at=13/60.1699/24.9384"><img src="previews/versatiles-colorful.webp" width="270" alt="VersaTiles, Colorful style, central Helsinki"></a><br>Colorful</td>
</tr>
</table>

**Addresses** (vector style)

- Colorful: `https://tiles.versatiles.org/assets/styles/colorful/style.json`

<sub>&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors</sub>

### Maptoolkit

Free for non-commercial and small business use. Logo and credit required. No print. [Terms and docs](https://www.maptoolkit.org/)

<table>
<tr>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=maptoolkit&amp;v=0&amp;at=13/60.1699/24.9384"><img src="previews/maptoolkit-winter.webp" width="270" alt="Maptoolkit, Winter style, central Helsinki"></a><br>Winter</td>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=maptoolkit&amp;v=1&amp;at=13/60.1699/24.9384"><img src="previews/maptoolkit-summer.webp" width="270" alt="Maptoolkit, Summer style, central Helsinki"></a><br>Summer</td>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=maptoolkit&amp;v=2&amp;at=13/60.1699/24.9384"><img src="previews/maptoolkit-light.webp" width="270" alt="Maptoolkit, Light style, central Helsinki"></a><br>Light</td>
</tr>
<tr>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=maptoolkit&amp;v=3&amp;at=13/60.1699/24.9384"><img src="previews/maptoolkit-hiking.webp" width="270" alt="Maptoolkit, Hiking style, central Helsinki"></a><br>Hiking</td>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=maptoolkit&amp;v=4&amp;at=13/60.1699/24.9384"><img src="previews/maptoolkit-cycling.webp" width="270" alt="Maptoolkit, Cycling style, central Helsinki"></a><br>Cycling</td>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=maptoolkit&amp;v=5&amp;at=13/60.1699/24.9384"><img src="previews/maptoolkit-dark.webp" width="270" alt="Maptoolkit, Dark style, central Helsinki"></a><br>Dark</td>
</tr>
<tr>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=maptoolkit&amp;v=6&amp;at=13/60.1699/24.9384"><img src="previews/maptoolkit-street.webp" width="270" alt="Maptoolkit, Street style, central Helsinki"></a><br>Street</td>
</tr>
</table>

**Addresses** (vector style)

- Winter: `https://styles.maptoolkit.org/winter.json`
- Summer: `https://styles.maptoolkit.org/summer.json`
- Light: `https://styles.maptoolkit.org/light.json`
- Hiking: `https://styles.maptoolkit.org/hiking.json`
- Cycling: `https://styles.maptoolkit.org/cycling.json`
- Dark: `https://styles.maptoolkit.org/dark.json`
- Street: `https://styles.maptoolkit.org/street.json`

<sub>&copy; <a href="https://www.maptoolkit.org/">Maptoolkit</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors</sub>

### CyclOSM

Donation funded. Check the usage policy before real use. [Terms and docs](https://www.cyclosm.org/)

<table>
<tr>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=cyclosm&amp;v=0&amp;at=13/60.1699/24.9384"><img src="previews/cyclosm-cyclosm.webp" width="270" alt="CyclOSM, CyclOSM style, central Helsinki"></a><br>CyclOSM</td>
</tr>
</table>

**Addresses** (raster tiles)

- CyclOSM: `https://a.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png` (up to zoom 19)

<sub>CyclOSM &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors</sub>

### OpenTopoMap

Free. Check the usage notes. [Terms and docs](https://opentopomap.org/about#faq)

<table>
<tr>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=opentopomap&amp;v=0&amp;at=13/60.1699/24.9384"><img src="previews/opentopomap-topographic.webp" width="270" alt="OpenTopoMap, Topographic style, central Helsinki"></a><br>Topographic</td>
</tr>
</table>

**Addresses** (raster tiles)

- Topographic: `https://a.tile.opentopomap.org/{z}/{x}/{y}.png` (up to zoom 17)

<sub>&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, SRTM | &copy; OpenTopoMap (CC-BY-SA)</sub>

### OSM standard tiles

Light use only. Needs a Referer (serve the page over http). No bulk or offline use. [Terms and docs](https://operations.osmfoundation.org/policies/tiles/)

<table>
<tr>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=osm&amp;v=0&amp;at=13/60.1699/24.9384"><img src="previews/osm-standard.webp" width="270" alt="OSM standard tiles, Standard style, central Helsinki"></a><br>Standard</td>
</tr>
</table>

**Addresses** (raster tiles)

- Standard: `https://tile.openstreetmap.org/{z}/{x}/{y}.png` (up to zoom 19)

<sub>&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors</sub>

### OpenStreetMap France

Donation funded. Check the usage policy before real use. [Terms and docs](https://www.openstreetmap.fr/fonds-de-carte/)

Open in the live tester: [Humanitarian (HOT)](https://felixrohrbach.github.io/project-basemaps/#p=osmfr&v=0&at=13/60.1699/24.9384) · [French style](https://felixrohrbach.github.io/project-basemaps/#p=osmfr&v=1&at=13/60.1699/24.9384)

**Addresses** (raster tiles)

- Humanitarian (HOT): `https://a.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png` (up to zoom 19)
- French style: `https://a.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png` (up to zoom 20)

<sub>&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, tiles by <a href="https://www.hotosm.org/">Humanitarian OpenStreetMap Team</a> and <a href="https://openstreetmap.fr/">OpenStreetMap France</a></sub>

### OpenStreetMap Germany

Donation funded. Commercial and high-traffic use restricted. [Terms and docs](https://www.openstreetmap.de/germanstyle.html)

Open in the live tester: [German style](https://felixrohrbach.github.io/project-basemaps/#p=osmde&v=0&at=13/60.1699/24.9384)

**Addresses** (raster tiles)

- German style: `https://tile.openstreetmap.de/{z}/{x}/{y}.png` (up to zoom 18)

<sub>&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors</sub>

### ÖPNVKarte

Public transport map. Donation funded, tiles CC BY-SA 2.0. Data is not updated regularly. [Terms and docs](https://wiki.openstreetmap.org/wiki/%C3%96pnvkarte)

Open in the live tester: [Public transport](https://felixrohrbach.github.io/project-basemaps/#p=opnvkarte&v=0&at=13/60.1699/24.9384)

**Addresses** (raster tiles)

- Public transport: `https://tileserver.memomaps.de/tilegen/{z}/{x}/{y}.png` (up to zoom 18)

<sub>Map <a href="https://memomaps.de/">memomaps.de</a> (CC BY-SA 2.0), data &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors</sub>

### Esri classic raster tiles

Most styles have not been updated since 2021. Check Esri's terms before real use. [Terms and docs](https://www.esri.com/arcgis-blog/products/arcgis-online/announcements/reminder-raster-basemaps-moved-to-mature-support)

Open in the live tester: [Topographic](https://felixrohrbach.github.io/project-basemaps/#p=esri&v=0&at=13/60.1699/24.9384) · [Streets](https://felixrohrbach.github.io/project-basemaps/#p=esri&v=1&at=13/60.1699/24.9384) · [Light Gray Canvas](https://felixrohrbach.github.io/project-basemaps/#p=esri&v=2&at=13/60.1699/24.9384) · [Dark Gray Canvas](https://felixrohrbach.github.io/project-basemaps/#p=esri&v=3&at=13/60.1699/24.9384) · [Ocean](https://felixrohrbach.github.io/project-basemaps/#p=esri&v=4&at=13/60.1699/24.9384) · [National Geographic](https://felixrohrbach.github.io/project-basemaps/#p=esri&v=5&at=13/60.1699/24.9384) · [Shaded relief](https://felixrohrbach.github.io/project-basemaps/#p=esri&v=6&at=13/60.1699/24.9384) · [Physical](https://felixrohrbach.github.io/project-basemaps/#p=esri&v=7&at=13/60.1699/24.9384)

**Addresses** (raster tiles, with the deepest zoom used here)

- Topographic: `https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}` (up to zoom 19)
- Streets: `https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}` (up to zoom 17)
- Light Gray Canvas: `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}` (up to zoom 16)
- Dark Gray Canvas: `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}` (up to zoom 16)
- Ocean: `https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}` (up to zoom 10)
- National Geographic: `https://server.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}` (up to zoom 12)
- Shaded relief: `https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}` (up to zoom 13)
- Physical: `https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}` (up to zoom 8)

<sub>Tiles &copy; <a href="https://www.esri.com/">Esri</a> and its data providers</sub>

### UN Clear Map

Overview map. Made for United Nations use, so check the map permissions first. [Terms and docs](https://www.un.org/geospatial/mapsgeo/webservices)

Open in the live tester: [Clear Map](https://felixrohrbach.github.io/project-basemaps/#p=unclear&v=0&at=6/60.1699/24.9384)

**Addresses** (raster tiles)

- Clear Map: `https://geoservices.un.org/arcgis/rest/services/ClearMap_WebTopo/MapServer/tile/{z}/{y}/{x}` (up to zoom 6)

<sub>Produced by <a href="https://www.un.org/geospatial/">United Nations Geospatial</a></sub>

## Finland

### Kapsi map tiles

No key. Credit the National Land Survey, dataset and date. No availability guarantee. [Terms and docs](https://kartat.kapsi.fi/)

<table>
<tr>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=kapsi&amp;v=0&amp;at=13/60.1699/24.9384"><img src="previews/kapsi-basic-map.webp" width="270" alt="Kapsi map tiles, Basic map style, central Helsinki"></a><br>Basic map</td>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=kapsi&amp;v=1&amp;at=13/60.1699/24.9384"><img src="previews/kapsi-background-map.webp" width="270" alt="Kapsi map tiles, Background map (zoom 8 and closer) style, central Helsinki"></a><br>Background map (zoom 8 and closer)</td>
</tr>
</table>

**Addresses** (WMS)

- Basic map: `https://tiles.kartat.kapsi.fi/peruskartta`, layer `peruskartta`, format `image/jpeg`
- Background map: `https://tiles.kartat.kapsi.fi/taustakartta`, layer `taustakartta`, format `image/jpeg` (from zoom 8)

<sub>&copy; National Land Survey of Finland (CC BY 4.0), served by Kapsi</sub>

### MapAnt

Free with attribution. Laser data from 2008 to 2016. [Terms and docs](https://www.mapant.fi/about.php)

<table>
<tr>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=mapant&amp;v=0&amp;at=13/60.1699/24.9384"><img src="previews/mapant-orienteering-map.webp" width="270" alt="MapAnt, Orienteering map style, central Helsinki"></a><br>Orienteering map</td>
</tr>
</table>

**Addresses** (raster tiles)

- Orienteering map: `https://wmts.mapant.fi/wmts_EPSG3857.php?z={z}&x={x}&y={y}` (up to zoom 17)

<sub><a href="https://www.mapant.fi/">MapAnt</a>, data &copy; National Land Survey of Finland</sub>

### Traficom nautical charts

CC BY 4.0. Not for navigation. [Terms and docs](https://www.traficom.fi/en/transport-system/geoinformationsmaterial/interfaces)

<table>
<tr>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=traficom&amp;v=0&amp;at=13/60.1699/24.9384"><img src="previews/traficom-nautical-chart-series.webp" width="270" alt="Traficom nautical charts, Nautical chart series style, central Helsinki"></a><br>Nautical chart series</td>
</tr>
</table>

**Addresses** (raster tiles)

- Nautical chart series: `https://julkinen.traficom.fi/rasteripalvelu/wmts?service=wmts&request=GetTile&version=1.0.0&layer=Traficom:Merikarttasarjat%20public&style=default&format=image/png&TILEMATRIXSET=WGS84_Pseudo-Mercator&TileMatrix=WGS84_Pseudo-Mercator:{z}&TileRow={y}&TileCol={x}` (zoom 5 to 15)

<sub>Source: Traficom (CC BY 4.0). Not for navigation.</sub>

### City of Turku map

Turku region only. License not confirmed, ask the city before real use. [Terms and docs](https://www.turku.fi/turku-tieto/kartat-ja-paikkatieto)

Open in the live tester: [Topographic map](https://felixrohrbach.github.io/project-basemaps/#p=turku&v=0&at=13/60.4518/22.2666)

**Addresses** (WMS)

- Topographic map: `https://turku.asiointi.fi/TeklaOGCWeb/WMS.ashx`, layer `Maastokartta`, format `image/png`

<sub>&copy; City of Turku</sub>

## Helsinki

### City of Helsinki guide maps

CC BY 4.0, no key. [Terms and docs](https://www.hel.fi/en/decision-making/information-on-helsinki/maps-and-geospatial-data/make-better-use-of-geospatial-data/open-geographic-data)

<table>
<tr>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=helsinki&amp;v=0&amp;at=13/60.1699/24.9384"><img src="previews/helsinki-metropolitan-area.webp" width="270" alt="City of Helsinki guide maps, Metropolitan area style, central Helsinki"></a><br>Metropolitan area</td>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=helsinki&amp;v=1&amp;at=13/60.1699/24.9384"><img src="previews/helsinki-metropolitan-grayscale.webp" width="270" alt="City of Helsinki guide maps, Metropolitan, grayscale style, central Helsinki"></a><br>Metropolitan, grayscale</td>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=helsinki&amp;v=2&amp;at=13/60.1699/24.9384"><img src="previews/helsinki-helsinki.webp" width="270" alt="City of Helsinki guide maps, Helsinki style, central Helsinki"></a><br>Helsinki</td>
</tr>
<tr>
<td align="center"><a href="https://felixrohrbach.github.io/project-basemaps/#p=helsinki&amp;v=3&amp;at=13/60.1699/24.9384"><img src="previews/helsinki-helsinki-grayscale.webp" width="270" alt="City of Helsinki guide maps, Helsinki, grayscale style, central Helsinki"></a><br>Helsinki, grayscale</td>
</tr>
</table>

**Addresses** (WMS)

- Metropolitan area: `https://kartta.hel.fi/ws/geoserver/avoindata/wms`, layer `avoindata:Opaskartta_PKS`, format `image/png`
- Metropolitan, grayscale: `https://kartta.hel.fi/ws/geoserver/avoindata/wms`, layer `avoindata:Opaskartta_PKS_harmaa`, format `image/png`
- Helsinki: `https://kartta.hel.fi/ws/geoserver/avoindata/wms`, layer `avoindata:Opaskartta_Helsinki`, format `image/png`
- Helsinki, grayscale: `https://kartta.hel.fi/ws/geoserver/avoindata/wms`, layer `avoindata:Opaskartta_Helsinki_harmaa`, format `image/png`

<sub>Data and maps &copy; City of Helsinki (CC BY 4.0)</sub>

## Services that need a key

These have no snippet yet, because their maps only load with a key. "See the styles" opens the provider's own page.

| Service | Area | Styles | Free use | Look | Key |
|---|---|---|---|---|---|
| [ArcGIS Location Platform](https://location.arcgis.com/pricing/) | Global | Navigation, Outdoor, Streets, OSM standard | 2 million basemap tiles or 1,000 sessions a month. | [See the styles](https://developers.arcgis.com/rest/basemap-styles/) | [Get one](https://location.arcgis.com/) |
| [CARTO](https://github.com/cartodb/basemap-styles) | Global | Voyager, Positron, Dark Matter | 5 million tiles a month non-commercial, 1 million commercial. | [See the styles](https://carto.com/basemaps) | [Get one](https://carto.com/basemaps/apikey/) |
| [Mapbox](https://www.mapbox.com/pricing) | Global | streets-v12, outdoors-v12, light-v11, dark-v11 | 750,000 raster tiles a month. | [See the styles](https://www.mapbox.com/maps) | [Get one](https://account.mapbox.com/access-tokens/) |
| [Stadia Maps](https://stadiamaps.com/pricing) | Global | alidade_smooth, alidade_smooth_dark, outdoors, osm_bright | 200,000 credits a month, non-commercial only. | [See the styles](https://docs.stadiamaps.com/themes/) | [Get one](https://client.stadiamaps.com/) |
| [Thunderforest](https://www.thunderforest.com/pricing/) | Global | OpenCycleMap, Outdoors, Landscape, Transport, Atlas | 150,000 tiles a month. | [See the styles](https://www.thunderforest.com/maps/) | [Get one](https://manage.thunderforest.com/) |
| [Geoapify](https://www.geoapify.com/free-maps-api/) | Global | osm-bright, positron, dark-matter, osm-carto | 3,000 credits a day. Commercial use allowed with attribution. | [See the styles](https://apidocs.geoapify.com/docs/maps/map-tiles/) | [Get one](https://myprojects.geoapify.com/) |
| [MapTiler](https://www.maptiler.com/cloud/pricing/) | Global | streets-v2, outdoor-v2, topo-v2, winter-v2 | 5,000 sessions and 100,000 requests a month, non-commercial. Logo required. | [See the styles](https://www.maptiler.com/maps/) | [Get one](https://cloud.maptiler.com/account/keys/) |
| [Jawg](https://www.jawg.io/en/pricing/) | Global | Streets, Terrain, Sunny, Dark | 25,000 map views a month, non-commercial. | [See the styles](https://www.jawg.io/en/maps/) | [Get one](https://www.jawg.io/lab/) |
| [Tracestrack](https://www.tracestrack.com/) | Global | Topo | 100,000 credits, non-commercial, raster only. | [See the styles](https://www.tracestrack.com/en/maps/) | [Get one](https://console.tracestrack.com/) |
| [Protomaps API](https://protomaps.com/api) | Global | light, dark, grayscale | Free for non-commercial use (soft limit about 1 million tiles a month). | [See the styles](https://docs.protomaps.com/basemaps/flavors) | [Get one](https://protomaps.com/api) |
| [Google Maps Platform](https://developers.google.com/maps/documentation/tile/overview) | Global | Roadmap | 100,000 2D tiles a month. Needs a billing account. | [See the styles](https://developers.google.com/maps/documentation/tile/roadmap) | [Get one](https://console.cloud.google.com/google/maps-apis/credentials) |
| [National Land Survey (WMTS)](https://www.maanmittauslaitos.fi/en/maps-and-spatial-data/datasets-and-interfaces/map-interface-services/map-image-service-wms-wmts-1) | Finland | Topographic, Background, Plain | Free key. Meant for testing and small-scale use. | [See the styles](https://asiointi.maanmittauslaitos.fi/karttapaikka/?lang=en) | [Get one](https://www.maanmittauslaitos.fi/en/rajapinnat/api-avaimen-ohje) |
| [National Land Survey (vector)](https://www.maanmittauslaitos.fi/en/maps-and-spatial-data/datasets-and-interfaces/map-interface-services/map-image-service-wms-wmts-2) | Finland | Background map | Free key, open data license. | [See the styles](https://asiointi.maanmittauslaitos.fi/karttapaikka/?lang=en) | [Get one](https://www.maanmittauslaitos.fi/en/rajapinnat/api-avaimen-ohje) |
| [HSL background map](https://digitransit.fi/en/developers/apis/4-map-api/background-map/) | Helsinki | Finnish, Swedish | Free with registration. CC BY 4.0, may be rate limited. | [See the styles](https://digitransit.fi/en/developers/apis/4-map-api/background-map/) | [Get one](https://portal-api.digitransit.fi/) |

### Addresses with a key

Replace `{key}` with your own key. These addresses have not been tested with a real key yet.

#### ArcGIS Location Platform

**Addresses** (vector style)

- Navigation: `https://basemapstyles-api.arcgis.com/arcgis/rest/services/styles/v2/styles/arcgis/navigation?token={key}`
- Outdoor: `https://basemapstyles-api.arcgis.com/arcgis/rest/services/styles/v2/styles/arcgis/outdoor?token={key}`
- Streets: `https://basemapstyles-api.arcgis.com/arcgis/rest/services/styles/v2/styles/arcgis/streets?token={key}`
- OSM standard: `https://basemapstyles-api.arcgis.com/arcgis/rest/services/styles/v2/styles/open/osm-style?token={key}`

#### CARTO

**Addresses** (raster tiles)

- Voyager: `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key={key}`
- Positron: `https://basemaps.cartocdn.com/rastertiles/light_all/{z}/{x}/{y}{r}.png?key={key}`
- Dark Matter: `https://basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}{r}.png?key={key}`

#### Mapbox

**Addresses** (raster tiles)

- streets-v12: `https://api.mapbox.com/styles/v1/mapbox/streets-v12/tiles/256/{z}/{x}/{y}{r}?access_token={key}`
- outdoors-v12: `https://api.mapbox.com/styles/v1/mapbox/outdoors-v12/tiles/256/{z}/{x}/{y}{r}?access_token={key}`
- light-v11: `https://api.mapbox.com/styles/v1/mapbox/light-v11/tiles/256/{z}/{x}/{y}{r}?access_token={key}`
- dark-v11: `https://api.mapbox.com/styles/v1/mapbox/dark-v11/tiles/256/{z}/{x}/{y}{r}?access_token={key}`

#### Stadia Maps

**Addresses** (vector style)

- alidade_smooth: `https://tiles.stadiamaps.com/styles/alidade_smooth.json?api_key={key}`
- alidade_smooth_dark: `https://tiles.stadiamaps.com/styles/alidade_smooth_dark.json?api_key={key}`
- outdoors: `https://tiles.stadiamaps.com/styles/outdoors.json?api_key={key}`
- osm_bright: `https://tiles.stadiamaps.com/styles/osm_bright.json?api_key={key}`

The tile requests need the key too: add `api_key={key}` to every request to `stadiamaps.com`.

#### Thunderforest

**Addresses** (raster tiles)

- OpenCycleMap: `https://tile.thunderforest.com/cycle/{z}/{x}/{y}{r}.png?apikey={key}`
- Outdoors: `https://tile.thunderforest.com/outdoors/{z}/{x}/{y}{r}.png?apikey={key}`
- Landscape: `https://tile.thunderforest.com/landscape/{z}/{x}/{y}{r}.png?apikey={key}`
- Transport: `https://tile.thunderforest.com/transport/{z}/{x}/{y}{r}.png?apikey={key}`
- Atlas: `https://tile.thunderforest.com/atlas/{z}/{x}/{y}{r}.png?apikey={key}`

#### Geoapify

**Addresses** (vector style)

- osm-bright: `https://maps.geoapify.com/v1/styles/osm-bright/style.json?apiKey={key}`
- positron: `https://maps.geoapify.com/v1/styles/positron/style.json?apiKey={key}`
- dark-matter: `https://maps.geoapify.com/v1/styles/dark-matter/style.json?apiKey={key}`
- osm-carto: `https://maps.geoapify.com/v1/styles/osm-carto/style.json?apiKey={key}`

#### MapTiler

**Addresses** (vector style)

- streets-v2: `https://api.maptiler.com/maps/streets-v2/style.json?key={key}`
- outdoor-v2: `https://api.maptiler.com/maps/outdoor-v2/style.json?key={key}`
- topo-v2: `https://api.maptiler.com/maps/topo-v2/style.json?key={key}`
- winter-v2: `https://api.maptiler.com/maps/winter-v2/style.json?key={key}`

#### Jawg

**Addresses** (raster tiles)

- Streets: `https://tile.jawg.io/jawg-streets/{z}/{x}/{y}{r}.png?access-token={key}`
- Terrain: `https://tile.jawg.io/jawg-terrain/{z}/{x}/{y}{r}.png?access-token={key}`
- Sunny: `https://tile.jawg.io/jawg-sunny/{z}/{x}/{y}{r}.png?access-token={key}`
- Dark: `https://tile.jawg.io/jawg-dark/{z}/{x}/{y}{r}.png?access-token={key}`

#### Tracestrack

**Addresses** (raster tiles)

- Topo: `https://tile.tracestrack.com/topo__/{z}/{x}/{y}.png?key={key}` (up to zoom 19)

#### Protomaps API

**Addresses** (vector style)

- light: `https://api.protomaps.com/styles/v5/light/en.json?key={key}`
- dark: `https://api.protomaps.com/styles/v5/dark/en.json?key={key}`
- grayscale: `https://api.protomaps.com/styles/v5/grayscale/en.json?key={key}`

#### Google Maps Platform

**Addresses** (raster tiles)

- Roadmap: `https://tile.googleapis.com/v1/2dtiles/{z}/{x}/{y}?session={session}&key={key}` (get `{session}` first with a POST to `https://tile.googleapis.com/v1/createSession?key={key}`)

#### National Land Survey (WMTS)

**Addresses** (raster tiles)

- Topographic: `https://avoin-karttakuva.maanmittauslaitos.fi/avoin/wmts/1.0.0/maastokartta/default/WGS84_Pseudo-Mercator/{z}/{y}/{x}.png?api-key={key}` (up to zoom 16)
- Background: `https://avoin-karttakuva.maanmittauslaitos.fi/avoin/wmts/1.0.0/taustakartta/default/WGS84_Pseudo-Mercator/{z}/{y}/{x}.png?api-key={key}` (up to zoom 16)
- Plain: `https://avoin-karttakuva.maanmittauslaitos.fi/avoin/wmts/1.0.0/selkokartta/default/WGS84_Pseudo-Mercator/{z}/{y}/{x}.png?api-key={key}` (up to zoom 16)

#### National Land Survey (vector)

**Addresses** (vector style)

- Background map: `https://avoin-karttakuva.maanmittauslaitos.fi/vectortiles/stylejson/v20/taustakartta.json?TileMatrixSet=WGS84_Pseudo-Mercator&api-key={key}`

The tile requests need the key too: add `api-key={key}` to every request to `maanmittauslaitos.fi`.

#### HSL background map

**Addresses** (raster tiles)

- Finnish: `https://cdn.digitransit.fi/map/v3/hsl-map-256/{z}/{x}/{y}.png?digitransit-subscription-key={key}`
- Swedish: `https://cdn.digitransit.fi/map/v3/hsl-map-sv-256/{z}/{x}/{y}.png?digitransit-subscription-key={key}`

## Live tester

Open **https://felixrohrbach.github.io/project-basemaps/** in any modern browser, on a computer or a phone. There is nothing to install.

1. Pick a provider from the list.
2. Choose a style from the menu above the map.
3. Move and zoom the map, or jump to Helsinki, Turku, Rovaniemi or Europe with the buttons.

The page address updates as you go, so you can copy it to share or bookmark the same provider, style and place.
For example, [OpenTopoMap over Rovaniemi](https://felixrohrbach.github.io/project-basemaps/#p=opentopomap&v=0&at=10/66.5000/25.7300).

### Run it locally

You only need this to change the code or test without the live page.
Serve this folder with `python -m http.server 8000` or `npx http-server -p 8000` and open http://localhost:8000.
Do not open `index.html` as a file: some providers refuse requests without a Referer.

### API keys in the tester

Pick a provider marked "needs key", follow the link to get a key, paste it and press "Save and reload".
The key is stored in your browser only (local storage). It is never written to this repository or to the page address.
On a public host, restrict each key to your page's address where the provider allows it.

## Update the snippets

```
node tools/previews.mjs
```

This needs Node 22 or later and Chrome or Edge. Add provider ids, such as `osm kapsi`, to update only those.
To add snippets for a service that needs a key, put the key in a local `.env` file, for example `KEY_THUNDERFOREST=...`.
Git ignores that file. Check first that the provider's terms allow stored map images.

## Status and caveats

- All providers without a key were tested with real tiles on 2026-12-14, or on 2027-01-01 for OpenStreetMap France, OpenStreetMap Germany, ÖPNVKarte, Esri classic, UN Clear Map and City of Turku. Those six were checked with single sample tiles and have no snippets yet. Providers that need a key have not been tested with a real key yet.
- Kapsi is loaded over WMS. Its Web Mercator XYZ tiles redirect to `kapsi-tiles.y2k.fi`, whose certificate did not match on 2026-12-14, so browsers reject them. Its background map has no data below zoom 8, so the demo does not zoom out further.
- Traficom charts cover the Finnish coast from zoom 5. Elsewhere the map stays empty.
- Some allowances come from third-party comparisons or search excerpts. Check the linked terms before relying on them.
- Mapbox requires its logo on real projects. This test page shows only the text credit for Mapbox.
- The snippets were taken in December 2026. The maps in them belong to the credited providers and keep their licenses.
