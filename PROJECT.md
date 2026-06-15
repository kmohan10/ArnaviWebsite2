# Arnavi Machines — Master Project Reference

> **READ THIS FIRST** at the start of every session before opening any other file.  
> Last updated: 2026-05-26

---

## 1. Project Overview

**Client**: Arnavi Machines Pvt. Ltd., Bangalore  
**Role**: Exclusive Indian distributor for 7 European CNC manufacturers  
**Website**: `http://localhost:3000` (dev) → `https://www.arnavimachines.com` (prod)  
**Stack**: Pure HTML + CSS + Vanilla JS. No framework. No build step required.  
**Key contact**: +91 98860 99002 | info@arnavimachines.com

---

## 2. Folder Structure

```
d:\Krishna\Arnavi Machines\
├── index.html              # Homepage (3945 lines — do NOT read in full; use grep)
├── index.css               # Global CSS (14 KB)
├── index.js                # Minimal utility JS (1.3 KB)
├── js/
│   ├── machines-data.js    # AUTO-GENERATED — do not edit directly (~91 KB)
│   └── machines-core.js    # Modal, grid, nav engine (34 KB)
├── css/
│   ├── brand-layouts.css   # Shared manufacturer page layout (7 KB)
│   └── modal-core.css      # Modal styles (8 KB)
├── Manufacturer/
│   ├── KIMLA/              # index.html + img/ + 5 product subfolders + SKILL.md
│   ├── HOUFEK/             # index.html + product subfolders
│   ├── CASADEI_INDUSTRIA/  # index.html + product subfolders
│   ├── FIMAL/              # index.html
│   ├── ITALPRESSE/         # index.html
│   ├── PUTSCH_MENICONI/    # index.html
│   └── VITAP/              # index.html
├── project_management/
│   ├── machines.json       # MASTER DATABASE — source of truth (90 KB)
│   ├── build_db.py         # Compiles machines.json → js/machines-data.js
│   ├── scrape_laser_v2.py  # Download images for Kimla Fiber Laser
│   ├── audit_db.py         # Audit all 27 machines (images, specs, gallery)
│   └── [other scripts]
├── PROJECT.md              # THIS FILE
├── RULES.md                # Operational rules (read at session start)
├── SKILL.md                # Global design system
└── ROADMAP.md              # Feature roadmap & milestones
```

---

## 3. Data Architecture

**Single source of truth**: `project_management/machines.json`  
**Do NOT edit** `js/machines-data.js` directly.  
**After any change** to `machines.json`, run:
```
python project_management/build_db.py
```

### machines.json Schema
```json
{
  "machine_id": {
    "id": "string",
    "brand": "KIMLA|HOUFEK|CASADEI-INDUSTRIA|FIMAL",
    "label": "Full label with brand name",
    "name": "Short display name",
    "subtitle": "Brand · Tagline",
    "tags": ["tag1", "tag2", "tag3"],
    "desc": "1-2 sentence card description",
    "img": "img/filename.ext",          // relative to Manufacturer/BRAND/
    "gallery": ["img/a.jpg", ...],      // same relative base
    "overview": "Long paragraph text",
    "specs": [["Parameter", "Value"], ...],
    "features": [{"icon": "emoji", "title": "...", "desc": "..."}, ...]
  }
}
```

### Image Path Resolution
- `img/` paths are relative to `Manufacturer/{BRAND}/`
- Exception: CASADEI-INDUSTRIA → folder name `CASADEI_INDUSTRIA`
- `resolvePath(path, brand)` in `machines-core.js` handles root vs sub-page contexts

---

## 4. Machine Inventory (27 total — all images OK)

