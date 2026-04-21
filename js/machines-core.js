/**
 * Arnavi Machines - Unified Machine Database & Modal Engine
 * Contains all technical specifications, feature lists, and gallery metadata 
 * for the 'View Details' modal experience.
 */

/* ─── CENTRALIZED NAVIGATION ENGINE ─── */
function navScrollTo(id) {
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
        // Redirect to homepage with anchor if element not found (from sub-pages)
        window.location.href = 'index.html#' + id;
    }
}

function toggleMenu() {
    const nav = document.getElementById('nav-links');
    if (nav) nav.classList.toggle('open');
}

function closeMenu() {
    const nav = document.getElementById('nav-links');
    if (nav) nav.classList.remove('open');
}

const MACHINES = {
    // ─── KIMLA SERIES ───
    laser: {
        id: 'laser', brand: 'KIMLA', label: 'Kimla Fiber Laser Cutter',
        name: 'Fiber Laser Cutter',
        subtitle: 'Kimla · Sheet Metal Precision Cutting',
        tags: ['Sheet Metal', 'Aerospace', 'High Speed', 'Linear Drives'],
        badge: 'Flagship', badgeClass: 'premium',
        desc: 'The world\'s fastest fiber laser cutter with linear drives. Unprecedented dynamics via Renishaw absolute positioning (1nm resolution).',
        img: 'assets/img/kimla_fiber_laser_premium_1776623353498.png',
        gallery: [
            'assets/img/kimla_fiber_laser_premium_1776623353498.png'
        ],
        overview: 'Kimla Fiber Laser Cutters with linear drives deliver unprecedented cutting performance — combining extreme speeds and accelerations with 1nm Renishaw absolute position measurement. Perfect for aerospace sheet metal, precision fabrication, and turret punch replacement.',
        specs: [
            ['Laser Power', '2kW → 12kW'],
            ['Position Resolution', '1nm (Renishaw absolute)'],
            ['Drive System', 'Linear drives (no mechanical wear)'],
            ['Acceleration', 'Up to 6G'],
            ['Energy Efficiency', 'Up to 35%']
        ],
        features: [
            { icon: '⚡', title: 'Linear Drive Tech', desc: 'Maintains accuracy over tens of thousands of hours without ball-screw wear.' },
            { icon: '📏', title: '1nm Renishaw Positioning', desc: 'Absolute position measurement ensures every cut is placed exactly where programmed.' }
        ]
    },
    '5axis': {
        id: '5axis', brand: 'KIMLA', label: 'Kimla 5-Axis CNC Milling Machine',
        name: '5-Axis CNC Milling',
        subtitle: 'Kimla · Aerospace & Complex Machining',
        tags: ['Aerospace', 'Moulds', 'Composites', 'Large Format'],
        badge: 'Aerospace', badgeClass: 'premium',
        desc: 'Simultaneous 5-axis interpolation for large-size casting, thermoforming and laminate moulds. Harmonic Drive gears.',
        img: 'assets/img/kimla_5axis_cnc_premium_1776623368822.png',
        gallery: [
            'assets/img/kimla_5axis_cnc_premium_1776623368822.png'
        ],
        overview: 'Kimla 5-Axis CNC Milling Machines are built for demanding applications like casting moulds, aerospace structures, and trimming of thermoformed parts. Proprietary Dynamic Vector Analysis control system.',
        specs: [
            ['A-Axis Range', '±130°'],
            ['C-Axis Range', '±213°'],
            ['Z-Axis Range', 'Up to 2000mm'],
            ['Milling Head', 'Harmonic Drive (Backlash-free)'],
            ['Spindle Speed', 'Up to 50,000 rpm']
        ],
        features: [
            { icon: '⚙️', title: 'Harmonic Drive Head', desc: 'Backlash-free gears ensure high stiffness and dynamics in 5 axes simultaneously.' },
            { icon: '🧠', title: 'Dynamic Vector Analysis', desc: 'Maintains feed rate through complex paths without slowing at direction changes.' }
        ]
    },
    waterjet: {
        id: 'waterjet', brand: 'KIMLA', label: 'Kimla Waterjet Cutter',
        name: 'Waterjet Cutter',
        subtitle: 'Kimla StreamCut · Universal Cold-Cut',
        tags: ['Stone', 'Glass', 'Metal', '5-Axis Option'],
        desc: 'Cold-cut any material — stone, glass, ceramics, metal, composites — with no heat-affected zone.',
        img: 'assets/img/kimla_waterjet_premium_1776623385078.png',
        gallery: ['assets/img/kimla_waterjet_premium_1776623385078.png'],
        overview: 'Kimla StreamCut waterjets combine universal cutting versatility with Kimla\'s signature precision. The Accustream 50HP pump offers the industry\'s lowest maintenance cost.',
        specs: [
            ['Pump', 'Accustream 50HP (USA)'],
            ['Max Pressure', '4150 bar'],
            ['Maintenance Cost', '~$1.25/hour'],
            ['Positioning Resolution', '0.001mm'],
            ['Bath Construction', 'Hot-dip galvanised']
        ],
        features: [
            { icon: '❄️', title: 'No Heat Zone', desc: 'Cold-cut process prevents thermal distortion in sensitive materials.' },
            { icon: '🔧', title: 'Low-Cost Pump', desc: 'Symmetrical seals and larger cylinder walls reduce maintenance by 70%.' }
        ]
    },
    router: {
        id: 'router', brand: 'KIMLA', label: 'Kimla Industrial CNC Router',
        name: 'Industrial CNC Router',
        subtitle: 'Kimla · Large Format Machining',
        tags: ['Wood', 'Composites', 'Aluminium'],
        desc: 'High-performance large-format center. 3+ axis platform for furniture, signage, and non-ferrous metals.',
        img: 'https://www.arnavimachines.com/assets/img/products/industrial-cnc-milling-plotters.jpeg',
        gallery: ['https://www.arnavimachines.com/assets/img/products/industrial-cnc-milling-plotters.jpeg'],
        overview: 'A modular, high-speed platform designed for expansion. Used in wood furniture manufacturing, composites, and aluminium profiles.',
        specs: [
            ['Axes', '3-axis standard (upgradeable)'],
            ['Control System', 'Real-time digital servo'],
            ['Tool Change', 'Linear or Carousel ATC'],
            ['Working Formats', 'Custom available']
        ],
        features: [
            { icon: '🔩', title: 'Modular Design', desc: 'Start with 3-axis and upgrade to drilling aggregates or tool changers as needed.' },
            { icon: '⚡', title: 'High-Speed Servos', desc: 'Ensures smooth toolpaths even at high feed rates for superior surface quality.' }
        ]
    },
    cutter: {
        id: 'cutter', brand: 'KIMLA', label: 'Kimla CNC Cutter',
        name: 'CNC Cutter',
        subtitle: 'Kimla · Soft Material Precision',
        tags: ['Foam', 'Fabric', 'Leather', 'Composites'],
        badge: 'World First', badgeClass: 'premium',
        desc: 'World\'s first serially produced cutter on linear drives. Multi-material processing up to 1.7m/s.',
        img: 'https://www.arnavimachines.com/assets/img/products/Cutter-CNC%202.jpeg',
        gallery: ['https://www.arnavimachines.com/assets/img/products/Cutter-CNC%202.jpeg'],
        overview: 'Interchangeable cutting heads handle oscillating knife, drag knife, creasing, and routing operations on a single machine. Fastest in its class.',
        specs: [
            ['Max Feed Rate', '1.7 m/s'],
            ['Drive System', 'Linear drives'],
            ['Tools', 'Oscillating/Drag knife, Router'],
            ['Vision System', 'Camera marker recognition']
        ],
        features: [
            { icon: '🏆', title: 'Linear Drive Dynamics', desc: '3-5x productivity improvement over conventional ball-screw cutters.' },
            { icon: '👁️', title: 'Vision Print-Cut', desc: 'Automatic marker recognition for precise cutting of printed fabrics.' }
        ]
    },

    // ─── HOUFEK SERIES ───
    houfek_buldog5: {
        id: 'houfek_buldog5', brand: 'HOUFEK', label: 'Houfek Buldog 5 Wide Belt Sander',
        name: 'Buldog 5 Wide Belt Sander',
        subtitle: 'Houfek · Surface Calibration & Finishing',
        tags: ['Wood', 'MDF', 'Industrial Sanding'],
        desc: 'Heavy-duty industrial calibrating and sanding machine. Optoelectronic belt tracking and pneumatic tensioning.',
        img: 'assets/img/houfek_wide_belt_sander_premium_1776623455272.png',
        gallery: ['assets/img/houfek_wide_belt_sander_premium_1776623455272.png'],
        overview: 'The Buldog 5 is engineered for high-throughput production lines. It combines massive steel construction with electronic precision to deliver consistent Ra surface quality.',
        specs: [
            ['Working Width', '630 | 910 | 1100 | 1300 mm'],
            ['Main Motor', '11kW (15HP) std'],
            ['Workpiece Height', '3 - 160 mm'],
            ['Feed Speed', '3 - 15 m/min (variable)'],
            ['Belt Tension', 'Pneumatic']
        ],
        features: [
            { icon: '👁️', title: 'Optoelectronic Tracking', desc: 'Real-time infrared sensors ensure the sanding belt stays perfectly centered.' },
            { icon: '📟', title: 'Electronic Desk Positioning', desc: 'Quick, digital setup for precise workpiece thickness.' }
        ]
    },
    houfek_maxx5: {
        id: 'houfek_maxx5', brand: 'HOUFEK', label: 'Houfek MAXX 5-Axis CNC Milling Machine',
        name: 'MAXX 5-Axis CNC Center',
        subtitle: 'Houfek · Large Format CNC Precision',
        tags: ['CNC Milling', 'Wood', 'Composites'],
        desc: 'Advanced 5-axis machining center for complex 3D shapes. Rigid gantry design for high-accuracy industrial output.',
        img: 'assets/img/houfek_maxx5_cnc_premium_1776623471982.png',
        gallery: ['assets/img/houfek_maxx5_cnc_premium_1776623471982.png'],
        overview: 'The MAXX represents Houfek\'s top-tier CNC capability. Designed for high-end furniture manufacturing, casting moulds, and composite trimming with simultaneous 5-axis motion.',
        specs: [
            ['Axes', '5-Axis Simultaneous'],
            ['X-Axis Travel', 'Up to 6000mm'],
            ['Z-Axis Travel', 'Up to 1200mm'],
            ['Spindle', 'High-speed HSK-63F option'],
            ['Tool Changer', '12-24 stations']
        ],
        features: [
            { icon: '📐', title: 'Massive Rigid Frame', desc: 'Eliminates vibration during high-speed 5-axis interpolation.' },
            { icon: '⚙️', title: 'Precision Gears', desc: 'High-torque axis drives for machining both soft and hard materials.' }
        ]
    },
    houfek_pb: {
        id: 'houfek_pb', brand: 'HOUFEK', label: 'Houfek PB Oscillating Belt Sander',
        name: 'PB Oscillating Belt Sander',
        subtitle: 'Houfek · Edge Solutions',
        tags: ['Edge Sanding', 'Oscillation', 'Czech Republic'],
        desc: 'Professional edge sanding solution with oscillating mechanism for high-grade surface finish on complex geometries.',
        img: 'assets/img/houfek_oscillating_sander_premium_1776623486769.png',
        gallery: ['assets/img/houfek_oscillating_sander_premium_1776623486769.png'],
        overview: 'The PB Series is designed for precise edge sanding of solid wood and veneered parts. The oscillating mechanism ensures an even wear on the sanding belt and a superior finish on the workpiece.',
        specs: [
            ['Belt Width', '150 | 200 mm'],
            ['Belt Speed', '18 m/s'],
            ['Oscillation Stroke', '20 mm'],
            ['Table Tilting', '0 - 45°'],
            ['Motor Power', '3kW (4HP)']
        ],
        features: [
            { icon: '↔️', title: 'Active Oscillation', desc: 'Mechanical oscillation prevents belt overheating and ensures a flawless finish.' },
            { icon: '📐', title: 'Multi-Angle Table', desc: 'Precision tilting mechanism for beveled edge processing at any index.' }
        ]
    },

    // ─── CASADEI-INDUSTRIA SERIES ───
    casadei_compact: {
        id: 'casadei_compact', brand: 'CASADEI-INDUSTRIA', label: 'Casadei E550 CompactEdge',
        name: 'CompactEdge E550',
        subtitle: 'Casadei · Premium Italian Edgebanding',
        tags: ['Edgebanding', 'Italian', 'Space-Saving'],
        desc: 'Industrial automation in a 3.7m footprint. Integrated pre-milling and corner rounding stages.',
        img: 'assets/img/casadei_compact_edgebander_premium_1776623556387.png',
        gallery: ['assets/img/casadei_compact_edgebander_premium_1776623556387.png'],
        overview: 'The E550 is designed for manufacturers who refuse to compromise quality for floor space. It includes heavy-duty pre-milling diamond tools for a perfect glue line.',
        specs: [
            ['Panel Thickness', '8 - 50 mm'],
            ['Edge Material', '0.4 - 3.0 mm (coils)'],
            ['Feed Speed', '9 m/min'],
            ['Touch Screen', 'Logic Control 7" Color'],
            ['Units', 'Pre-milling, End-trim, Fine-trim, Corner-round']
        ],
        features: [
            { icon: '💎', title: 'Diamond Pre-Milling', desc: 'Two counter-rotating tools ensure a splinter-free edge before gluing.' },
            { icon: '🔄', title: 'Corner Rounding Unit', desc: 'Achieves a complete professional finish on front and rear panel corners.' }
        ]
    },
    casadei_industrial: {
        id: 'casadei_industrial', brand: 'CASADEI-INDUSTRIA', label: 'Casadei ALA Series Industrial',
        name: 'ALA Series Industrial',
        subtitle: 'Casadei · High-Volume Edgebanding',
        tags: ['Edgebanding', 'Mass Production', 'Industrial'],
        desc: 'Built for 24/7 manufacturing cycles. Extreme feed speeds and heavy-duty milling units.',
        img: 'assets/img/casadei_industrial_edgebander_premium_1776623571453.png',
        gallery: ['assets/img/casadei_industrial_edgebander_premium_1776623571453.png'],
        overview: 'The ALA Series represents Casadei\'s response to the demands of mass production. It features modular configurations to handle multiple finishing units and glue systems (EVA/PUR).',
        specs: [
            ['Feed Speed', 'Up to 18 m/min'],
            ['Panel Thickness', 'Up to 60 mm'],
            ['Glue System', 'Teflon-coated pot (EVA/PUR)'],
            ['Control', 'PLC with 10" Touch Interface'],
            ['Construction', 'Mono-block steel frame']
        ],
        features: [
            { icon: '⚡', title: 'High-Speed Feed', desc: 'Optimized for high-volume furniture production lines.' },
            { icon: '🍯', title: 'Multi-Glue Option', desc: 'Quick-change glue pots for seamless switching between standard and moisture-resistant adhesives.' }
        ]
    },

    // ─── FIMAL SERIES ───
    fimal_concept: {
        id: 'fimal_concept', brand: 'FIMAL', label: 'Fimal Concept 350',
        name: 'Concept 350 Pressure Beam Saw',
        subtitle: 'Fimal · Concept · Cutting Efficiency',
        tags: ['Panel Cutting', 'Italian', 'Efficiency'],
        badge: 'Unique', badgeClass: 'premium',
        desc: 'Hybrid technology combining the precision of a beam saw with the flexibility of a sliding saw. 50% space saving.',
        img: 'assets/img/fimal_concept350_premium_1776623654188.png',
        gallery: ['assets/img/fimal_concept350_premium_1776623654188.png'],
        overview: 'The Concept 350 is a game-changer for mid-to-large shops. It eliminates the physical exertion of a sliding saw by using an automatic pressure beam and motorized pusher.',
        specs: [
            ['Cutting Length', '3200 | 3800 mm'],
            ['Blade Projection', '100 mm'],
            ['Motor Power', '7.5HP std (10HP opt)'],
            ['Space Requirement', '50% less than sliding saw'],
            ['Clamping', 'Full-length automatic element clamp']
        ],
        features: [
            { icon: '📉', title: 'Space-Saving Design', desc: 'Occupies half the footprint of a traditional sliding saw while increasing output.' },
            { icon: '📟', title: 'CNC Control', desc: 'Automated rear pusher ensures micron-accurate rip cut dimensions.' }
        ]
    },
    fimal_sliding: {
        id: 'fimal_sliding', brand: 'FIMAL', label: 'Fimal S-Series Sliding Table Saw',
        name: 'S-Series Sliding Table Saw',
        subtitle: 'Fimal · Paoloni Tradition · Precision Cutting',
        tags: ['Sliding Saw', 'Italian', 'Traditional'],
        desc: 'The benchmark of Italian sliding table saws. Engineered for mechanical stability and lifetime precision.',
        img: 'assets/img/fimal_sliding_saw_premium_1776623669337.png',
        gallery: ['assets/img/fimal_sliding_saw_premium_1776623669337.png'],
        overview: 'Building on the legendary Paoloni mechanical tradition, Fimal S-Series saws offer industry-leading stability. The multi-chamber sliding table design ensures vertical rigidity for heavy panel processing.',
        specs: [
            ['Carriage Length', '3200 | 3800 mm'],
            ['Blade Diameter', 'Up to 450 mm'],
            ['Cutting Height', 'Up to 155 mm'],
            ['Motor Power', '7.5HP std'],
            ['Scoring Unit', 'Integrated with independent motor']
        ],
        features: [
            { icon: '💎', title: 'Mechanical Stability', desc: 'Processed cast-iron internal groups ensure zero vibration during high-load cuts.' },
            { icon: '📏', title: 'Micro-Metric Rip Fence', desc: 'Precision adjustment system for repeatable rip cut accuracy.' }
        ]
    },
    fimal_industrial: {
        id: 'fimal_industrial', brand: 'FIMAL', label: 'Fimal Industrial Cutting Center',
        name: 'Industrial Cutting Centers',
        subtitle: 'Fimal · High Volume · Panel Optimization',
        tags: ['Industrial', 'Mass Production', 'Italian'],
        desc: 'Automated panel cutting solutions for high-volume manufacturing lines. Integrated logistics and software.',
        img: 'assets/img/fimal_industrial_center_premium_1776623685077.png',
        gallery: ['assets/img/fimal_industrial_center_premium_1776623685077.png'],
        overview: 'Fimal Industrial Centers are designed for furniture production lines that require continuous output. Optimized for integrated software flow and automated material handling.',
        specs: [
            ['Max Blade Projection', 'Up to 135 mm'],
            ['Feed Speed', 'Variable up to 80 m/min'],
            ['Clamps', 'Independent pneumatic logic'],
            ['Control', 'PC-based with Optimization Software'],
            ['Loading Options', 'Rear lift table / Front loading']
        ],
        features: [
            { icon: '🏭', title: 'High-Volume Logic', desc: 'Designed for 2-3 shift operations with minimal maintenance downtime.' },
            { icon: '📊', title: 'Software Integration', desc: 'Compatible with standard nesting and optimization packages for 0% material waste.' }
        ]
    }
};

