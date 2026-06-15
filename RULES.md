# Arnavi Machines — Session Rules

## MANDATORY STARTUP (Every Session)

1. **Read `PROJECT.md`** — contains all architecture, machine inventory, known fixes, and next steps
2. Identify the task scope (specific machine? brand page? homepage? data pipeline?)
3. Only read files relevant to that scope — do NOT scan the full tree

## Efficiency Rules

- **Never read `index.html` in full** (3945 lines). Use `grep_search` to find specific line numbers, then `view_file` with `StartLine/EndLine`.
- **Never read `js/machines-data.js` directly** (91 KB auto-generated). Read `project_management/machines.json` instead (use targeted Python scripts).
- **Never read `js/machines-core.js` in full** unless changing core logic. Specific functions are documented in `PROJECT.md §6`.
- **For machine data**: run `python project_management/audit_db.py` to get a one-line summary of all 27 machines.
- **For image path questions**: run `python project_management/check_card_images.py`.
- **After any `machines.json` change**: always run `python project_management/build_db.py`.

## Scope Boundaries

| Task | Files to read |
|------|--------------|
| Homepage machine grid | `PROJECT.md` → grep `MACHINE_LIST` in `index.html` |
| Manufacturer brand page | `Manufacturer/{BRAND}/index.html` only |
| Add/update machine data | `project_management/machines.json` (targeted key) |
| Modal / specs display | `js/machines-core.js` lines 143–260 |
| CSS / styling | `index.css` or `css/brand-layouts.css` (targeted grep) |
| Scraping new machine | `project_management/scrape_laser_v2.py` as template |

## Design Constraints

- Theme: **Light background, blue accents** — do NOT revert to dark mode
- Colors: `--primary-blue: #0D47A1`, `--blue: #1976D2`, `--gold: #FFC107`
- Fonts: Montserrat (headings) + Inter (body)
- Machine images go in: `Manufacturer/{BRAND}/img/`
- Image naming: `{brand_lc}_{machine_id}_{descriptor}.{ext}`

## Current Pilot Status

**DONE**: `laser` (Kimla Fiber Laser) — scraped from kimla.pl, 12 gallery images, 39 specs  
**NEXT**: Apply same scraping pattern to remaining 10 Kimla machines  
**THEN**: HOUFEK, CASADEI, FIMAL enrichment from their respective websites