| ID | Brand | Name | Gallery | Specs | Status |
|----|-------|------|---------|-------|--------|
| `laser` | KIMLA | Fiber Laser Cutter | 12 | 39 | ✅ Pilot complete |
| `5axis` | KIMLA | 5-Axis CNC Milling | 2 | 14 | ✅ |
| `waterjet` | KIMLA | StreamCut Waterjet | 2 | 20 | ✅ |
| `cutter` | KIMLA | High-Speed CNC Cutter | 2 | 10 | ✅ |
| `large_area_milling` | KIMLA | Large Area Milling | 2 | 17 | ✅ |
| `multi_axis_cnc` | KIMLA | Multiple Axis Machining | 2 | 22 | ✅ |
| `hsm_cnc` | KIMLA | HSM Linear Machining | 2 | 23 | ✅ |
| `linear_tool_cnc` | KIMLA | Linear Tool Milling | 2 | 17 | ✅ |
| `universal_cutter` | KIMLA | Universal Cutter | 2 | 11 | ✅ |
| `engraver` | KIMLA | High-Speed Engraver | 2 | 14 | ✅ |
| `milling_router` | KIMLA | Milling Router | 2 | 18 | ✅ |
| `buldog9` | HOUFEK | Buldog 9 Wide Belt Sander | 1 | 6 | ⚠️ Stub |
| `titan` | HOUFEK | TITAN 5-Axis Gantry CNC | 1 | 6 | ⚠️ Stub |
| `maxx9` | HOUFEK | MAXX 9 Finishing Center | 1 | 6 | ⚠️ Stub |
| `promax` | HOUFEK | PROMAX Gantry CNC | 1 | 6 | ⚠️ Stub |
| `hb800` | HOUFEK | HB 800 Edge Sander | 1 | 6 | ⚠️ Stub |
| `crh` | CASADEI | CRH Copy Rounder | 1 | 6 | ⚠️ Stub |
| `e321` | CASADEI | E321 Automatic | 1 | 6 | ⚠️ Stub |
| `e350` | CASADEI | E350-5 Chain Feed | 1 | 6 | ⚠️ Stub |
| `e450` | CASADEI | E450 Performance | 1 | 6 | ⚠️ Stub |
| `e550f` | CASADEI | E550F CRF Full | 1 | 6 | ⚠️ Stub |
| `e550t` | CASADEI | E550T CRT Advance | 1 | 6 | ⚠️ Stub |
| `v320` | CASADEI | V320 Hot Air | 1 | 6 | ⚠️ Stub |
| `kronos` | CASADEI | Kronos 60.0 Heavy | 1 | 6 | ⚠️ Stub |
| `fimal_concept` | FIMAL | Concept 350 Pressure Beam Saw | 1 | 5 | ⚠️ Stub |
| `fimal_sliding` | FIMAL | S-Series Sliding Table Saw | 1 | 5 | ⚠️ Stub |
| `fimal_industrial` | FIMAL | Industrial Cutting Centers | 1 | 5 | ⚠️ Stub |

**✅ Pilot complete** = scraped from kimla.pl, real images, full specs  
**⚠️ Stub** = placeholder data, needs real images & specs from manufacturer website

---

## 5. Homepage Machine Grid

**MACHINE_LIST** (shown on homepage cards) — only 7 featured machines:
```js
const MACHINE_LIST = ['laser', '5axis', 'waterjet', 'cutter', 'buldog9', 'kronos', 'fimal_concept'];
```
Edit this array in `index.html` around line 3582 to change featured machines.

**Nav dropdown** machine links (index.html ~line 2948–2967):  
`laser`, `5axis`, `waterjet`, `milling_router`, `cutter`, `buldog9`, `kronos`, `fimal_concept`  
Plus direct links to: ITALPRESSE, PUTSCH_MENICONI, VITAP pages.

---

## 6. Key JavaScript Functions

All in `js/machines-core.js`:

| Function | Purpose |
|----------|---------|
| `buildMachineGrid()` | Renders homepage machine cards from MACHINE_LIST |
| `buildBrandMachineGrid(brand)` | Renders all machines for a brand (used on brand pages) |
| `openMachineModal(id, tab)` | Opens specs modal for a machine ID |
| `navScrollTo(id)` | Smooth scroll to section ID, or navigate to homepage#id from sub-pages |
| `resolvePath(path, brand)` | Resolves img paths whether on root or sub-page |
| `observeAnimations()` | IntersectionObserver for scroll-reveal animations |
| `injectModalHTML()` | Injects modal DOM on first call (auto-called on DOMContentLoaded) |

---

## 7. Known Issues & Fixes Applied

| Issue | Fix | Date |
|-------|-----|------|
| Brand cards invisible | `animate-on-scroll` now defaults to visible; `js-animations` class enables animation only after JS loads | 2026-05-25 |
| Nav logo crash | `showSection()` was undefined → replaced with `navScrollTo('hero')` | 2026-05-25 |
| Wrong machine IDs in MACHINE_LIST | Fixed to use actual DB keys | 2026-05-25 |
| Nav 'router' dropdown | Changed to `milling_router` (correct DB key) | 2026-05-25 |
| Gemini API timeout on scrape | Increased timeout to 90s in scrape_laser.py | 2026-05-25 |

