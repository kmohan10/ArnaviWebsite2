# Skill: Arnavi Machines Design System & UI Architecture

This skill defines the technical and aesthetic standards for the Arnavi Machines codebase. Adhere to these rules to maintain consistency, preserve mobile responsiveness, and optimize token efficiency.

## 1. Aesthetic Context
- **Theme:** Ultra-premium industrial dark mode.
- **Backgrounds:** `#0B1C2D` (Primary Navy), `#000000` (Deep Black), `#1A1A1A` (Section Off-black).
- **Primary Accents:** 
  - Gold: `#E8A022` (CTAs and highlights)
  - Brand-specific: Kimla Red (`#E12B2A`), Houfek Orange (`#FF6B00`), Casadei Red (`#8B1A1A`).
- **Typography:** 
  - Headlines: `Barlow Condensed` (Heavy weights: 700-900).
  - Body: `Inter` or `Barlow`.
  - Contrast: Minimum 7:1 for all technical text.

## 2. Responsive Architecture (Critical)
Always implement these patterns for mobile (< 900px):

### Compact Header (Height Target < 120px)
- **Top Bar:** Arnavi Logo (Left), Mini-Manufacturer Logo (Right, Max-Height 30px).
- **Nav Row:** Navigation links in a single horizontal row below the logos.
- **Spacing:** Minimize vertical padding to `8px - 12px`.

### Content Stacking
- **Grids:** Force all 2-column and 3-column product grids into `grid-template-columns: 1fr`.
- **Spacing:** Scale lateral padding from 5% (desktop) to `20px` (mobile).

### Product Modal Optimization
- **Chrome Compaction:** Reduce modal header and CTA ribbon height.
- **CTA Ribbon (Bottom):** Fixed height ~100px. Padding: `10px 20px`. Gap: `10px`. 
- **Font Scaling:** Reduce heading fonts inside modals by `25-40%` on mobile.

## 3. Engineering Patterns

### Cache Control
- **Versioning:** Always append `?v=[MAJOR].[MINOR]` (e.g., `?v=1.2`) to the `modal-core.css` and `machines-core.js` links in HTML to bypass browser caching after UI changes.

### Code Organization
- **Repetition avoidance:** Extract redundant CSS from manufacturer sub-pages into global CSS files.
- **Data-Driven UI:** Use `MACHINES` object in `machines-core.js` for all product details and technical specs. Do not hardcode product data in HTML files.

## 4. Operational Guidelines for AI
- **Before Editing:** Read `SKILL.md` to ensure any new feature fits the existing aesthetic and responsive rules.
- **Token Efficiency:** Prefer modifying centralized JS logic over updating duplicate HTML/CSS across all 4 sub-pages.
- **UI Testing:** Always verify responsiveness using the browser agent at `375px` width before finalizing.

## 5. Future Optimizations & Roadmap

To ensure long-term scalability and token efficiency, the following optimizations are scheduled:

### CSS Consolidation
- **Goal:** Move repetitive brand-page CSS into a single `brand-core.css`.
- **Benefit:** Reduces page weight by 30-40% and simplifies global UI changes.

### HTML Templating
- **Goal:** Investigate a simple JS-based component system or templating engine for the brand sub-pages.
- **Benefit:** Removes HTML duplication across the 4 manufacturer pages, lowering the repository's token overhead.

### Global Logic Centralization
- **Goal:** Expand `js/machines-core.js` to handle brand-specific themes (colors, logos, seals) dynamically based on the current URL.
- **Benefit:** Centralizes all product and branding logic into one manageable engine.

### Resource Optimization
- **Goal:** Implement Lazy Loading for machine images and convert high-res assets to WebP format.
- **Benefit:** Improves performance scores and provides a faster experience on mobile.

## 6. Context & Token Management Rules

To maintain high performance and avoid context-window saturation, follow this usage matrix:

### File Usage Matrix
| File Tier | Content Type | Usage Frequency | Read Instruction |
| :--- | :--- | :--- | :--- |
| **Global Shell** | `index.html` | High | Read only relevant section IDs. |
| **Project Truth** | `SKILL.md` | Start of Session | Always read first to sync standards. |
| **Logic Engine** | `js/machines-core.js` | As Needed | Read only specific brand data nodes. |
| **Core Layouts** | `css/brand-layouts.css` | Rare | Assume established; read only for breakpoints. |
| **Brand Pages** | `kimla.html`, etc. | Targeted | Read top 150 lines only (CSS Overrides/Hero). |

### Rules for Efficient Context Usage
1. **The 150-Line Rule:** When editing manufacturer pages (Kimla, Houfek, etc.), only read the first 150 lines. The rest is standard product grid HTML which should only be touched via `machines-core.js` logic.
2. **Path Integrity:** Always use `assets/img/` prefix for new assets. Never leave loose images in the root.
3. **Modal Identification:** Machine IDs in `machines-core.js` MUST NOT include path prefixes (e.g., use `laser`, not `assets/img/laser`). Path prefixes are for the `img` and `gallery` properties only.
4. **CSS Priority:** 
   - Global structure -> `css/brand-layouts.css`
   - Modal specifics -> `css/modal-core.css`
   - Brand color overrides -> Inline `<style>` block in head (Max 50 lines).
5. **No Placeholders:** All demonstrated images must be generated or correctly referenced from `assets/img/`.

### AI Continuity Strategy (For Session Handoffs)
When ending a session, the following must be archived:
- **Major Architecture Changes:** Updated in `SKILL.md` Section 5 (Roadmap).
- **Asset Migration:** Verified and updated in Section 6.
- **Immediate Debt:** List active TARGET_CONTENT mismatches or broken IDs in the session summary.
