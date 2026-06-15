/* ============================================================
   CASADEI INDUSTRIA — Machine Data & Page Logic
   ============================================================ */

const MACHINES = [
  {
    id: 'v320',
    name: 'V320',
    categoryLabel: 'ENTRY LEVEL / PRE-GLUED EDGES',
    type: 'Pre-Glued Edge Bander',
    cardDescription: 'Efficient edgebanding using pre-glued edges — no glue pot required. Simple, fast setup and minimal maintenance for entry-level workshops.',
    glueSystem: 'Pre-Glued (No Glue Pot)',
    feedSpeed: '5 m/min',
    overview: 'The V320 is engineered for edgebanding using pre-glued edges, activating adhesive with a precision blower unit capable of temperatures between 20°C and 520°C. Without the complexity of a glue pot, setup is fast and maintenance is minimal. A toothed belt feed system and PLC control ensure repeatable, professional results — the perfect entry point into automated edgebanding.',
    specs: [
      ['Panel Thickness', '10–45 mm'],
      ['Edge Thickness', '0.4–2.0 mm'],
      ['Feed Speed', '5 m/min'],
      ['Min Panel Width', '110 mm'],
      ['Min Panel Length', '220 mm'],
      ['Working Table', '1,800 × 300 mm'],
      ['Blower Unit Power', '3,400 W (20°C–520°C)'],
      ['Flush Trimming Motor', '0.37 kW'],
      ['Total Installed Power', 'approx. 2 kW'],
      ['Machine Weight', 'ca. 236 kg'],
    ],
    features: [
      'Toothed belt panel feed system at 5 m/min',
      'Blower unit with electronic temperature control (20°C–520°C)',
      'Handwheel pressure unit with height adjustment',
      'Pneumatic edge cutting shears from coil',
      'Flush trimming with vertical disc copiers (Widia Ø75 Z4)',
      'PLC-controlled logic functioning',
      'Electronic temperature control display',
      'Front and rear trim for precise excess edge removal',
      'Full protection guard with ergonomic access',
    ]
  },
  {
    id: 'e321',
    name: 'E321',
    categoryLabel: 'ENTRY LEVEL / SMALL SHOPS',
    type: 'Compact Automatic Edgebander',
    cardDescription: 'The ultimate solution for high-quality edge banding in limited workspaces. PLC-controlled, easy to operate, and precise in 3 metres.',
    glueSystem: 'EVA Hot-Melt Glue Pot',
    feedSpeed: '7 m/min',
    overview: 'The E321 delivers professional-grade edgebanding in a remarkably compact footprint. Its toothed belt feed system ensures firm panel grip, while PLC-controlled logic and electronic glue temperature management produce consistent, high-quality results. Flush trimming with Widia cutterblocks handles the final finish. Designed for small shops that demand precision without the complexity.',
    specs: [
      ['Panel Thickness', '10–45 mm'],
      ['Edge Thickness', '0.4–2.0 mm'],
      ['Feed Speed', '7 m/min'],
      ['Min Panel Width', '110 mm'],
      ['Min Panel Length', '220 mm'],
      ['Working Table', '1,800 × 300 mm'],
      ['Heating Elements', '6 cartridges, approx. 1,490 W'],
      ['Flush Trimming Motor', '0.37 kW'],
      ['Cutterblocks', 'Ø75 mm Z4, 11,000 RPM'],
      ['Total Installed Power', 'approx. 2 kW'],
      ['Machine Weight', 'ca. 242 kg'],
    ],
    features: [
      'Toothed belt panel feed system with firm panel grip',
      'PLC-controlled logic functioning',
      'Electronic glue temperature control',
      'Flush trimming with vertical disc copiers',
      'Widia cutterblocks: Ø75 mm Z4 (radius 2mm / bevel)',
      'Pressure bar with handwheel adjustment',
      'Complete protection guard',
      'Easy ergonomic access design',
    ]
  },
  {
    id: 'crh',
    name: 'CRH',
    categoryLabel: 'FINISHING ACCESSORY / CORNER ROUNDING',
    type: 'Hydropneumatic Copy Rounder',
    cardDescription: 'Portable hydropneumatic copy rounder for perfect straight and shaped corners. Transportable unit with diamond tools for precise rounding on any edge-banded panel.',
    glueSystem: 'N/A',
    feedSpeed: 'N/A',
    overview: 'The CRH is a transportable hydropneumatic copy rounder that finishes straight or post-formed shaped corners after edgebanding. Using pneumatically driven diamond tools (R=1mm and R=2mm) and a 6-bar compressed air system, it trims corner profiles with consistent accuracy. Its portable design means it can be positioned alongside any edgebander on the shop floor.',
    specs: [
      ['Panel Thickness', '10–50 mm'],
      ['Edge Thickness to Trim', '0.4–3.0 mm'],
      ['Trimming Motor', '0.37 kW at 24,000 RPM'],
      ['Air Pressure Required', '6.5 Bar'],
      ['Cutterhead Shaft', 'Ø 6 mm'],
      ['Standard Radius Options', 'R = 1 mm, R = 2 mm (diamond tools)'],
      ['Dust Collection Outlet', 'Ø 100 mm'],
      ['Machine Weight', 'ca. 85 kg'],
      ['Dimensions (LxWxH)', '660 × 890 × 1,160 mm'],
    ],
    features: [
      'Hydropneumatic operation for consistent corner pressure',
      'Diamond tools as standard (R=1mm and R=2mm)',
      'Works on straight and post/soft-formed corners',
      'Transportable — positions alongside any edgebander',
      'Pneumatic trimming motor: 0.37 kW / 24,000 RPM',
      'Dust collection outlet Ø100 mm',
      '6.5 Bar compressed air operation',
    ]
  },
  {
    id: 'e350pm',
    name: 'E350 PM',
    categoryLabel: 'MID RANGE / EVA HOT-MELT',
    type: 'Chain Feed Edgebander with Pre-Milling',
    image: 'casadei_compact_edgebander_premium_1776623556387.png',
    cardDescription: 'Professional chain feeding and pre-milling for virtually invisible glue joints. Maximum finishing quality achievable in just 2.3 metres of floor space.',
    glueSystem: 'EVA Hot-Melt Glue Pot',
    feedSpeed: '7 m/min',
    overview: 'The E350 PM raises the edgebanding standard with a robust chain feeding system and dedicated pre-milling unit. Two 0.75 kW HF motors with diamond cutterblocks prepare the panel face for an invisible glue joint. An infrared lamp and motorised glue roller with integrated heating ensure optimal bonding conditions, delivering a finish that\'s hard to distinguish from solid wood.',
    specs: [
      ['Panel Thickness', '10–45 mm'],
      ['Edge Thickness (Coil)', '0.4–2.0 mm'],
      ['Max Coil Diameter', '800 mm'],
      ['Feed Speed', '7 m/min'],
      ['Min Panel Width', '95 mm'],
      ['Min Panel Length', '210 mm'],
      ['Pre-Milling Motors', '2 × 0.75 kW HF at 12,000 RPM'],
      ['Heating Elements', '6 cartridges, approx. 1,490 W'],
      ['Flush Trimming Motor', '0.37 kW'],
      ['Cutterblocks', 'Ø75 mm Z4, 11,000 RPM'],
      ['Machine Weight', 'ca. 420 kg'],
      ['Overall Dimensions', '232 × 283 × 70 cm'],
    ],
    features: [
      'Chain feeding system with non-slip rubber for firm grip',
      'Pre-milling unit: 2 HF motors with diamond cutterblocks for invisible glueing',
      '6 heating elements for uniform glue temperature',
      'Motorised glue spreading roller with integrated heating',
      'Infrared lamp for perfect glueing conditions',
      '3 free spaces for optional finishing units',
      'Optional: Mirror finishing, Edge scraper, Glue scraper, Buffing unit, LED light',
    ]
  },
  {
    id: 'e450',
    name: 'E450',
    categoryLabel: 'MID RANGE / INFERIOR GLUE POT',
    type: 'Inferior Glue Pot Edgebander',
    cardDescription: 'Inferior Teflon-coated glue pot with pre-milling and touchscreen control. Handles solid wood edges up to 5 mm — a versatile mid-range workhorse.',
    glueSystem: 'EVA Inferior Glue Pot (Teflon-coated)',
    feedSpeed: '7 m/min',
    overview: 'The E450 introduces an inferior Teflon-coated glue pot for improved adhesive management, paired with chain feeding and pre-milling with diamond tools. It handles both coil edges (up to 3 mm) and solid wood strips (up to 5 mm), making it exceptionally versatile. A 4″ colour touchscreen and the optional interchangeable "Flex" glue unit allow rapid changeover between glue types and edge materials.',
    specs: [
      ['Panel Thickness', '8–45 mm'],
      ['Edge Thickness (Coil)', '0.4–3.0 mm'],
      ['Edge Thickness (Solid Wood)', '0.4–5.0 mm'],
      ['Feed Speed', '7 m/min'],
      ['Min Panel Width', '95 mm'],
      ['Min Panel Length', '210 mm'],
      ['Pre-Milling Motors', '2 × 0.75 kW at 200 Hz / 12,000 RPM'],
      ['Glue Pot Heating', '1,490 W (6 cartridges)'],
      ['End Trimming Motor', '0.18 kW at 50 Hz'],
      ['Flush Trimming Motors', '2 × 0.22 kW at 200 Hz / 12,000 RPM'],
      ['Total Installed Power', 'approx. 5 kW'],
      ['Control', 'PLC with 4″ Colour Touchscreen'],
      ['Machine Weight', 'ca. 420 kg'],
      ['Overall Dimensions', '230 × 283 × 64 cm'],
    ],
    features: [
      'Inferior Teflon-coated glue pot for optimised adhesive flow',
      'Chain feeding system with firm grip at 7 m/min',
      'Pre-milling with diamond tools (Ø60mm H54mm)',
      '6 heating elements for uniform glue temperature',
      'Motorised glue roller with integrated heating',
      '2 free spaces for optional finishing units',
      'PLC control with 4″ colour touchscreen display',
      'Optional interchangeable glue unit "Flex" for rapid changeover',
      'Handles solid wood edges up to 5 mm',
    ]
  },
  {
    id: 'e550f',
    name: 'E550F',
    categoryLabel: 'PROFESSIONAL / HIGH-SPEED',
    type: 'Professional High-Speed Edgebander',
    cardDescription: 'High-speed 9 m/min professional edgebander with inferior EVA glue pot, diamond pre-milling, and 7″ touchscreen. Built for demanding production environments.',
    glueSystem: 'EVA Inferior Glue Pot',
    feedSpeed: '9 m/min',
    overview: 'The E550F steps up to 9 m/min for higher-throughput production, featuring a superior inferior EVA glue pot, diamond pre-milling, and precision flush trimming. A 7″ touchscreen (optional 10″) provides storable programs with graphical visualisation and scheduled maintenance reminders. Three free finishing unit spaces offer significant customisation. For shops demanding both speed and finish quality, the E550F is the natural choice.',
    specs: [
      ['Panel Thickness', '8–50 mm'],
      ['Edge Thickness (Coil)', '0.4–3.0 mm'],
      ['Edge Thickness (Strips)', '0.4–5.0 mm'],
      ['Feed Speed', '9 m/min'],
      ['Min Panel Width', '70 mm'],
      ['Min Panel Length', '110 mm'],
      ['Pre-Milling Motors', '2 × 0.75 kW at 200 Hz / 12,000 RPM'],
      ['Glue Pot Heating', '1,630 W (6 cartridges)'],
      ['End Trimming Motor', '0.22 kW at 200 Hz / 12,000 RPM'],
      ['Flush Trimming Motors', '2 × 0.37 kW at 200 Hz / 12,000 RPM'],
      ['Cutterblocks', 'Ø75 mm Z4 diamond, Ø16 mm hole'],
      ['Total Installed Power', '5 kW'],
      ['Control', '7″ Touchscreen (10″ optional)'],
      ['Machine Weight', 'ca. 520 kg'],
      ['Min Floor Space', '3.2 m'],
      ['Overall Dimensions', '261 × 312 × 65 cm'],
    ],
    features: [
      '9 m/min high-speed chain feed system',
      'Inferior EVA glue pot with 1,630 W heating (6 cartridges)',
      'Diamond pre-milling with 2 HF motors',
      'Diamond cutterblock as standard (Ø75 Z4)',
      '3 free spaces for optional finishing units',
      '7″ colour touchscreen with storable programs',
      'Scheduled maintenance reminder display',
      'Memoizable programs with graphical visualisation',
      'VR end trimming option',
    ]
  },
  {
    id: 'e550crf',
    name: 'E550 CRF',
    categoryLabel: 'PROFESSIONAL / CORNER ROUNDING',
    type: 'Professional Edgebander with Corner Rounding',
    cardDescription: 'The E550F with an integrated corner rounding unit — automatically rounds front and rear corners of straight, bevelled, and post-formed panels at 9 m/min.',
    glueSystem: 'EVA Inferior Glue Pot',
    feedSpeed: '9 m/min',
    overview: 'The E550 CRF combines the full capability of the E550F with an integrated corner rounding unit that automatically rounds front and rear corners on straight, bevelled, and post-formed panels. Eliminating the need for a separate CRH unit, it delivers complete edge finishing in a single pass. At 9 m/min and with diamond tooling throughout, it is the definitive choice for furniture manufacturers who require high-quality corner profiles at production speed.',
    specs: [
      ['Panel Thickness', '8–50 mm'],
      ['Edge Thickness (Coil)', '0.4–3.0 mm'],
      ['Edge Thickness (Strips)', '0.4–5.0 mm'],
      ['Feed Speed', '9 m/min'],
      ['Min Panel Width', '70 mm'],
      ['Min Panel Length', '110 mm'],
      ['Pre-Milling Motors', '2 × 0.75 kW at 200 Hz / 12,000 RPM'],
      ['Glue Pot Heating', '1,630 W (6 cartridges)'],
      ['Flush Trimming Motors', '2 × 0.37 kW at 200 Hz / 12,000 RPM'],
      ['Corner Rounding', 'Front & rear, straight / bevelled / post-formed'],
      ['Total Installed Power', '5 kW'],
      ['Control', '7″ Touchscreen (10″ optional)'],
      ['Machine Weight', 'ca. 625 kg'],
      ['Min Floor Space', '3.7 m'],
      ['Overall Dimensions', '311 × 362 × 65 cm'],
    ],
    features: [
      'Integrated corner rounding unit (front & rear corners)',
      'Processes straight, bevelled, and post-formed panels',
      'All E550F features retained at 9 m/min',
      'Diamond pre-milling with 2 HF motors',
      'Inferior EVA glue pot with 1,630 W heating',
      'Diamond cutterblock as standard',
      '3 free spaces for optional finishing units',
      '7″ touchscreen with storable programs',
      'Memoizable programs with graphical visualisation',
    ]
  },
  {
    id: 'e550t',
    name: 'E550T',
    categoryLabel: 'ADVANCED / EVA · PUR HYBRID',
    type: 'Hybrid EVA/PUR Edgebander',
    cardDescription: 'Revolutionary superior hybrid glue pot — uses both EVA and PUR adhesive in the same machine. Invisible joints, waterproof bonds, and a 4-day PUR stop without cleaning.',
    glueSystem: 'Superior EVA/PUR Hybrid Glue Pot',
    feedSpeed: '9 m/min',
    overview: 'The E550T is defined by its revolutionary superior hybrid glue pot — the first in the Casadei range to support both EVA and PUR adhesives within the same machine. PUR bonding delivers water-resistant, near-invisible joints even under high-temperature conditions. The machine can be stopped for up to 4 days with PUR loaded without requiring a cleaning cycle. An automatic glue drainage system enables adhesive type changeover in approximately 15 minutes.',
    specs: [
      ['Panel Thickness', '8–50 mm'],
      ['Edge Thickness (Coil)', '0.4–3.0 mm'],
      ['Edge Thickness (Strips)', '0.4–5.0 mm'],
      ['Feed Speed', '9 m/min'],
      ['Min Panel Width', '70 mm'],
      ['Min Panel Length', '110–210 mm (config dependent)'],
      ['Glue System', 'Superior EVA/PUR Hybrid Pot (1.4 kg granule capacity)'],
      ['Glue Pot Heating', '1,630 W (6 cartridges)'],
      ['Pre-Milling Motors', '2 × 0.75 kW at 200 Hz / 12,000 RPM'],
      ['Flush Trimming Motors', '2 × 0.37 kW at 200 Hz / 12,000 RPM'],
      ['Total Installed Power', '5 kW'],
      ['Control', '10″ Colour Touchscreen'],
      ['Machine Weight', 'ca. 520 kg'],
      ['Overall Dimensions', '261 × 314 × 64 cm'],
    ],
    features: [
      'Superior EVA/PUR hybrid glue pot — both adhesives in one machine',
      'PUR bonding: water-resistant, high-temperature invisible joints',
      'Stop up to 4 days with PUR loaded — no cleaning required',
      'Automatic glue drainage: adhesive type change in ~15 min',
      'Glue roller with integrated heating for uniform temperature',
      '1.4 kg granule manual loading capacity',
      'Automatic cleaning cycle of glue spreader roller',
      '10″ colour touchscreen with storable programs',
      'Scheduled maintenance reminders',
    ]
  },
  {
    id: 'kronos60',
    name: 'Kronos 60.0',
    categoryLabel: 'FLAGSHIP / INDUSTRIAL HIGH-VOLUME',
    type: 'Flagship Industrial Edgebander',
    image: 'casadei_industrial_edgebander_premium_1776623571453.png',
    cardDescription: 'The pinnacle of Casadei engineering. Double chain feed, 12 m/min, patented TRIA multi-functional unit, and EVA/PUR hybrid glue. Built for uninterrupted 24/7 production.',
    glueSystem: 'Superior EVA/PUR Hybrid Glue Pot',
    feedSpeed: '12 m/min',
    overview: 'The Kronos 60.0 represents the apex of Casadei\'s engineering capability. Its patented TRIA unit combines end trimming, flush trimming, and corner rounding into a single automatic multi-functional system — reading edge thickness automatically and adapting tooling without operator intervention. Double chain panel feeding prevents inter-panel collisions, an electronic pressure beam auto-adjusts to panel thickness changes, and the automatic cadencer eliminates human error in panel sequencing. At 12 m/min with a 969 kg all-steel construction, this is a machine built for uninterrupted industrial production.',
    specs: [
      ['Panel Thickness', '8–60 mm'],
      ['Edge Thickness (Coil)', '0.4–3.0 mm'],
      ['Feed Speed', '12 m/min (fastest in range)'],
      ['Min Panel Width', '70 mm'],
      ['Min Panel Length', '140 mm'],
      ['Glue System', 'Superior EVA/PUR Hybrid Pot'],
      ['Glue Pot Heating', '1,630 W (6 cartridges)'],
      ['Pre-Milling Motors', '2 × 1.1 kW at 200 Hz / 12,000 RPM'],
      ['Pre-Milling Tools', 'Diamond Ø80mm H64mm'],
      ['TRIA Unit', 'Patented: end trim + flush trim + corner rounding'],
      ['Total Installed Power', '5 kW'],
      ['Control', '10″ Colour Touchscreen with TRIA Interface'],
      ['Machine Weight', 'ca. 969 kg'],
      ['Min Floor Space', '3.6 m'],
      ['Overall Dimensions', '344 × 362 × 73 cm (H: 174 cm)'],
    ],
    features: [
      'Patented TRIA unit: end trimming + flush trimming + corner rounding in one',
      'Automatically reads edge thickness — adapts tooling without intervention',
      'Double chain panel feeding — eliminates inter-panel collisions',
      'Electronic pressure beam: auto-adjusts as panel thickness changes',
      'Automatic cadencer: prevents human error in panel sequencing',
      '1.1 kW pre-milling motors with diamond tools Ø80mm',
      'Superior EVA/PUR hybrid glue pot (same as E550T)',
      'Stop up to 4 days with PUR loaded — no cleaning required',
      '10″ touchscreen with TRIA multi-functional interface',
      'Optional: TRIA Nesting for perforated panels (patented)',
    ]
  },
];