/**
 * Common Modal Logic for Arnavi Shell
 */
function injectModalHTML() {
    if (document.getElementById('modal-overlay')) return;
    
    const modalHTML = `
    <div class="modal-overlay" id="modal-overlay" onclick="closeModal(event)">
        <div class="modal" id="modal">
            <div class="modal-header">
                <div class="modal-header-left">
                    <h2 id="modal-title">Machine Name</h2>
                    <p id="modal-subtitle">Brand · Category</p>
                </div>
                <button class="modal-close" onclick="closeModalDirect()">✕</button>
            </div>
            <div class="modal-tabs" id="modal-tabs">
                <div class="modal-tab active" onclick="switchTab(0)">Overview</div>
                <div class="modal-tab" onclick="switchTab(1)">Specifications</div>
                <div class="modal-tab" onclick="switchTab(2)">Gallery</div>
                <div class="modal-tab" onclick="switchTab(3)">Key Features</div>
            </div>
            <div class="modal-body" id="modal-body">
                <!-- filled by JS -->
            </div>
            <div class="modal-cta-bar">
                <div class="modal-cta-text">
                    <strong>Interested in this machine?</strong>
                    Our team will recommend the right configuration for your application.
                </div>
                <div class="modal-cta-actions">
                    <button class="btn btn-gold btn-sm" id="modal-cta"
                        onclick="handleModalQuote()">Request a Quote</button>
                    <a class="btn btn-outline btn-sm"
                        href="https://wa.me/+919886099002?text=Hi%2C%20I%20am%20interested%20in%20learning%20more."
                        target="_blank">WhatsApp Us</a>
                </div>
            </div>
        </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function handleModalQuote() {
    closeModalDirect();
    const isHomePage = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');
    const intent = window.currentIntent || 'General Enquiry';
    
    if (isHomePage) {
        navScrollTo('contact');
    } else {
        const source = window.location.pathname.split('/').pop().replace('.html', '');
        window.location.href = `index.html#contact?source=${source}&intent=${encodeURIComponent(intent)}`;
    }
}

