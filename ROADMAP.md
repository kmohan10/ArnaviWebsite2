# Arnavi Machines — Development Roadmap

> See `PROJECT.md` for full architecture reference. This file tracks milestone status only.

## Completed ✅

- Homepage: hero, brand grid, machine finder, trust bar, contact form, AI chatbot
- 7 manufacturer brand pages (KIMLA, HOUFEK, CASADEI, FIMAL, ITALPRESSE, PUTSCH, VITAP)
- Machine modal system: overview, specs, gallery, features tabs
- WhatsApp CTA on every machine card
- Light theme (blue accents on white) across all pages
- Centralized data pipeline: `machines.json` → `build_db.py` → `machines-data.js`
- **Kimla Fiber Laser (pilot)**: scraped kimla.pl, 12 gallery images, 39 specs, translated from Polish
- Bug fixes: nav crash (`showSection` undefined), wrong machine IDs, invisible brand cards

## In Progress 🔄

- Remaining 10 Kimla machines: need real images + specs from kimla.pl
  - `5axis`, `waterjet`, `cutter`, `large_area_milling`, `multi_axis_cnc`, `hsm_cnc`, `linear_tool_cnc`, `universal_cutter`, `engraver`, `milling_router`

## Backlog 📋

### High Priority
- [ ] Scrape remaining 10 Kimla machines (use `scrape_laser_v2.py` as template)
- [ ] Enrich HOUFEK stubs (5 machines) from `houfek.cz/en`
- [ ] Enrich CASADEI stubs (7 machines) from `casadei.com`
- [ ] Enrich FIMAL stubs (3 machines) from `fimal.it`

### Medium Priority
- [ ] Solution detail pages (Aerospace, Furniture, Sheet Metal verticals)
- [ ] Knowledge Zone / Articles section with real content
- [ ] Firebase lead form integration (config already in `.env`)
- [ ] Mobile responsive polish pass

### Future
- [ ] Production deployment to `arnavimachines.com`
- [ ] Google Analytics / Search Console setup
- [ ] SEO: structured data per machine page
