# KIMLA Brand Reference

## Source Website
`https://kimla.pl/en/machines/` — all machine data scrapes from here.

## 11 Kimla Machines in DB

| DB ID | DB Name | kimla.pl URL slug | Pilot Status |
|-------|---------|-------------------|--------------|
| `laser` | Fiber Laser Cutter | `/machines/laser-fiber-cutter` | ✅ Complete (12 imgs, 39 specs) |
| `5axis` | 5-Axis CNC Milling | `/machines/5-axis-cnc-milling` | ⚠️ Stub |
| `waterjet` | StreamCut Waterjet | `/machines/waterjet-cutter` | ⚠️ Stub |
| `cutter` | High-Speed CNC Cutter | `/machines/cnc-cutter` | ⚠️ Stub |
| `large_area_milling` | Large Area Milling | `/machines/large-area-milling` | ⚠️ Stub |
| `multi_axis_cnc` | Multiple Axis Machining | `/machines/multi-axis-cnc` | ⚠️ Stub |
| `hsm_cnc` | HSM Linear Machining | `/machines/hsm-cnc` | ⚠️ Stub |
| `linear_tool_cnc` | Linear Tool Milling | `/machines/linear-tool-cnc` | ⚠️ Stub |
| `universal_cutter` | Universal Cutter | `/machines/universal-cutter` | ⚠️ Stub |
| `engraver` | High-Speed Engraver | `/machines/engraver` | ⚠️ Stub |
| `milling_router` | Milling Router | `/machines/milling-router` | ⚠️ Stub |

## Scraping Process (use `scrape_laser_v2.py` as template)

1. Fetch page: `requests.get('https://kimla.pl/en/machines/{slug}', headers=...)`
2. Save HTML to `tmp/{machine}_page.html`
3. Extract: `<article>` tags = configuration models, `<img src="/uploads/conf/...">` = thumbnails
4. Hero image pattern: `/uploads/machine_offers/p/{id}-{slug}.jpg`
5. Gallery images: `/uploads/gallery/{id}/...`
6. Send desc + specs HTML to Gemini for English translation + structuring
7. Download images to `Manufacturer/KIMLA/img/kimla_{machine_id}_*.jpg`
8. Update `machines.json` → run `build_db.py`

## Visual Identity
- **Blue**: `#0059B3` (Kimla Blue)
- **Font**: Barlow Condensed / Inter
- **USPs**: Linear Motor drives, Renishaw 1nm positioning, 6G acceleration, Gold Medal ITM