function openMachineModal(id, intent = 'General Enquiry') {
    const m = MACHINES[id];
    if (!m) return;
    window.currentMachineId = id;
    window.currentGalleryImg = 0;
    window.currentIntent = intent;
    
    // Ensure modal exists
    injectModalHTML();

    const title = document.getElementById('modal-title');
    const subtitle = document.getElementById('modal-subtitle');
    const overlay = document.getElementById('modal-overlay');
    const fMachine = document.getElementById('f-machine');
    const fIntent = document.getElementById('f-intent');
    const modalCta = document.getElementById('modal-cta');
    const modalBadge = document.getElementById('modal-badge');
    
    // Update Intent Tracking
    const intentVal = intent || (m.brand === 'KIMLA' ? 'ROI Study' : 'Consultation');
    modalCta.textContent = intentVal === 'ROI Study' ? 'DOWNLOAD ROI CASE STUDY' : 'BOOK TECHNICAL CONSULTATION';
    
    modalCta.onclick = () => {
        closeModalDirect();
        navScrollTo('contact');
        
        // Pre-fill form selection
        const machineSelect = document.getElementById('f-fmachine');
        if (machineSelect) {
            // Find option that contains m.name or machine.label
            const options = Array.from(machineSelect.options);
            const match = options.find(o => o.text.includes(m.name) || o.text.includes(m.brand));
            if (match) machineSelect.value = match.value;
        }
        
        // Contextual Message Pre-fill
        const messageArea = document.getElementById('f-message');
        if (messageArea) {
            if (intentVal === 'ROI Study') {
                messageArea.value = `Requesting technical ROI Case Study for ${m.brand} ${m.name}. Please provide industrial efficiency data regarding our $[Process] application.`;
            } else {
                messageArea.value = `Requesting technical consultation for ${m.brand} ${m.name}. We need expert guidance on configuration for our specific production requirements.`;
            }
        }
        
        // Form Title Update
        const formTitle = document.getElementById('form-title');
        if (formTitle) formTitle.textContent = intentVal === 'ROI Study' ? 'Request ROI Case Study' : 'Schedule Technical Consultation';
    };

    if (title) title.textContent = m.name;
    if (subtitle) subtitle.textContent = m.subtitle;
    if (fMachine) fMachine.value = m.label;
    if (fIntent) fIntent.value = intent;
    
    renderModalBody(m, 0);
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    
    // Reset tabs
    document.querySelectorAll('.modal-tab').forEach((t, i) => t.classList.toggle('active', i === 0));
}