/* ============================================================
   RENDER MACHINE CARDS
   ============================================================ */

function cardImageHTML(m) {
  if (m.image) {
    return `<img src="img/${m.image}" alt="${m.name} ${m.type}" loading="lazy">`;
  }
  return `
    <div class="card-img-placeholder">
      <span class="placeholder-model">${m.name}</span>
      <span class="placeholder-type">${m.type}</span>
    </div>`;
}

function renderCards() {
  const grid = document.getElementById('machines-grid');
  if (!grid) return;

  grid.innerHTML = MACHINES.map(m => `
    <article class="machine-card" data-id="${m.id}">
      <div class="card-image">
        ${cardImageHTML(m)}
        <div class="card-badge">${m.feedSpeed !== 'N/A' ? m.feedSpeed : 'Accessory'}</div>
      </div>
      <div class="card-accent-bar"></div>
      <div class="card-content">
        <p class="card-category">${m.categoryLabel}</p>
        <h3 class="card-name">${m.name}</h3>
        <p class="card-description">${m.cardDescription}</p>
        <button class="card-cta" data-id="${m.id}">VIEW TECHNICAL SPECIFICATIONS →</button>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.card-cta').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.id));
  });
}


/* ============================================================
   MODAL LOGIC
   ============================================================ */

function openModal(id) {
  const machine = MACHINES.find(m => m.id === id);
  if (!machine) return;

  populateModal(machine);

  const modal = document.getElementById('specModal');
  modal.classList.add('active');
  document.body.classList.add('modal-open');

  // Reset to Overview tab
  switchTab('overview');
}

function closeModal() {
  document.getElementById('specModal').classList.remove('active');
  document.body.classList.remove('modal-open');
}

function populateModal(m) {
  document.getElementById('modal-machine-name').textContent = m.name;
  document.getElementById('modal-machine-subtitle').textContent = `CASADEI · ${m.type.toUpperCase()}`;
  document.getElementById('modal-overview-text').textContent = m.overview;

  // Quick glance specs (shown in overview)
  const glanceRows = [
    ['Glue System', m.glueSystem],
    ['Feed Speed', m.feedSpeed],
    ...m.specs.slice(0, 5),
  ].filter(([, v]) => v && v !== 'N/A');
  document.getElementById('modal-glance-specs').innerHTML = glanceRows.map(([label, value]) => `
    <tr>
      <td class="spec-label">${label}</td>
      <td class="spec-value">${value}</td>
    </tr>
  `).join('');

  // Full specs table
  document.getElementById('modal-full-specs').innerHTML = m.specs.map(([label, value]) => `
    <tr>
      <td class="spec-label">${label}</td>
      <td class="spec-value">${value}</td>
    </tr>
  `).join('');

  // Features list
  document.getElementById('modal-features-list').innerHTML = m.features.map(f => `
    <li class="feature-item">
      <span class="feature-check">✓</span>
      <span>${f}</span>
    </li>
  `).join('');

  // Machine image or placeholder
  document.getElementById('modal-machine-img').innerHTML = m.image
    ? `<img src="img/${m.image}" alt="${m.name} ${m.type}">`
    : `<div class="modal-img-placeholder">
        <span class="placeholder-model">${m.name}</span>
        <span class="placeholder-type">${m.type}</span>
        <p class="placeholder-note">Machine imagery coming soon</p>
      </div>`;
}

function switchTab(tabName) {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.classList.toggle('active', panel.dataset.panel === tabName);
  });
}


/* ============================================================
   EVENT LISTENERS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  renderCards();

  // Close button
  document.getElementById('modal-close').addEventListener('click', closeModal);

  // Backdrop click
  document.getElementById('specModal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });

  // Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  // Tab switching
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => observer.observe(el));

  // Sticky header
  const header = document.querySelector('.casadei-header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  });
});
