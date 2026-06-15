/**
 * Arnavi Machines - Unified Machine Database & Modal Engine
 * Contains all technical specifications, feature lists, and gallery metadata 
 * for the 'View Details' modal experience.
 */

/* ─── CENTRALIZED NAVIGATION ENGINE ─── */

/* ─── HERO BUTTON ACTIONS ─── */

/** "Find Your Machine" → By Process tab */
function goToByProcess() {
    switchFinderMode('machine');
    navScrollTo('finder');
}

/** "End to End Solutions" dropdown → Production Lines tab, filtered by segment */
function goToProductionLines(segment) {
    closeSolutionsDropdown();
    switchFinderMode('lines');
    navScrollTo('finder');
    // Future: highlight the specific package card for the given segment
}

function toggleSolutionsDropdown(e) {
    e.stopPropagation();
    const btn  = document.getElementById('btn-solutions');
    const drop = document.getElementById('solutions-dropdown');
    const isOpen = drop.classList.contains('show');
    closeSolutionsDropdown();
    if (!isOpen) {
        drop.classList.add('show');
        btn.classList.add('open');
    }
}

function closeSolutionsDropdown() {
    const drop = document.getElementById('solutions-dropdown');
    const btn  = document.getElementById('btn-solutions');
    if (drop) drop.classList.remove('show');
    if (btn)  btn.classList.remove('open');
}

// Close dropdown when clicking anywhere outside
document.addEventListener('click', function(e) {
    const wrap = document.getElementById('solutions-wrap');
    if (wrap && !wrap.contains(e.target)) closeSolutionsDropdown();
});

/**
 * Switch the #finder section between "By Process" and "Production Lines" modes.
 * @param {'machine'|'lines'} mode
 */
function switchFinderMode(mode) {
    const panes = { machine: 'pane-machine', lines: 'pane-lines' };
    const tabs  = { machine: 'tab-btn-machine', lines: 'tab-btn-lines' };
    const subs  = {
        machine: 'Answer 3 quick questions → we show you the right machine',
        lines:   'Browse complete production line packages curated for your industry'
    };

    Object.keys(panes).forEach(k => {
        const pane = document.getElementById(panes[k]);
        const btn  = document.getElementById(tabs[k]);
        if (pane) pane.classList.toggle('hidden', k !== mode);
        if (btn)  btn.classList.toggle('active',  k === mode);
    });

    const sub = document.getElementById('finder-header-sub');
    if (sub) sub.textContent = subs[mode];
}

