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
        // Find if we're in a subfolder
        const isSub = window.location.pathname.includes('/KIMLA/') || 
                      window.location.pathname.includes('/CASADEI_INDUSTRIA/') || 
                      window.location.pathname.includes('/HOUFEK/') || 
                      window.location.pathname.includes('/FIMAL/');
        const prefix = isSub ? '../' : '';
        window.location.href = prefix + 'index.html#' + id;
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

/**
 * Resolves paths relative to current location
 */
function resolvePath(path, machineBrand) {
    if (!path) return '';
    
    // If it's absolute or a full URL, return as is
    if (path.startsWith('http') || path.startsWith('/')) return path;

    const isSub = window.location.pathname.includes('/KIMLA/') || 
                  window.location.pathname.includes('/CASADEI_INDUSTRIA/') || 
                  window.location.pathname.includes('/HOUFEK/') || 
                  window.location.pathname.includes('/FIMAL/');
    
    // Handle branding specific relative bases
    const brandBases = {
        'KIMLA': 'KIMLA/',
        'CASADEI-INDUSTRIA': 'CASADEI_INDUSTRIA/',
        'HOUFEK': 'HOUFEK/',
        'FIMAL': 'FIMAL/'
    };

    const machineFolder = brandBases[machineBrand];

    // IF WE ARE IN THE ROOT
    if (!isSub) {
        return (path.startsWith('assets') ? '' : (machineFolder || '')) + path;
    }

    // IF WE ARE IN A SUBFOLDER
    // Detect which folder we are in
    let currentFolder = '';
    if (window.location.pathname.includes('/KIMLA/')) currentFolder = 'KIMLA/';
    else if (window.location.pathname.includes('/CASADEI_INDUSTRIA/')) currentFolder = 'CASADEI_INDUSTRIA/';
    else if (window.location.pathname.includes('/HOUFEK/')) currentFolder = 'HOUFEK/';
    else if (window.location.pathname.includes('/FIMAL/')) currentFolder = 'FIMAL/';

    if (machineFolder === currentFolder) {
        // We are already in the right folder for this machine's assets
        return path;
    } else {
        // We need to go up to root first
        return '../' + (path.startsWith('assets') ? '' : (machineFolder || '')) + path;
    }
}