function renderModalBody(m, tab) {
    const body = document.getElementById('modal-body');
    if (!body) return;

    if (tab === 0) { // Overview
        body.innerHTML = `
            <div class="modal-2col">
                <div>
                    <div class="modal-img-main"><img src="${m.gallery[window.currentGalleryImg] || m.img}" alt="${m.name}"></div>
                    ${m.gallery.length > 1 ? `
                        <div class="modal-gallery-grid">
                            ${m.gallery.map((g, i) => `
                                <div class="modal-thumb ${i === window.currentGalleryImg ? 'active' : ''}" onclick="switchGallery(${i})">
                                    <img src="${g}" alt="Gallery">
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
                <div>
                    <p class="modal-desc-p">${m.overview}</p>
                    <div class="modal-quick-specs">
                        <div class="modal-specs-label">Key Specs at a Glance</div>
                        ${m.specs.slice(0, 5).map(s => `
                            <div class="modal-spec-row">
                                <span class="modal-spec-n">${s[0]}</span>
                                <span class="modal-spec-v">${s[1]}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>`;
    } else if (tab === 1) { // Specs
        body.innerHTML = `<table class="modal-spec-table">${m.specs.map(s => `<tr><td>${s[0]}</td><td>${s[1]}</td></tr>`).join('')}</table>`;
    } else if (tab === 2) { // Gallery
        body.innerHTML = `
            <div class="modal-gallery-full">
                ${m.gallery.map(g => `<img src="${g}" onclick="window.open('${g}')" alt="Gallery Image">`).join('')}
            </div>`;
    } else if (tab === 3) { // Features
        body.innerHTML = `
            <div class="modal-features">
                ${m.features.map(f => `
                    <div class="modal-feature">
                        <div class="modal-feature-icon">${f.icon}</div>
                        <div class="modal-feature-text">
                            <h4>${f.title}</h4>
                            <p>${f.desc}</p>
                        </div>
                    </div>
                `).join('')}
            </div>`;
    }
}

function switchTab(idx) {
    document.querySelectorAll('.modal-tab').forEach((t, i) => t.classList.toggle('active', i === idx));
    renderModalBody(MACHINES[window.currentMachineId], idx);
}

function switchGallery(idx) {
    window.currentGalleryImg = idx;
    renderModalBody(MACHINES[window.currentMachineId], 0);
}

// ─── FINDER LOGIC ───
const finderState = { material: null, process: null, accuracy: null };
const finderMap = [
    { m: 'sheet-metal', p: 'cutting', a: null, machine: 'laser', why: 'Kimla Fiber Laser Cutter — the fastest, most precise sheet metal cutter available. Linear drives, 1nm positioning.' },
    { m: 'aluminium', p: 'cutting', a: null, machine: 'laser', why: 'Kimla Fiber Laser — also cuts aluminium, stainless, copper, and brass with excellent edge quality.' },
    { m: 'aluminium', p: 'milling', a: null, machine: '5axis', why: 'Kimla 5-Axis CNC Milling Machine — ideal for complex aluminium structures, jigs, and aerospace components.' },
    { m: 'composites', p: 'milling', a: null, machine: '5axis', why: 'Kimla 5-Axis CNC — widely used for composite and GRP moulds, trimming and finishing of thermoformed parts.' },
    { m: 'composites', p: 'cutting', a: null, machine: 'cutter', why: 'Kimla CNC Cutter — oscillating knife technology cuts composites, foam, and reinforced materials cleanly at high speed.' },
    { m: 'stone-glass', p: 'cutting', a: null, machine: 'waterjet', why: 'Kimla StreamCut Waterjet — the only technology that cuts stone, glass, and ceramics without cracking.' },
    { m: 'wood', p: 'cutting', a: null, machine: 'router', why: 'Kimla Industrial CNC Router — high-speed routing and cutting of wood, MDF, and panel materials.' },
    { m: 'wood', p: 'milling', a: null, machine: 'router', why: 'Kimla Industrial CNC Router — 3D shaping, profiling, and machining of wood and composite panels.' },
    { m: 'wood', p: 'sanding', a: 'bespoke', machine: 'houfek_pb', why: 'Houfek PB Oscillating Sander — perfect for low-volume bespoke furniture finishing and complex edges.' },
    { m: 'wood', p: 'sanding', a: 'standard_wood', machine: 'houfek_buldog5', why: 'Houfek Buldog 5 — the industrial standard for consistent calibrating and finish sanding.' },
    { m: 'wood', p: 'sanding', a: 'high_volume', machine: 'houfek_buldog5', why: 'Houfek Buldog 5 High-Throughput — configured with variable feed speeds for 24/7 industrial production.' },
    { m: 'wood', p: 'edgebanding', a: 'bespoke', machine: 'casadei_compact', why: 'Casadei E550 CompactEdge — high-quality Italian edgebanding for custom workshops.' },
    { m: 'wood', p: 'edgebanding', a: 'high_volume', machine: 'casadei_industrial', why: 'Casadei ALA Series — heavy-duty industrial edgebanding for mass furniture production lines.' },
    { m: 'wood', p: 'sawing', a: 'bespoke', machine: 'fimal_sliding', why: 'Fimal S-Series Sliding Table Saw — legendary Paoloni stability for precise custom panel cutting.' },
    { m: 'wood', p: 'sawing', a: 'standard_wood', machine: 'fimal_concept', why: 'Fimal Concept 350 — hybrid beam saw technology for 50% faster production than sliding saws.' },
    { m: 'wood', p: 'sawing', a: 'high_volume', machine: 'fimal_industrial', why: 'Fimal Industrial Cutting Center — automated panel optimization and loading for continuous throughput.' },
    { m: 'mixed', p: null, a: null, machine: 'waterjet', why: 'Kimla StreamCut Waterjet — cuts virtually any material without heat. The most versatile cutting technology.' },
    { m: null, p: 'cutting', a: 'micron', machine: 'laser', why: 'For micron-level sheet metal accuracy, Kimla Fiber Laser with linear drives and 1nm Renishaw positioning is the right choice.' },
    { m: null, p: 'milling', a: 'micron', machine: '5axis', why: 'For aerospace-grade milling accuracy, Kimla 5-Axis with Harmonic Drive heads is the recommended solution.' },
];

function selectChip(el, type, value) {
    document.querySelectorAll(`#chips-${type} .chip`).forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    finderState[type] = value;

    // Context-aware Step 3
    if (type === 'material') {
        const step3Label = document.getElementById('step3-label');
        const chipsAccuracy = document.getElementById('chips-accuracy');
        const chipsVolume = document.getElementById('chips-volume');

        if (step3Label && chipsAccuracy && chipsVolume) {
            if (value === 'wood') {
                step3Label.textContent = 'Step 3 — What is your production volume?';
                chipsAccuracy.classList.add('hidden');
                chipsVolume.classList.remove('hidden');
                // Reset accuracy if we matched wood but had metal accuracy selected
                if (['micron', 'high'].includes(finderState.accuracy)) finderState.accuracy = null;
            } else {
                step3Label.textContent = 'Step 3 — What accuracy do you need?';
                chipsAccuracy.classList.remove('hidden');
                chipsVolume.classList.add('hidden');
                // Reset accuracy if we matched metal but had wood volume selected
                if (['bespoke', 'high_volume'].includes(finderState.accuracy)) finderState.accuracy = null;
            }
        }
    }
    
    runFinder();
}

function runFinder() {
    const el = document.getElementById('finder-result');
    const txt = document.getElementById('finder-result-text');
    const btn = document.getElementById('finder-result-btn');
    
    // Wait until all 3 steps have a selection
    if (!finderState.material || !finderState.process || !finderState.accuracy) {
        if (el) el.classList.remove('show');
        return;
    }

    let best = null;
    let highscore = -1;

    // Score all rules to find the best match mathematically
    for (const rule of finderMap) {
        let score = 0;
        let isDisqualified = false;
        
        // Exact match gets highest points
        if (rule.m === finderState.material) score += 10;
        else if (rule.m) isDisqualified = true; // Rule specifically requires another material

        if (rule.p === finderState.process) score += 10;
        else if (rule.p) isDisqualified = true; // Rule specifically requires another process

        if (rule.a === finderState.accuracy) score += 5;
        else if (rule.a) isDisqualified = false; // Accuracy mismatch is okay but scores less

        if (!isDisqualified && score > highscore) {
            highscore = score;
            best = rule;
        }
    }

    // Absolute fallback for unmatched combinations
    if (!best) { 
        best = { machine: 'laser', why: 'Based on your unique configuration, we recommend a personalized technical consultation. Contact our team to match your specific requirements.' }; 
    }
    
    const m = MACHINES[best.machine] || MACHINES['laser']; // safety net
    
    const imgEl = document.getElementById('finder-result-img');
    
    if (el && txt && btn) {
        txt.innerHTML = `<strong>Recommendation: ${m.name}</strong> — ${best.why}`;
        btn.onclick = () => openMachineModal(best.machine);
        if (imgEl) imgEl.src = m.img;
        el.classList.add('show');
    }
}

// ─── COMPARISON TOOL STATE ───
let compareList = [];

function toggleCompare(id, event) {
    if (event) event.stopPropagation();
    
    const index = compareList.indexOf(id);
    if (index > -1) {
        compareList.splice(index, 1);
    } else {
        if (compareList.length >= 2) {
            showToast('You can compare up to 2 machines at a time.', true);
            // Uncheck the checkbox if it was a checkbox click
            const cb = document.querySelector(`.compare-checkbox[data-id="${id}"]`);
            if (cb) cb.checked = false;
            return;
        }
        compareList.push(id);
    }
    updateComparisonTray();
    
    // Update all checkboxes for this machine (in grid or modal)
    document.querySelectorAll(`.compare-checkbox[data-id="${id}"]`).forEach(cb => {
        cb.checked = (index === -1);
    });
}

function updateComparisonTray() {
    let tray = document.getElementById('comparison-tray');
    if (!tray) {
        document.body.insertAdjacentHTML('beforeend', `
            <div id="comparison-tray" class="comparison-tray">
                <div class="tray-content">
                    <div id="tray-machines" class="tray-machines"></div>
                    <div class="tray-actions">
                        <button class="btn btn-gold btn-sm" onclick="openComparisonModal()">COMPARE NOW</button>
                        <button class="btn btn-outline btn-sm" onclick="clearComparison()">CLEAR</button>
                    </div>
                </div>
            </div>
        `);
        tray = document.getElementById('comparison-tray');
    }

    const machinesDiv = document.getElementById('tray-machines');
    if (compareList.length > 0) {
        machinesDiv.innerHTML = compareList.map(id => {
            const m = MACHINES[id];
            return `
                <div class="tray-machine-tag">
                    <span>${m.brand} ${m.name}</span>
                    <button onclick="toggleCompare('${id}')">✕</button>
                </div>
            `;
        }).join('');
        tray.classList.add('active');
    } else {
        tray.classList.remove('active');
    }
}

function clearComparison() {
    compareList = [];
    document.querySelectorAll('.compare-checkbox').forEach(cb => cb.checked = false);
    updateComparisonTray();
}

function openComparisonModal() {
    if (compareList.length < 2) {
        showToast('Please select two machines to compare.', true);
        return;
    }
    
    const [m1, m2] = compareList.map(id => MACHINES[id]);
    
    // Create a temporary overlay for comparison
    const compareHTML = `
        <div id="compare-overlay" class="modal-overlay open" onclick="closeComparison(event)">
            <div class="modal compare-modal">
                <div class="modal-header">
                    <div class="modal-header-left">
                        <h2>Product Comparison</h2>
                        <p>${m1.brand} ${m1.name} VS ${m2.brand} ${m2.name}</p>
                    </div>
                    <div class="compare-actions" style="display:flex; gap:12px; align-items:center;">
                        <button class="btn btn-outline btn-sm" onclick="window.print()" style="border-color:var(--blue); color:var(--blue); font-size:12px;">
                            <i class="fas fa-file-pdf"></i> SAVE CASE FOR STAKEHOLDERS
                        </button>
                        <button class="modal-close" onclick="closeComparisonDirect()" style="position:static; margin-left:12px;">✕</button>
                    </div>
                </div>
                <div class="modal-body">
                    <div class="compare-grid">
                        <div class="compare-col head-col">
                            <div class="compare-row-header img-row"></div>
                            <div class="compare-row-header">Brand</div>
                            <div class="compare-row-header">Model</div>
                            <div class="compare-row-header">Category</div>
                            <div class="compare-row-header text-row">Overview</div>
                            <!-- Spec Rows -->
                            <div class="compare-section-title">Technical Specifications</div>
                            ${generateComparisonSpecHeaders(m1, m2)}
                        </div>
                        ${renderCompareColumn(m1)}
                        ${renderCompareColumn(m2)}
                    </div>
                </div>
                <div class="modal-cta-bar">
                    <div class="modal-cta-text">
                        <strong>Ready to consult?</strong>
                        Our engineers can help you choose the right configuration.
                    </div>
                    <button class="btn btn-gold" onclick="closeComparisonDirect(); navScrollTo('contact')">Book Technical Consultation</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', compareHTML);
    document.body.style.overflow = 'hidden';
}

function generateComparisonSpecHeaders(m1, m2) {
    // Collect all spec keys from both machines
    const keys = [...new Set([
        ...m1.specs.map(s => s[0]),
        ...m2.specs.map(s => s[0])
    ])];
    
    return keys.map(k => `<div class="compare-row-header spec-key">${k}</div>`).join('');
}

function renderCompareColumn(m) {
    const specKeys = [...new Set([...MACHINES[compareList[0]].specs.map(s => s[0]), ...MACHINES[compareList[1]].specs.map(s => s[0])])];
    
    return `
        <div class="compare-col">
            <div class="compare-cell img-row"><img src="${m.img}" alt="${m.name}"></div>
            <div class="compare-cell brand-cell">${m.brand}</div>
            <div class="compare-cell name-cell">${m.name}</div>
            <div class="compare-cell">${m.tags[0]}</div>
            <div class="compare-cell text-row">${m.desc}</div>
            <div class="compare-section-spacer"></div>
            ${specKeys.map(key => {
                const spec = m.specs.find(s => s[0] === key);
                return `<div class="compare-cell spec-val">${spec ? spec[1] : '—'}</div>`;
            }).join('')}
        </div>
    `;
}

function closeComparison(e) { if (e.target === document.getElementById('compare-overlay')) closeComparisonDirect(); }
function closeComparisonDirect() {
    const el = document.getElementById('compare-overlay');
    if (el) el.remove();
    document.body.style.overflow = '';
}

// ... rest of shared logic ...
function closeModal(e) { if (e.target === document.getElementById('modal-overlay')) closeModalDirect(); }
function closeModalDirect() {
    const overlay = document.getElementById('modal-overlay');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
}

/**
 * Premium Motion System - Staggered Scroll Reveal
 */
function observeAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        let staggerDelay = 0;
        const STAGGER_INCREMENT = 100; // ms

        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const el = entry.target;
                
                // If it's part of a group (like the machine grid), apply stagger
                if (el.classList.contains('machine-card')) {
                    el.style.transitionDelay = `${staggerDelay}ms`;
                    staggerDelay += STAGGER_INCREMENT;
                }

                el.classList.add('visible');
                observer.unobserve(el);
                
                // Reset stagger for elements that are far apart
                setTimeout(() => { staggerDelay = 0; }, 500);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// Ensure injection on load if needed
document.addEventListener('DOMContentLoaded', () => {
    injectModalHTML();
    // Auto-detect if we are on a page that needs building the grid
    if (document.getElementById('machines-grid')) {
        buildMachineGrid();
        // Staggered reveal for the generated grid
        setTimeout(observeAnimations, 100);
    } else {
        observeAnimations();
    }
});

/**
 * Renders the full machine grid on index.html
 */
function buildMachineGrid() {
    const grid = document.getElementById('machines-grid');
    if (!grid) return;

    grid.innerHTML = Object.values(MACHINES).map(m => {
        // Fix for Casadei logo naming mismatch
        const logoName = m.brand === 'CASADEI-INDUSTRIA' ? 'logo_casadei.png' : `logo_${m.brand.toLowerCase()}.png`;
        
        return `
            <div class="machine-card animate-on-scroll">
                <div class="machine-card-image" style="position: relative; overflow: hidden;">
                    <img src="${m.img}" alt="${m.name}" style="width: 100%; height: 200px; object-fit: cover;">
                    <img class="machine-card-logo" src="${logoName}" alt="${m.brand}">
                    <div class="machine-brand-tag" style="display:none">${m.brand}</div>
                    <div class="compare-trigger" onclick="event.stopPropagation()">
                        <label class="compare-label">
                            <input type="checkbox" class="compare-checkbox" data-id="${m.id}" onchange="toggleCompare('${m.id}', event)">
                            <span>Compare</span>
                        </label>
                    </div>
                </div>
                <div class="machine-card-content" onclick="openMachineModal('${m.id}')">
                    <div class="machine-tags">
                        ${m.tags.slice(0, 2).map(t => `<span class="tag">${t}</span>`).join('')}
                    </div>
                    <h3>${m.name}</h3>
                    <p>${m.desc}</p>
                    <div class="machine-card-footer">
                        <button class="view-details-btn" onclick="openMachineModal('${m.id}', '${m.brand === 'KIMLA' ? 'ROI Study' : 'Consultation'}')">
                            ${m.brand === 'KIMLA' ? 'DOWNLOAD ROI CASE STUDY' : 'BOOK TECHNICAL CONSULTATION'} 
                            <i class="fas fa-arrow-right"></i>
                        </button>
                        ${m.badge ? `<span class="badge ${m.badgeClass}">${m.badge}</span>` : ''}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}