function navScrollTo(id) {
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
        // Find if we're in a subfolder
        const isSub = window.location.pathname.includes('/Manufacturer/');
        const prefix = isSub ? '../../' : '';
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

function resolvePath(path, machineBrand) {
    if (!path) return '';
    
    // If it's absolute or a full URL, return as is
    if (path.startsWith('http') || path.startsWith('/')) return path;

    const isSub = window.location.pathname.includes('/Manufacturer/');
    
    // Handle branding specific relative bases
    const brandBases = {
        'KIMLA': 'Manufacturer/KIMLA/',
        'CASADEI-INDUSTRIA': 'Manufacturer/CASADEI_INDUSTRIA/',
        'HOUFEK': 'Manufacturer/HOUFEK/',
        'FIMAL': 'Manufacturer/FIMAL/'
    };

    const machineFolder = brandBases[machineBrand];

    // IF WE ARE IN THE ROOT
    if (!isSub) {
        return (path.startsWith('assets') ? '' : (machineFolder || '')) + path;
    }

    // IF WE ARE IN A SUBFOLDER
    // Detect which folder we are in
    let currentFolder = '';
    const brands = ['KIMLA', 'CASADEI_INDUSTRIA', 'HOUFEK', 'FIMAL', 'ITALPRESSE', 'PUTSCH_MENICONI', 'VITAP'];
    for (const b of brands) {
        if (window.location.pathname.includes('/' + b + '/')) {
            currentFolder = 'Manufacturer/' + b + '/';
            break;
        }
    }

    if (machineFolder === currentFolder) {
        // We are already in the right folder for this machine's assets
        return path;
    } else {
        // We need to go up to root first (two levels: Manufacturer/Brand/)
        return '../../' + (path.startsWith('assets') ? '' : (machineFolder || '')) + path;
    }
}

// The MACHINES database is auto-generated and loaded dynamically from js/machines-data.js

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
                    <a class="btn btn-sm" style="background-color: #25D366; color: white; border: none; font-weight: 600;"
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
    const intentVal = intent || 'Consultation';
    modalCta.textContent = 'BOOK TECHNICAL CONSULTATION';
    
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
                    <div class="modal-quick-specs" style="margin-top: 24px;">
                        <strong style="display:block; margin-bottom: 12px; color: var(--navy);">Key Specs at a Glance:</strong>
                        <ul style="padding-left: 20px; color: #4b5563; line-height: 1.6;">
                            ${m.specs.slice(0, 5).map(s => `
                                <li style="margin-bottom: 4px;"><strong>${s[0]}:</strong> ${s[1]}</li>
                            `).join('')}
                        </ul>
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
    { m: 'wood', p: 'cutting', a: null, machine: 'large_area_milling', why: 'Kimla Industrial CNC Router — high-speed routing and cutting of wood, MDF, and panel materials.' },
    { m: 'wood', p: 'milling', a: null, machine: 'large_area_milling', why: 'Kimla Industrial CNC Router — 3D shaping, profiling, and machining of wood and composite panels.' },
    { m: 'wood', p: 'sanding', a: 'bespoke', machine: 'hb800', why: 'Houfek HB 800 Edge Sander — perfect for low-volume bespoke furniture finishing and edge sanding.' },
    { m: 'wood', p: 'sanding', a: 'standard_wood', machine: 'buldog9', why: 'Houfek Buldog 9 — the industrial standard for consistent wide belt calibrating and finish sanding.' },
    { m: 'wood', p: 'sanding', a: 'high_volume', machine: 'buldog9', why: 'Houfek Buldog 9 High-Throughput — configured with constant table height and double heads for continuous line production.' },
    { m: 'wood', p: 'edgebanding', a: 'bespoke', machine: 'e350', why: 'Casadei E350 Chain Feed Edgebander — compact and versatile high-quality Italian edgebanding for custom workshops.' },
    { m: 'wood', p: 'edgebanding', a: 'high_volume', machine: 'kronos', why: 'Casadei Kronos Series — heavy-duty industrial edgebanding for high-speed mass furniture production lines.' },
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
                    <button class="btn btn-gold" onclick="closeComparisonDirect(); navScrollTo('contact')">View Technical Specifications</button>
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

    // Use MACHINE_LIST if defined (on homepage), otherwise show all machines
    const list = (typeof MACHINE_LIST !== 'undefined') ? MACHINE_LIST : Object.keys(MACHINES);
    const filtered = list.map(id => MACHINES[id]).filter(Boolean);

    grid.innerHTML = filtered.map(m => {
        const brandKey = m.brand === 'CASADEI-INDUSTRIA' ? 'CASADEI_INDUSTRIA' : m.brand;
        const logoPath = `Manufacturer/${brandKey}/logo.png`;
        
        return `
            <div class="machine-card animate-on-scroll">
                <div class="machine-card-img">
                    <img src="${resolvePath(m.img, m.brand)}" alt="${m.name}">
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
                    <div class="machine-card-footer" style="flex-direction: column; align-items: stretch; gap: 8px; margin-top: 15px;">
                        <button class="view-details-btn" onclick="openMachineModal('${m.id}', 'Specs')">
                            VIEW TECHNICAL SPECIFICATIONS 
                            <i class="fas fa-arrow-right"></i>
                        </button>
                        <a class="whatsapp-btn" style="background-color: #25D366; color: white; display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 600; padding: 10px 16px; border-radius: 4px; font-size: 13px; text-decoration: none; transition: background-color 0.2s;" 
                           href="https://wa.me/919886099002?text=Hi%2C%20I%20am%20interested%20in%20learning%20more%20about%20the%20${m.brand}%20${encodeURIComponent(m.name)}." 
                           target="_blank" 
                           onclick="event.stopPropagation();">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.489 0 9.951-4.469 9.954-9.956.002-2.659-1.03-5.158-2.902-7.03C16.452 1.786 13.957 1.05 11.31 1.05 5.823 1.05 1.36 5.518 1.357 11.006c-.001 1.574.417 3.111 1.21 4.48L1.579 21.05l5.068-1.33v-.001c.001-.001.001-.001 0 0z"/></svg>
                            WhatsApp Us
                        </a>
                        ${m.badge ? `<span class="badge ${m.badgeClass}" style="align-self: center;">${m.badge}</span>` : ''}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function buildBrandMachineGrid(brand) {
    const grid = document.getElementById('machines-grid');
    if (!grid) return;

    const filtered = Object.values(MACHINES).filter(m => m.brand.toUpperCase() === brand.toUpperCase());
    
    grid.innerHTML = filtered.map(m => {
        const brandKey = m.brand === 'CASADEI-INDUSTRIA' ? 'CASADEI_INDUSTRIA' : m.brand;
        const logoPath = `Manufacturer/${brandKey}/logo.png`;
        
        return `
            <div class="machine-card animate-on-scroll">
                <div class="machine-card-img">
                    <img src="${resolvePath(m.img, m.brand)}" alt="${m.name}">
                    <img class="machine-card-logo" src="${resolvePath(logoPath, 'ROOT')}" alt="${m.brand}">
                    <div class="machine-brand-tag" style="display:none">${m.brand}</div>
                </div>
                <div class="machine-card-content" onclick="openMachineModal('${m.id}')">
                    <div class="machine-tags">
                        ${m.tags.slice(0, 2).map(t => `<span class="tag">${t}</span>`).join('')}
                    </div>
                    <h3>${m.name}</h3>
                    <p>${m.desc}</p>
                    <div class="machine-card-footer" style="flex-direction: column; align-items: stretch; gap: 8px; margin-top: 15px;">
                        <button class="view-details-btn" onclick="openMachineModal('${m.id}', 'Specs')">
                            VIEW TECHNICAL SPECIFICATIONS 
                            <i class="fas fa-arrow-right"></i>
                        </button>
                        <a class="whatsapp-btn" style="background-color: #25D366; color: white; display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 600; padding: 10px 16px; border-radius: 4px; font-size: 13px; text-decoration: none; transition: background-color 0.2s;" 
                           href="https://wa.me/919886099002?text=Hi%2C%20I%20am%20interested%20in%20learning%20more%20about%20the%20${m.brand}%20${encodeURIComponent(m.name)}." 
                           target="_blank" 
                           onclick="event.stopPropagation();">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.489 0 9.951-4.469 9.954-9.956.002-2.659-1.03-5.158-2.902-7.03C16.452 1.786 13.957 1.05 11.31 1.05 5.823 1.05 1.36 5.518 1.357 11.006c-.001 1.574.417 3.111 1.21 4.48L1.579 21.05l5.068-1.33v-.001c.001-.001.001-.001 0 0z"/></svg>
                            WhatsApp Us
                        </a>
                        ${m.badge ? `<span class="badge ${m.badgeClass}" style="align-self: center;">${m.badge}</span>` : ''}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}


// ── Video lightbox ──────────────────────────────────────────────────────
function openVideoModal(thumbnailVideo) {
    const src = thumbnailVideo.querySelector('source')
        ? thumbnailVideo.querySelector('source').src
        : thumbnailVideo.currentSrc;
    const overlay = document.getElementById('videoModalOverlay');
    const player  = document.getElementById('videoModalPlayer');
    player.src = src;
    overlay.classList.add('open');
    player.play().catch(() => {}); // autoplay may be blocked; user can press play
}

function closeVideoModal(event) {
    // Close when clicking the dark overlay backdrop (not the video box itself)
    if (event && event.target !== document.getElementById('videoModalOverlay') && event.target !== document.querySelector('.video-modal-close')) return;
    const overlay = document.getElementById('videoModalOverlay');
    const player  = document.getElementById('videoModalPlayer');
    player.pause();
    player.src = '';
    overlay.classList.remove('open');
}

// Escape key closes the modal
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeVideoModal(null);
});
