# Influence image sources

All 35 influence photos are bundled here to avoid runtime dependence on external sites or image proxies. `sources.json` records original URLs, local paths, dimensions and the migration audit results (2026-12-14). All 34 remaining external URLs passed an image-download/decode check before migration; the earlier Hum proxy failure is described below. Existing photo choices and ordering are retained.

- `hum.webp`: existing Hum carousel photo, downloaded from https://www.northcoastcurrent.com/wp-content/uploads/2015/10/2015_10_beat_hum-900x661.jpg on 2026-12-14. Converted to WebP at its original 900 x 661 dimensions. Stored locally because the previous weserv image-proxy URL returned HTTP 404 while the original returned HTTP 200.
