# ADR-006 — Map Provider: Leaflet.js + OpenStreetMap

**Status:** Accepted  
**Date:** 2026-05-15  
**Deciders:** Initial planning session

---

## Context

EcoMark is a map-first application. The choice of map library and tile provider determines cost, licensing constraints, and offline/self-hosting capability.

## Decision

**Leaflet.js** (frontend map library) + **OpenStreetMap tiles** (raster tile provider)

Default tile URL: `https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`

For self-hosters or production deployments expecting high traffic: recommend **tile.openstreetmap.fr** or a self-hosted tile server via **OpenMapTiles** or **Protomaps**.

## Rejected Alternatives

| Alternative | Reason rejected |
|-------------|----------------|
| Google Maps | Paid API at scale, proprietary, terms prohibit open source redistribution in some contexts |
| Mapbox | Requires API key, has usage-based pricing, not fully open source |
| MapLibre GL JS | Better than Leaflet for vector tiles and custom styling, but higher complexity; revisit for v0.2 |
| HERE Maps | Proprietary |

## Rationale

**Leaflet.js** is the most mature and widely-used open-source map library. It has excellent React integration via `react-leaflet`, a large plugin ecosystem (Leaflet.MarkerCluster for clustering, Leaflet.LocateControl for geolocation), and is significantly simpler than MapLibre GL for the raster-tile use case.

**OpenStreetMap tiles** are free for reasonable use (OSM tile usage policy: low-traffic projects only; high-traffic must self-host or use a commercial tile provider). For v0.0 and early v0.1 this is appropriate. The plan must include a note: if traffic exceeds OSM's fair-use policy, switch to a self-hosted tile server.

**OSM as data source:** OpenStreetMap shop location data (via Overpass API) is also used to seed the shop database. This dual use (tiles + data) makes OSM the natural primary geographic data source.

## Consequences

- react-leaflet v4+ is the React wrapper; it requires Leaflet CSS to be imported globally
- Leaflet.MarkerCluster handles clustering in the frontend (v0.1); ST_ClusterDBSCAN considered for v0.2 at scale
- Self-hosters running high-traffic instances must configure a tile provider via the `TILE_URL` env var
- The PostGIS point geometry uses WGS84 (EPSG:4326), which matches OSM and Leaflet's coordinate system natively
- For v0.2, evaluate switching to MapLibre GL + Protomaps for vector tiles and offline support
