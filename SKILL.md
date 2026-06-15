# Arnavi Machines — Global Design System

> Quick reference. Full architecture in `PROJECT.md`.

## Colors (CSS Variables)
```css
--primary-blue: #0D47A1   /* Headers, CTA buttons */
--secondary-blue: #0A3D91 /* Button hover */
--blue: #1976D2            /* Links, accents */
--blue-bright: #42A5F5    /* Highlights */
--navy: #081521            /* Dark sections bg */
--gold: #FFC107            /* Accent, trust numbers */
--white: #FFFFFF
--off-white: #F8FAFC
--gray-100: #F1F5F9
--gray-600: #475569        /* Body text */
```

## Fonts (Google Fonts)
- **Headings**: `Montserrat` 700/800 — uppercase, tight tracking
- **Body**: `Inter` 400/500/600

## Theme
**Light background, blue accents.** Dark navy only for trust bar and footer.  
Do NOT revert to full dark mode.

## Component Patterns

### Machine Card
```html
<div class="machine-card animate-on-scroll">
  <div class="machine-card-img"> <!-- image + logo overlay --> </div>
  <div class="machine-card-content" onclick="openMachineModal('{id}')">
    <div class="machine-tags"> <!-- tag pills --> </div>
    <h3>{name}</h3>
    <p>{desc}</p>
    <!-- VIEW SPECS button + WhatsApp Us button -->
  </div>
</div>
```

### Brand Card (homepage)
```html
<div class="brand-card animate-on-scroll" onclick="location.href='Manufacturer/{BRAND}/index.html'">
  <img src="Manufacturer/{BRAND}/logo.png">
  <div class="brand-card-info">{tagline}</div>
</div>
```

### Animation
```css
/* Cards are visible by default (progressive enhancement) */
.animate-on-scroll { opacity: 1; transform: translateY(0); }

/* JS adds this to <body> after load, THEN cards animate in */
body.js-animations .animate-on-scroll { opacity: 0; transform: translateY(30px); }
body.js-animations .animate-on-scroll.visible { opacity: 1; transform: translateY(0); }
```

## File Responsibilities
| File | Purpose |
|------|---------|
| `index.html` | Homepage — style, content, inline script all in one file |
| `index.css` | Additional global CSS (not all styles; many are inline in index.html) |
| `css/brand-layouts.css` | Shared layout for all manufacturer brand pages |
| `css/modal-core.css` | Machine specs modal styling |
| `js/machines-core.js` | All JS: modal, grid builder, nav, animations |
| `js/machines-data.js` | Auto-generated from machines.json — DO NOT EDIT |
