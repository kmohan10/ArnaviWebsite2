# Arnavi Machines Design System & Project Guidelines

This document defines the architectural and design standards for the Arnavi Machines website, inspired by premium industrial and high-tech agency aesthetics.

## 1. Visual Identity & Aesthetics (Retailogy Inspired)

The design has shifted to a **Clean, Agency-Style High-Tech** aesthetic, inspired by Retailogy. It focuses on clarity, vibrant blue tones, and structured storytelling.

### Color Palette
- **Primary Blue**: `#1B5BA4` (Core brand blue for headings and accents)
- **Secondary Blue**: `#13447A` (Darker blue for footers and button hovers)
- **Soft Background**: `#F0F7FF` (Extremely light blue tint for section alternation)
- **Neutral White**: `#FFFFFF` (Main page background)
- **Text Primary**: `#2D2D2D` (Dark charcoal for body text)
- **Text Muted**: `#666666` (Subtle metadata)
- **Border**: `#EAEAEA` (Thin, clean separators)

### Typography
- **Headings**: `Inter` or `Montserrat`, Sans-serif. Bold, structured, not necessarily uppercase.
- **Body**: `Inter`, Sans-serif. 400-500 weight, 1.7 line-height.

### Design Elements (Retailogy Patterns)
- **Circular Stats**: Use circular progress/icon indicators for key metrics.
- **Timeline Layout**: Alternating vertical timeline for "History" or "Methodology" sections.
- **Solid Blue Blocks**: High-contrast mission sections with white text on a primary blue background.
- **Bullets**: Custom blue circular bullets for feature lists.
- **Buttons**: Sharp corners (4px radius), primary blue background, white text.

## 2. Core Components Structure

### A. Navigation
- Sticky header with glassmorphism effect.
- Arnavi Machines logo on the left.
- Centered links: Brands, Solutions, Service, About, Insights.
- "Get a Quote" as a high-visibility Action Blue button.

### B. High-Impact Hero Section
- Background: High-quality KIMLA Fiber Laser or 5-Axis CNC imagery.
- Foreground: Large, bold typography.
- Headline: "Precision. Innovation. European Excellence."
- Dual CTAs: "View Machine Catalog" and "Professional Service".

### C. Industrial Trust Bar (The "Big 5" Brands)
- Grayscale logos of: **KIMLA** (Poland), **CASADEI-INDUSTRIA** (Italy), **REMA**, **HOUFEK**, **TWINGO**.
- Highlight: "Authorized India Partner" tags for Kimla and Casadei.

### D. Industry Vertical Showcase
- Interactive blocks for:
    - **Sheet Metal Processing** (Lasers, Waterjets)
    - **Aerospace & Tech** (5-Axis Milling)
    - **Furniture & Wood** (Edge Banders, Panel Saws, Sanders)

### E. Global Service & Infrastructure
- Map/Visual representing resident engineers across India.
- Key Stats: 300+ Machines Support, 24/7 Remote Tech Support.

### F. Machine Series Catalog
- Filterable grid: Milling, Cutting, Woodworking.
- Clean cards with high-res PNG silhouettes and "View Specs" modals.

### G. Global Footer
- Light grey background (`#F8F9FA`) or Dark Charcoal (`#1A1D21`) for high contrast anchor.
- 4-column layout: Company, Services, Brand Partners, Newsletter.
- Social links: LinkedIn (Primary), Instagram, Facebook.

## 3. Technical Standards

- **Responsive Design**: Mobile-first approach. All desktop layouts must gracefully stack for tablet and mobile.
- **Performance**: Use compressed WebP images. Lazy load all assets below the fold.
- **Animation**: Use CSS transitions for all hover states. Implement `ScrollReveal` for section entry animations.
- **CSS Architecture**: Use `index.css` for global variables and `brand-layouts.css` for shared components.

## 4. Implementation Rules

1.  **Read RULES.md First**: At the start of every session or new machine-related task, read [RULES.md](file:///d:/Krishna/Arnavi%20Machines/Arnavi%20Website%20V2/RULES.md) to establish contextual boundaries.
2.  **No Placeholders**: Always use `generate_image` or high-quality assets.
3.  **KIMLA Focus**: Kimla is the flagship brand; its "Linear Drive Technology" should be a key technical callout.
4.  **Modern Formats**: Use Semantic HTML5 tags.
5.  **Accessibility**: Ensure contrast ratios meet WCAG AA standards.