---

## 8. Manufacturer Brand Pages

Each brand page at `Manufacturer/{BRAND}/index.html`:
- Loads `../../js/machines-data.js` and `../../js/machines-core.js`  
- Calls `buildBrandMachineGrid('BRAND')` on DOMContentLoaded  
- Uses `../../css/modal-core.css` and `../../css/brand-layouts.css`

| Brand | Folder | Status |
|-------|--------|--------|
| KIMLA | `Manufacturer/KIMLA/` | ✅ Full page with hero, machine grid |
| HOUFEK | `Manufacturer/HOUFEK/` | ✅ Page exists |
| CASADEI-INDUSTRIA | `Manufacturer/CASADEI_INDUSTRIA/` | ✅ Page exists |
| FIMAL | `Manufacturer/FIMAL/` | ✅ Page exists |
| ITALPRESSE | `Manufacturer/ITALPRESSE/` | ✅ Page exists |
| PUTSCH_MENICONI | `Manufacturer/PUTSCH_MENICONI/` | ✅ Page exists |
| VITAP | `Manufacturer/VITAP/` | ✅ Page exists |

---

## 9. Scraping Pipeline (Kimla Pilot)

For adding real data from kimla.pl to a machine:

1. **Fetch page HTML** → save to `tmp/{machine}_page.html`
2. **Run analysis** → `project_management/analyze_laser_html.py` (adapt for other machines)
3. **Run scraper** → `project_management/scrape_laser_v2.py` (adapt for other machines)
   - Downloads hero image, configuration images, gallery photos
   - Updates `project_management/machines.json`
4. **Rebuild JS** → `python project_management/build_db.py`
5. **Verify** → `http://localhost:3000`

**Source URL pattern**: `https://kimla.pl/en/machines/{machine-slug}`  
**Image base**: `https://www.kimla.pl`  
**Gemini model used**: `gemini-2.5-flash` (translation + structuring)  
**API key**: in `d:\Krishna\Arnavi Machines\.env` as `GEMINI_API_KEY`

### Kimla Machine URLs
| ID | URL Slug |
|----|---------|
| `laser` | `/machines/laser-fiber-cutter` |
| `5axis` | `/machines/5-axis-cnc-milling` |
| `waterjet` | `/machines/waterjet-cutter` |
| `cutter` | `/machines/cnc-cutter` |
| `large_area_milling` | `/machines/large-area-milling` |
| `multi_axis_cnc` | `/machines/multi-axis-cnc` |
| `hsm_cnc` | `/machines/hsm-cnc` |
| `linear_tool_cnc` | `/machines/linear-tool-cnc` |
| `universal_cutter` | `/machines/universal-cutter` |
| `engraver` | `/machines/engraver` |
| `milling_router` | `/machines/milling-router` |

---

## 10. Design System

**Colors** (CSS vars in `index.html` `<style>` block):
```css
--primary-blue: #0D47A1
--blue:         #1976D2
--blue-bright:  #42A5F5
--navy:         #081521
--gold:         #FFC107
--white:        #FFFFFF
--off-white:    #F8FAFC
```

**Fonts**: Montserrat (headings) + Inter (body) from Google Fonts  
**Theme**: Light background, blue accents (NOT dark mode)  
**Animation**: `animate-on-scroll` class → `.visible` added by IntersectionObserver  
**Progressive enhancement**: `body.js-animations` class added before animations activate

---

## 11. Next Work Items

### Priority: Complete Remaining Kimla Machines (10 left)
After `laser` pilot succeeded, apply same scraping pattern to:
- `5axis`, `waterjet`, `cutter` — already have basic data, need real photos
- 7 remaining: `large_area_milling`, `multi_axis_cnc`, `hsm_cnc`, `linear_tool_cnc`, `universal_cutter`, `engraver`, `milling_router`

### Priority: Enrich Stub Machines (HOUFEK, CASADEI, FIMAL)
- HOUFEK source: `houfek.cz/en` 
- CASADEI source: `casadei.com`
- FIMAL source: `fimal.it`

### Future Features
- Solution detail pages (Aerospace, Furniture, Signage verticals)
- Knowledge Zone / Articles section
- Firebase-based lead form (`.env` has Firebase config)
- Production deployment to `arnavimachines.com`