const MACHINES = {
    // ─── KIMLA SERIES ───
    // ─── KIMLA SERIES ───
    laser: {
        id: 'laser', brand: 'KIMLA', label: 'Kimla Fiber Laser Cutter',
        name: 'Fiber Laser Cutter',
        subtitle: 'Kimla · High-Speed Linear Drive Tech',
        tags: ['Sheet Metal', 'Linear Drives', 'Extreme Speed'],
        desc: 'The world\'s fastest fiber laser with 6g acceleration and 1nm Renishaw absolute positioning. Zero friction, zero wear.',
        img: 'Fiber_Laser/images/hero.png',
        gallery: ['Fiber_Laser/images/hero.png'],
        overview: 'Kimla Fiber Lasers represent the pinnacle of sheet metal cutting technology. By utilizing proprietary linear drives and absolute position measurement with 1nm resolution, Kimla machines achieve performance levels that are mathematically impossible for traditional ball-screw systems.',
        specs: [
            ['Max Acceleration', 'Up to 6g (Extremecut)'],
            ['Max Speed', 'Up to 200 m/min'],
            ['Positioning Resolution', '0.001 mm'],
            ['Drive System', 'Linear Drives (Proprietary)'],
            ['Laser Power', '2kW - 20kW+'],
            ['Construction', 'Monolithic high-rigidity frame']
        ],
        features: [
            { icon: '⚡', title: '6g Linear Acceleration', desc: 'Allows the laser head to change direction instantly, maximizing productivity on complex parts.' },
            { icon: '📏', title: 'Renishaw Absolute Positioning', desc: 'Ensures the machine never loses its position, even after power cycles, with 1nm accuracy.' }
        ]
    },
    '5axis': {
        id: '5axis', brand: 'KIMLA', label: 'Kimla 5-Axis CNC Milling',
        name: '5-Axis CNC Milling',
        subtitle: 'Kimla · Large Scale Industrial 3D',
        tags: ['Aerospace', 'Dies & Moulds', 'Large Format'],
        desc: 'Industrial 5-axis center with simultaneous interpolation and high-precision Harmonic Drive milling heads.',
        img: '5Axis_CNC/images/hero.png',
        gallery: ['5Axis_CNC/images/hero.png'],
        overview: 'Kimla 5-axis machines are engineered for the most demanding industrial applications, from aerospace components to large-scale casting dies. The proprietary control system manages simultaneous motion across all 5 axes with extreme fluidity.',
        specs: [
            ['X/Y Rapid Traverse', '60 m/min'],
            ['Spindle Speed', 'Up to 40,000 RPM'],
            ['Spindle Power', '5 kW - 30 kW'],
            ['Z-Axis Range', '500 mm - 2,100 mm'],
            ['Milling Head', 'Harmonic Drive / Torque Motor'],
            ['Accuracy', 'High-class industrial tolerance']
        ],
        features: [
            { icon: '⚙️', title: 'Harmonic Drive Heads', desc: 'Provides backlash-free rotation and extreme stiffness for high-precision finishing.' },
            { icon: '🧠', title: 'Simultaneous 5-Axis Control', desc: 'Proprietary interpolation logic for perfectly smooth surface quality on complex 3D toolpaths.' }
        ]
    },
    waterjet: {
        id: 'waterjet', brand: 'KIMLA', label: 'Kimla StreamCut Waterjet',
        name: 'StreamCut Waterjet',
        subtitle: 'Kimla · Universal Cold-Cut System',
        tags: ['Stone', 'Glass', 'Metal', 'Linear Drive Option'],
        desc: 'The only waterjet with linear drive technology option, allowing for 100 m/min positioning and zero thermal distortion.',
        img: 'Waterjet/images/hero.png',
        gallery: ['Waterjet/images/hero.png'],
        overview: 'The StreamCut series combines the versatility of abrasive waterjet cutting with Kimla\'s signature high-dynamic linear drives. It can cut almost any material up to 200mm thick without introducing any heat into the workpiece.',
        specs: [
            ['Max Speed', '100 m/min'],
            ['Max Acceleration', '1g'],
            ['Work Area', 'Up to 4000x12000 mm'],
            ['Pump Pressure', 'Standard 4,000 bar'],
            ['Resolution', '0.001 mm'],
            ['Bath Construction', 'Monolithic hot-dip galvanised']
        ],
        features: [
            { icon: '❄️', title: 'Cold-Cut Versatility', desc: 'Zero thermal distortion allows for cutting tempered glass, stone, and heat-sensitive metals.' },
            { icon: '⛓️', title: 'Linear Drive Bridge', desc: 'Eliminates the lag found in traditional rack-and-pinion waterjets for superior edge quality.' }
        ]
    },
    router: {
        id: 'router', brand: 'KIMLA', label: 'Kimla CNC Router / Milling Plotter',
        name: 'CNC Router / Plotter',
        subtitle: 'Kimla · Precision HSM Machining',
        tags: ['Wood', 'Composites', 'Aerospace'],
        desc: 'HSM Linear series with 1nm resolution and high-speed liquid-cooled spindles. Benchmarking router precision.',
        img: 'CNC_Router/images/hero.png',
        gallery: ['CNC_Router/images/hero.png'],
        overview: 'Kimla CNC routers are designed for high-performance milling of wood, composites, and non-ferrous metals. The HSM (High Speed Machining) series features incredible 1nm resolution, setting a new standard for router surface finish.',
        specs: [
            ['Resolution', '1nm (HSM Linear)'],
            ['Accuracy', '5 micrometer / meter'],
            ['Spindle Speed', 'Up to 50,000 RPM'],
            ['Spindle Power', '3 kW - 20 kW'],
            ['ATC', 'Revolver / Linear Automatic Tool Changer'],
            ['Work Area', 'Custom lengths up to 10+ meters']
        ],
        features: [
            { icon: '🌡️', title: 'Liquid-Cooled Spindles', desc: 'Maintains thermal stability for continuous 24/7 high-speed milling operations.' },
            { icon: '🔩', title: 'Monolithic Frame', desc: 'Entirely vibration-free construction for perfect surface Ra values.' }
        ]
    },
    cutter: {
        id: 'cutter', brand: 'KIMLA', label: 'Kimla High-Speed CNC Cutter',
        name: 'High-Speed CNC Cutter',
        subtitle: 'Kimla · Worldwide First Linear Cutter',
        tags: ['Fabric', 'Leather', 'Foam', 'Gaskets'],
        desc: 'Worldwide first series cutter on linear drives. Dynamic vector analysis for maximum throughput on soft materials.',
        img: 'CNC_Cutter/images/hero.png',
        gallery: ['CNC_Cutter/images/hero.png'],
        overview: 'Kimla revolutionized the soft-material cutting industry with the first linear-drive-based industrial cutter. With feed rates up to 1.7 m/s, it outclasses traditional knife cutters by a factor of 3 to 1.',
        specs: [
            ['Max Feed Rate', '1.7 m/s'],
            ['Drive Tech', 'Linear Drive (Worldwide First)'],
            ['Cutting Tools', 'Oscillating / Drag Knife / Creasing'],
            ['Work Area', 'Up to 3200x6100 mm'],
            ['All-in-One Logic', 'Integrated CAD/CAM/NESTING'],
            ['Vision System', 'High-res marker camera option']
        ],
        features: [
            { icon: '💨', title: '1.7 m/s Dynamics', desc: 'The fastest knife cutting system available, driven by maintenance-free linear motors.' },
            { icon: '📐', title: 'Dynamic Vector Analysis', desc: 'Optimizes thousands of tiny directional changes per second to maintain speed throughout.' }
        ]
    },

    // ─── HOUFEK SERIES ───
    buldog9: {
        id: 'buldog9', brand: 'HOUFEK', label: 'Houfek Buldog 9 Wide Belt Sander',
        name: 'Buldog 9 Wide Belt Sander',
        subtitle: 'Houfek · Industrial Calibrating & Fine Sanding',
        tags: ['Production Line', 'Constant Height', 'Optoflect'],
        desc: 'Top-tier automated sanding solution with constant table height and optoelectronic belt tracking for 24/7 lines.',
        img: 'BULDOG_9/images/hero.png',
        gallery: ['BULDOG_9/images/hero.png'],
        overview: 'The Buldog 9 is Houfek flagship wide belt sander designed for high-capacity industrial production. Its unique constant table height makes it ideal for integration into automated production lines.',
        specs: [
            ['Working Width', '1350 | 1650 mm'],
            ['Sanding Belt Length', '2620 mm'],
            ['Motor Power', '15 kW - 22 kW'],
            ['Max Workpiece Height', '160 mm'],
            ['Feed Speed', '3 - 20 m/min (Inverter)'],
            ['Belt Tracking', 'Optoelectronic']
        ],
        features: [
            { icon: '📏', title: 'Constant Table Height', desc: 'Allows machine integration into any automated conveyor or production line without height adjustments.' },
            { icon: '👁️', title: 'Optoelectronic Sensors', desc: 'Highly sensitive infrared tracking system ensures perfect belt oscillation even at high speeds.' }
        ]
    },
    titan: {
        id: 'titan', brand: 'HOUFEK', label: 'Houfek CNC TITAN 5-Axis Gantry',
        name: 'TITAN 5-Axis Gantry CNC',
        subtitle: 'Houfek · Industrial 3D Powerhouse',
        tags: ['Aerospace', 'Heavy Cutting', 'Liquid Cooled'],
        desc: 'Massive 5-axis gantry center for high-capacity machining of composites, aluminium, and solid wood.',
        img: 'TITAN/images/hero.png',
        gallery: ['TITAN/images/hero.png'],
        overview: 'The CNC TITAN is the heavy-duty pinnacle of Houfek CNC engineering. Built for the most demanding 3D processing tasks with simultaneous 5-axis interpolation and liquid-cooled industrial spindles.',
        specs: [
            ['Workspace X/Y/Z', '3000 x 1500 x 550 mm'],
            ['Spindle Power', '12 kW (Liquid Cooled)'],
            ['Spindle Speed', '24,000 RPM'],
            ['Tool Magazine', '15-Slot Automatic'],
            ['Holder Type', 'HSK 63F'],
            ['Accuracy', 'Industrial High-Class']
        ],
        features: [
            { icon: '❄️', title: 'Liquid-Cooled Spindle', desc: 'Maintains perfect thermal stability during 24/7 heavy-duty milling operations.' },
            { icon: '🏗️', title: 'Reinforced Gantry', desc: 'Oversized steel structure eliminates vibration for superior surface quality on technical materials.' }
        ]
    },
    maxx9: {
        id: 'maxx9', brand: 'HOUFEK', label: 'Houfek MAXX 9 Finishing Center',
        name: 'MAXX 9 Finishing Center',
        subtitle: 'Houfek · CNC-Controlled Finishing',
        tags: ['Deburring', 'Metal Finishing', 'Touch Control'],
        desc: 'Advanced CNC finishing and deburring center with touch-control interface for exacting material tolerances.',
        img: 'MAXX_9/images/hero.png',
        gallery: ['MAXX_9/images/hero.png'],
        overview: 'The MAXX 9 represents the next generation of industrial finishing. Beyond traditional woodworking, it provides precise deburring and surface calibration for technical materials via an intuitive CNC interface.',
        specs: [
            ['Working Width', '1350 | 1550 mm'],
            ['Control System', 'Industrial CNC Touchscreen'],
            ['Thickness Measurement', 'Automatic Electronic'],
            ['Belt Speed', 'Variable (Frequency Inverter)'],
            ['Motor Power', '11 kW - 18 kW'],
            ['Application', 'Finishing & Deburring']
        ],
        features: [
            { icon: '🖥️', title: 'CNC Touch Interface', desc: 'Provides granular control over every sanding / finishing parameter with recipe storage.' },
            { icon: '⚖️', title: 'Electronic Thickness', desc: 'Automatically measures and sets the table height for sub-millimeter precision.' }
        ]
    },
    promax: {
        id: 'promax', brand: 'HOUFEK', label: 'Houfek PROMAX Gantry CNC',
        name: 'PROMAX Gantry CNC',
        subtitle: 'Houfek · Production 5-Axis Center',
        tags: ['Dual Drive', 'Production', 'High Dynamic'],
        desc: 'High-dynamics 5-axis center with dual-drive gantry for superior stability during high-speed production.',
        img: 'PROMAX/images/hero.png',
        gallery: ['PROMAX/images/hero.png'],
        overview: 'The PROMAX series is engineered for high-speed production of complex 3D shapes. The dual-drive gantry system provides exceptional dynamics and rigid stability during simultaneous 5-axis movement.',
        specs: [
            ['Working Area', '3000 x 2000 x 550 mm'],
            ['Gantry System', 'Synchronized Dual Drive'],
            ['Spindle', 'High-Speed 5-Axis Head'],
            ['Rapid Traverse', '60 m/min'],
            ['ATC', '12-Position Linear'],
            ['Vacuum Pump', '250 m3/h std.']
        ],
        features: [
            { icon: '🚀', title: 'Dual-Drive Dynamics', desc: 'Synchronized servo drives on both sides of the bridge for perfect geometry at high feed rates.' },
            { icon: '🌀', title: '5-Axis Dual Head', desc: 'Simultaneous A/C axis interpolation for fluid 3D surfacing and trimming.' }
        ]
    },
    hb800: {
        id: 'hb800', brand: 'HOUFEK', label: 'Houfek HB 800 Oscillating Edge Sander',
        name: 'HB 800 Oscillating Edge Sander',
        subtitle: 'Houfek · Precision Edge Finishing',
        tags: ['Oscillation', 'Joinery', 'Czech Quality'],
        desc: 'Specialized edge sanding center with high-frequency oscillation for flawless mirror-finishes on edges.',
        img: 'HB_800/images/hero.png',
        gallery: ['HB_800/images/hero.png'],
        overview: 'The HB 800 is the industry standard for professional edge finishing. The active oscillation prevent heat buildup and belt clogging, ensuring a consistently smooth surface on solid wood and veneers.',
        specs: [
            ['Motor Power', '3.0 kW'],
            ['Sanding Unit', 'High-Freq Oscillating'],
            ['Tilting Table', '0 - 45° Precision Gear'],
            ['Belt Width', '200 mm'],
            ['Tensioning', 'Pneumatic System'],
            ['Extraction', 'Optimized Dual Ports']
        ],
        features: [
            { icon: '↔️', title: 'Active Edge Oscillation', desc: 'Mechanical stroke prevents burning and extends belt life by distributing wear evenly.' },
            { icon: '📐', title: 'Tilting Precision Table', desc: 'Heavy cast-iron table with indexed tilting for consistent beveled edge processing.' }
        ]
    },

    // ─── CASADEI-INDUSTRIA SERIES ───
    crh: {
        id: 'crh', brand: 'CASADEI-INDUSTRIA', label: 'Casadei CRH Copy Rounder',
        name: 'CRH Copy Rounder',
        subtitle: 'Casadei · Corner Finishing Solution',
        tags: ['Corner Rounding', 'Pneumatic', 'Italian'],
        desc: 'Hydro-pneumatic copy rounder for straight or shaped corners. Precision corner finishing for edgebanded panels.',
        img: 'CRH/images/hero.png',
        gallery: ['CRH/images/hero.png'],
        overview: 'The CRH is a specialized hydro-pneumatic copy rounder designed for rounding corners of edgebanded panels. It is ideal for shops looking for a dedicated, compact solution to achieve professional corner finishes without a full-scale CNC center.',
        specs: [
            ['Panel Thickness', '10 – 50 mm'],
            ['Edge Thickness', '0.4 – 3.0 mm'],
            ['Cutter Speed', '24,000 RPM'],
            ['Motor Power', '0.37 kW'],
            ['Air Pressure', '6-8 bar'],
            ['Weight', '100 kg']
        ],
        features: [
            { icon: '🔄', title: 'Hydro-Pneumatic Cycle', desc: 'Ensures smooth and consistent cutter movement for a perfect radius every time.' },
            { icon: '📏', title: 'Interchangeable Cutters', desc: 'Quickly switch between R=2mm and R=3mm cutters to match different edge profiles.' }
        ]
    },
    e321: {
        id: 'e321', brand: 'CASADEI-INDUSTRIA', label: 'Casadei E321 Automatic Edgebander',
        name: 'E321 Automatic',
        subtitle: 'Casadei · Entry-Level Excellence',
        tags: ['Edgebanding', 'Automatic', 'Small Shops'],
        desc: 'Automatic edgebander with lower hot-melt glue pot (EVA). Reliable Italian engineering in a compact footprint.',
        img: 'E321/images/hero.png',
        gallery: ['E321/images/hero.png'],
        overview: 'The E321 is the perfect entry point for growing workshops transitioning to automatic edgebanding. It offers a chain-free belt feed system and high-frequency motors for superior trimming quality.',
        specs: [
            ['Feed Speed', '7 m/min'],
            ['Panel Thickness', '10 – 45 mm'],
            ['Edge Thickness', '0.4 – 2.0 mm (coils)'],
            ['Min. Panel Width', '110 mm'],
            ['Min. Panel Length', '220 mm'],
            ['Glue Pot', 'Teflon-coated (EVA)']
        ],
        features: [
            { icon: '🪵', title: 'Belt Feed System', desc: 'Provides smooth panel transport through the machine for delicate surfaces.' },
            { icon: '🔥', title: 'Lower Glue Pot', desc: 'Optimized heating and glue application for standard EVA adhesives.' }
        ]
    },
    e350: {
        id: 'e350', brand: 'CASADEI-INDUSTRIA', label: 'Casadei E350-5 Chain Feed Edgebander',
        name: 'E350-5 Chain Feed',
        subtitle: 'Casadei · Compact Industrial Series',
        tags: ['Edgebanding', 'Chain Feed', 'Modular'],
        desc: 'Industrial compact edgebander with chain feed system and three free finishing spaces for ultimate versatility.',
        img: 'E350-5/images/hero.png',
        gallery: ['E350-5/images/hero.png'],
        overview: 'The E350-5 bridges the gap between workshop machines and industrial production. Its chain-link feed system ensures maximum panel grip, allowing for higher precision during trimming and scraping operations.',
        specs: [
            ['Feed Speed', '7 m/min'],
            ['Panel Thickness', '10 – 45 mm'],
            ['Edge Thickness', '0.4 – 2.0 mm'],
            ['Panel Feeding', 'Industrial Chain Link'],
            ['Finishing Units', '3 Free Spaces (Scraper, Buffing, etc.)'],
            ['Machine Length', 'Approx. 2.5 meters']
        ],
        features: [
            { icon: '⛓️', title: 'Industrial Chain Feed', desc: 'Superior panel stability compared to belt systems, essential for consistent finishing.' },
            { icon: '🛠️', title: 'Modular Finishing', desc: 'Configure with edge scrapers, glue scrapers, or buffing units in the reserved free spaces.' }
        ]
    },
    e450: {
        id: 'e450', brand: 'CASADEI-INDUSTRIA', label: 'Casadei E450 Pre-Milling Edgebander',
        name: 'E450 Performance',
        subtitle: 'Casadei · Precision Pre-Milling',
        tags: ['Edgebanding', 'Pre-Milling', 'Professional'],
        desc: 'Performance edgebander with Pre-Milling unit. Ensures a perfect glue line by prepping the panel edge with diamond cutters.',
        img: 'E450/images/hero.png',
        gallery: ['E450/images/hero.png'],
        overview: 'The E450 features a robust pre-milling unit with counter-rotating diamond tools. This eliminates chipping and panel imperfections before the glue is applied, ensuring a flawless invisible glue line.',
        specs: [
            ['Feed Speed', '7 m/min'],
            ['Panel Thickness', '10 – 45 mm'],
            ['Edge Thickness', '0.4 – 3.0 mm'],
            ['Pre-Milling Unit', 'Diamond tools std.'],
            ['Control Panel', 'Logic Control with Touch Interface'],
            ['Changeable Glue Pot', 'Interchangeable pot system']
        ],
        features: [
            { icon: '💎', title: 'Diamond Pre-Milling', desc: 'Resurfaces the panel edge just before gluing to eliminate any storage damage or rough cuts.' },
            { icon: '🎛️', title: 'Intuitive Logic Control', desc: 'Easily manage all machine functions and unit positioning from a central hub.' }
        ]
    },
    e550f: {
        id: 'e550f', brand: 'CASADEI-INDUSTRIA', label: 'Casadei E550F CRF Edgebander',
        name: 'E550F CRF Full',
        subtitle: 'Casadei · Corner Rounding Specialist',
        tags: ['Edgebanding', 'Corner Rounding', 'Pre-Milling'],
        desc: 'Full-feature edgebander with Pre-Milling and Corner Rounding (CR) unit for a complete factory finish in a single pass.',
        img: 'E550F_CRF/images/hero.png',
        gallery: ['E550F_CRF/images/hero.png'],
        overview: 'A complete manufacturing center in a compact footprint. The E550F CRF performs corner rounding in addition to pre-milling and standard trimming, making it the ultimate all-in-one solution for the modern shop.',
        specs: [
            ['Feed Speed', '7 m/min'],
            ['Panel Height', 'Up to 45 mm (Standard)'],
            ['Edge Thickness', '3.0 mm Max (Coils)'],
            ['Units', 'Pre-mill, Corner-round, Flush-trim, End-trim'],
            ['Corner Rounding', 'Integrated HF Motor system'],
            ['Control', 'PLC with 7" Color Touch Screen']
        ],
        features: [
            { icon: '🔄', title: 'Integrated Corner Rounder', desc: 'Automatically finishes the front and rear corners of panels for a luxury feel.' },
            { icon: '📐', title: 'All-In-One Cycle', desc: 'Eliminates the need for secondary manual corner rounding operations.' }
        ]
    },
    e550t: {
        id: 'e550t', brand: 'CASADEI-INDUSTRIA', label: 'Casadei E550T CRT Hybrid Edgebander',
        name: 'E550T CRT Advance',
        subtitle: 'Casadei · Hybrid Adhesion Technology',
        tags: ['PUR Glue', 'EVA Glue', 'Top Performance'],
        desc: 'Advanced edgebander with Hybrid Glue Pot for EVA and PUR adhesives. Moisture-resistant bonding for kitchen and bath panels.',
        img: 'E550T_CRT/images/hero.png',
        gallery: ['E550T_CRT/images/hero.png'],
        overview: 'The E550T CRT is designed for high-performance bonding. Its hybrid glue pot allows for easy switching between standard EVA and high-durability PUR adhesives, making it ideal for moisture-heavy environments like kitchens and bathrooms.',
        specs: [
            ['Adhesives', 'Hybrid EVA / PUR System'],
            ['Panel Height', 'Up to 60 mm (Optional)'],
            ['Edge thickness', '0.4 - 3 mm'],
            ['Pre-milling', 'Included with Diamond Tools'],
            ['Corner Rounding', 'Included'],
            ['Feed System', 'Reinforced Industrial Chain']
        ],
        features: [
            { icon: '🍯', title: 'Hybrid Glue Pot', desc: 'Quickly switch to PUR for moisture resistance without a complex machine overhaul.' },
            { icon: '🏭', title: 'Reinforced Structure', desc: 'Built to handle thicker panels and heavier production schedules.' }
        ]
    },
    v320: {
        id: 'v320', brand: 'CASADEI-INDUSTRIA', label: 'Casadei V320 Hot Air Edgebander',
        name: 'V320 Hot Air',
        subtitle: 'Casadei · Pre-Glued Specialist',
        tags: ['Hot Air', 'Pre-Glued', 'Compact'],
        desc: 'Zero-glue-pot automatic edgebander specifically for pre-glued edges. Uses high-performance hot-air blowers.',
        img: 'V320/images/hero.png',
        gallery: ['V320/images/hero.png'],
        overview: 'The V320 eliminates the hassle of glue pot maintenance by using a hot-air blower logic to reactivate pre-glued tape. It is an extremely clean and low-maintenance solution for specialized manufacturing.',
        specs: [
            ['Heating System', 'Leister Hot Air Blower'],
            ['Feed Speed', '5 m/min'],
            ['Panel Thickness', '10 – 50 mm'],
            ['Edge Thickness', '0.4 – 1.2 mm'],
            ['Maintenance', 'Non-gluing (No pot cleanup)'],
            ['Weight', 'Reduced for mobile/modular workshops']
        ],
        features: [
            { icon: '🌬️', title: 'Leister Blower Tech', desc: 'Reliable hot air reactivation ensures a clean, permanent bond without a glue pot.' },
            { icon: '🧼', title: 'Zero Maintenance', desc: 'No glue to burn, no pot to clean. Ideal for intermittent production.' }
        ]
    },
    kronos: {
        id: 'kronos', brand: 'CASADEI-INDUSTRIA', label: 'Casadei Kronos 60.0 Industrial Edgebander',
        name: 'Kronos 60.0 Heavy',
        subtitle: 'Casadei · Industrial High-Volume Powerhouse',
        tags: ['Mass Production', 'Industrial', 'High Speed'],
        desc: 'High-speed industrial flagship with multifunctional units and double-chain feeding system for 24/7 production.',
        img: 'Kronos_60/images/hero.png',
        gallery: ['Kronos_60/images/hero.png'],
        overview: 'The Kronos 60.0 is the flagship of the Casadei Industria range. It is designed for continuous 2 or 3-shift operation in industrial furniture factories, featuring the TRIA multifunctional unit for unprecedented throughput.',
        specs: [
            ['Feed Speed', 'Up to 12 m/min'],
            ['Panel Height', '60 mm'],
            ['Edge Coils', 'Up to 3 mm'],
            ['Machine Length', '3.6 meters'],
            ['Multifunctional Unit', 'TRIA End/Flush/Round logic'],
            ['Drive System', 'Industrial Double-Chain Feed']
        ],
        features: [
            { icon: '⚡', title: 'TRIA Multifunctional Unit', desc: 'Highly sophisticated unit that combines end-trimming, flush-trimming, and corner-rounding into a single high-speed group.' },
            { icon: '🏗️', title: 'Industrial Mono-block', desc: 'Extreme mechanical rigidity ensures precision even at maximum feed speeds.' }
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
    const isRoot = window.location.pathname.endsWith('index.html') && 
                   !window.location.pathname.includes('/KIMLA/') && 
                   !window.location.pathname.includes('/CASADEI_INDUSTRIA/') && 
                   !window.location.pathname.includes('/HOUFEK/') && 
                   !window.location.pathname.includes('/FIMAL/');
    const intent = window.currentIntent || 'General Enquiry';
    const m = MACHINES[window.currentMachineId];
    
    if (isRoot) {
        navScrollTo('contact');
    } else {
        // Better source detection
        let source = 'unknown';
        if (window.location.pathname.includes('/KIMLA/')) source = 'kimla';
        else if (window.location.pathname.includes('/CASADEI_INDUSTRIA/')) source = 'casadei';
        else if (window.location.pathname.includes('/HOUFEK/')) source = 'houfek';
        else if (window.location.pathname.includes('/FIMAL/')) source = 'fimal';
        
        // Redirect to root contact form with proper query/hash order
        window.location.href = `../index.html?source=${source}&intent=${encodeURIComponent(intent)}&machine=${encodeURIComponent(m ? m.name : '')}#contact`;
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
                    <div class="modal-img-main"><img src="${resolvePath(m.gallery[window.currentGalleryImg] || m.img, m.brand)}" alt="${m.name}"></div>
                    ${m.gallery.length > 1 ? `
                        <div class="modal-gallery-grid">
                            ${m.gallery.map((g, i) => `
                                <div class="modal-thumb ${i === window.currentGalleryImg ? 'active' : ''}" onclick="switchGallery(${i})">
                                    <img src="${resolvePath(g, m.brand)}" alt="Gallery">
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
                ${m.gallery.map(g => `<img src="${resolvePath(g, m.brand)}" onclick="window.open('${resolvePath(g, m.brand)}')" alt="Gallery Image">`).join('')}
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
        const logoPath = m.brand === 'CASADEI-INDUSTRIA' ? 'assets/img/logo_casadei.png' : `assets/img/logo_${m.brand.toLowerCase()}.png`;
        
        return `
            <div class="machine-card animate-on-scroll">
                <div class="machine-card-image" style="position: relative; overflow: hidden;">
                    <img src="${resolvePath(m.img, m.brand)}" alt="${m.name}" style="width: 100%; height: 200px; object-fit: cover;">
                    <img class="machine-card-logo" src="${resolvePath(logoPath, 'ROOT')}" alt="${m.brand}">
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
