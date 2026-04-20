# Arnavi Machines - Design & Responsiveness Playbook

This document outlines the best practices and established patterns implemented across the Arnavi Machines website. Adherence to these principles ensures a premium, high-performance experience for users across all devices.

## 1. Mobile-First Responsiveness

### Compact Header Strategy (Mobile)
- **Target Height:** ~110px - 120px.
- **Logo Layout:** Arnavi Logo on the top-left, Manufacturer Logo on the top-right.
- **Partner Branding:** Hide text-heavy labels (e.g., "Authorized Indian Partner") on small screens. Keep only the manufacturer logo at a max-height of 30px.
- **Navigation:** Inline horizontal list below the logos to save vertical space.

### Vertical Stacking (Grid System)
- **Breakpoints:** Primary mobile breakpoint at `900px`.
- **Transitions:** Force 3-column or 2-column product grids into a single vertical column (`grid-template-columns: 1fr`).
- **Padding:** Scale lateral padding from 5% (desktop) to a fixed `20px` (mobile) to maximize product visualization.

### Overflow Prevention
- **Constraint:** Always apply `overflow-x: hidden` to `html` and `body`.
- **Technique:** Use `clamp()` or aggressive fixed pixel sizes for mobile typography to prevent long titles from breaking the screen width.

## 2. Modal Detail Experience

### Content Priority (Mobile Modal)
- **Chrome Compaction:** Modal headers and footers (CTA ribbons) should not exceed 25% of the viewport height combined.
- **Tab Optimization:** Use `white-space: nowrap` and `overflow-x: auto` for modal tabs to allow smooth horizontal swiping on mobile.
- **CTA Ribbon:** Keep the ribbon height under 60px on mobile by minimizing padding (`10px`) and gaps (`10px`).

## 3. Brand Identity Standards

### Typography
- **Headings:** `Barlow Condensed` (Barlow for sub-headings).
- **Body:** `Inter`.
- **Contrast:** Maintain high readability via `#FFFFFF` or `var(--text-grey)` on dark navy backgrounds (`#0B1C2D`).

### Color Palette Enforcement
- **Kimla Red:** `#e12b2a`
- **Houfek Orange:** `#e65100` / `#FF6B00`
- **Casadei Red:** `#8b1a1a`
- **Gold Accent:** `#e8a022`

## 4. Deployment & Performance

### Cache Control
- **Cache-Busting:** Any updates to core CSS files (`modal-core.css`, `brand-core.css`) must include a version bump in the HTML link (e.g., `?v=1.2`).

### Maintenance
- **CSS Extraction:** Shared styles must be moved to central CSS files rather than duplicated in inline `<style>` tags to ensure future ease of maintenance and token efficiency.

## 5. Future Optimizations & Roadmap

To ensure long-term scalability and token efficiency, the following optimizations are scheduled:

### CSS Consolidation
- **Goal:** Move repetitive brand-page CSS into a single `brand-core.css`.
- **Benefit:** Reduces page weight by 30-40% and simplifies global UI changes (like header/footer tweaks).

### HTML Templating
- **Goal:** Investigate 11ty, Vite, or a simple JS-based component system for the 4 brand sub-pages.
- **Benefit:** Removes HTML duplication across the Kimla, Houfek, Casadei, and Fimal pages, significantly lowering the repository's token overhead.

### Global Logic Centralization
- **Goal:** Expand `js/machines-core.js` to handle brand-specific themes (colors, logos, seals) dynamically based on the current URL.
- **Benefit:** Centralizes all product and branding logic into one manageable engine.

### Resource Optimization
- **Goal:** Implement Lazy Loading for machine images and convert high-res assets to WebP format.
- **Benefit:** Improves Lighthouse performance scores and provides a faster "time-to-interact" on mobile data.
