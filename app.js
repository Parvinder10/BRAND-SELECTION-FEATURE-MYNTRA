/* ==========================================================================
   MYNTRA UX REDESIGN CASE STUDY - PROTO-ENGINE (INTERACTIVE LOGIC)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. Intersection Observer Scroll Reveals
       ========================================== */
    const revealElements = document.querySelectorAll('.goal-card, .methodology-card, .survey-charts-container, .figma-chassis, .slider-wrapper');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.1
    });

    revealElements.forEach(el => {
        // Initial state set in JS to prevent flickering
        el.style.opacity = '0';
        el.style.transform = 'translateY(25px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
        revealObserver.observe(el);
    });


    /* ==========================================
       2. Draggable Before / After Feed Slider
       ========================================== */
    const container = document.querySelector('.before-after-container');
    const afterSlide = document.querySelector('.after-slide');
    const handle = document.querySelector('.slider-handle');
    const handleButton = document.querySelector('.handle-button');
    
    let isDragging = false;

    // Core drag positioning math
    const updateSliderPosition = (clientX) => {
        const rect = container.getBoundingClientRect();
        const offsetX = clientX - rect.left;
        let percentage = (offsetX / rect.width) * 100;
        
        // Constrain boundaries between 0% and 100%
        if (percentage < 0) percentage = 0;
        if (percentage > 100) percentage = 100;

        afterSlide.style.width = `${percentage}%`;
        handle.style.left = `${percentage}%`;
    };

    // Event Listeners for Slider Dragging
    const onStart = (e) => {
        isDragging = true;
        e.preventDefault();
    };

    const onMove = (e) => {
        if (!isDragging) return;
        
        let clientX;
        if (e.type === 'touchmove') {
            clientX = e.touches[0].clientX;
        } else {
            clientX = e.clientX;
        }
        updateSliderPosition(clientX);
    };

    const onEnd = () => {
        isDragging = false;
    };

    // Mouse Listeners
    handleButton.addEventListener('mousedown', onStart);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);

    // Touch Listeners
    handleButton.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onEnd);

    // Dynamic sizing helper to prevent squishing on resize
    window.addEventListener('resize', () => {
        const screen = document.querySelector('.after-slide .slide-screen');
        if (screen) {
            screen.style.width = `${container.offsetWidth}px`;
        }
    });
    // Set initial layout width
    const screen = document.querySelector('.after-slide .slide-screen');
    if (screen) {
        screen.style.width = `${container.offsetWidth}px`;
    }


    /* =======================================================
       3. Interactive Figma Workspace Fidelities Switcher
       ======================================================= */
    
    // Wireframe content representations depending on active state
    const fidelityData = {
        lofi: {
            title: "Low-Fidelity Interactive Wireframes",
            label: "Redesign Blueprint Concept (Low-Fi)",
            desc: "Low-Fidelity structural wireframes representing the initial layout skeleton. Built using rough boundaries, dashed vectors, and placeholder shapes to organize the information architecture and button positioning before deciding on visual design details.",
            frames: [
                {
                    label: "1. Splash Onboarding Gate",
                    html: `<div class="wireframe-lofi" style="display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; height:100%; box-sizing:border-box; padding:10px;">
                            <div style="text-align:center;">
                                <div class="lofi-circle" style="width:40px; height:40px; margin:0 auto 12px; border:2px dashed #888; display:flex; align-items:center; justify-content:center; font-size:14px; font-weight:bold; color:#888;">M</div>
                                <div class="lofi-text-line" style="width:70%; margin:8px auto;"></div>
                                <div class="lofi-text-line" style="width:50%; margin:0 auto;"></div>
                            </div>
                           </div>`
                },
                {
                    label: "2. Secure Login Portal",
                    html: `<div class="wireframe-lofi">
                            <div style="margin-bottom:12px;">
                                <div class="lofi-circle" style="width:24px; height:24px; margin-bottom:8px; border:2px dashed #888; display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:bold; color:#888;">M</div>
                                <div class="lofi-text-line" style="width:60%;"></div>
                            </div>
                            <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:12px;">
                                <div style="border:1.5px dashed #888; height:22px; padding:4px; font-size:8px; color:#888; display:flex; align-items:center;">[INPUT: PHONE]</div>
                                <div style="border:1.5px dashed #888; height:22px; padding:4px; font-size:8px; color:#888; display:flex; align-items:center;">[INPUT: OTP]</div>
                            </div>
                            <div style="display:flex; flex-direction:column; gap:6px;">
                                <div class="lofi-box" style="height:22px; margin:0; font-size:8px; font-weight:bold;">[LOGIN]</div>
                                <div class="lofi-box" style="height:22px; margin:0; font-size:8px;">[GOOGLE AUTH]</div>
                            </div>
                           </div>`
                },
                {
                    label: "3. Original Home Feed",
                    html: `<div class="wireframe-lofi">
                            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1.5px dashed #888; padding-bottom:6px; margin-bottom:8px;">
                                <span style="font-size:8px; font-weight:bold; color:#888;">[M]</span>
                                <div style="flex:1; margin:0 8px; height:14px; border:1.5px dashed #888; border-radius:3px;"></div>
                                <div class="lofi-circle" style="width:14px; height:14px;"></div>
                            </div>
                            <div class="lofi-box" style="height:50px; margin-bottom:8px; font-size:8px; display:flex; align-items:center; justify-content:center;">[GENERIC SALE BANNER]</div>
                            <div style="border:1.5px dashed #888; padding:6px; border-radius:4px; margin-bottom:6px;">
                                <div class="lofi-text-line" style="width:40%;"></div>
                                <div style="display:flex; gap:6px;">
                                    <div style="border:1px dashed #ccc; width:45px; height:45px; display:flex; align-items:center; justify-content:center; font-size:6px; color:#ccc;">[ITEM]</div>
                                    <div style="border:1px dashed #ccc; width:45px; height:45px; display:flex; align-items:center; justify-content:center; font-size:6px; color:#ccc;">[ITEM]</div>
                                </div>
                            </div>
                           </div>`
                },
                {
                    label: "4. Brand Selection",
                    html: `<div class="wireframe-lofi">
                            <div style="margin-bottom:8px; text-align:center;">
                                <div class="lofi-text-line" style="width:80%; margin:4px auto;"></div>
                                <div class="lofi-text-line" style="width:50%; margin:0 auto;"></div>
                            </div>
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:8px;">
                                <div style="border:1.5px dashed #888; padding:4px; font-size:7px; text-align:center;">[Nike]</div>
                                <div style="border:1.5px dashed #888; padding:4px; font-size:7px; text-align:center;">[Zara]</div>
                                <div style="border:1.5px dashed #888; padding:4px; font-size:7px; text-align:center;">[H&M]</div>
                                <div style="border:1.5px dashed #888; padding:4px; font-size:7px; text-align:center;">[Puma]</div>
                            </div>
                            <div class="lofi-box" style="height:22px; margin-top:auto; font-weight:bold; font-size:8px;">[CONTINUE]</div>
                           </div>`
                },
                {
                    label: "5. Brand Curated PLP",
                    html: `<div class="wireframe-lofi">
                            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1.5px dashed #888; padding-bottom:6px; margin-bottom:8px;">
                                <span style="font-size:8px; font-weight:bold; color:#888;">[M]</span>
                                <div style="flex:1; margin:0 8px; height:14px; border:1.5px dashed #888; border-radius:3px;"></div>
                            </div>
                            <div style="display:flex; gap:4px; margin-bottom:8px;">
                                <div style="border:1px dashed #888; font-size:6px; padding:2px;">[Nike X]</div>
                                <div style="border:1px dashed #888; font-size:6px; padding:2px;">[Zara X]</div>
                            </div>
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;">
                                <div style="border:1px dashed #888; height:70px; display:flex; flex-direction:column; justify-content:center; align-items:center; font-size:7px; color:#888;">
                                    <div class="lofi-circle" style="width:16px; height:16px; border-style:dashed;"></div>
                                    <span>[Product]</span>
                                </div>
                                <div style="border:1px dashed #888; height:70px; display:flex; flex-direction:column; justify-content:center; align-items:center; font-size:7px; color:#888;">
                                    <div class="lofi-circle" style="width:16px; height:16px; border-style:dashed;"></div>
                                    <span>[Product]</span>
                                </div>
                            </div>
                           </div>`
                },
                {
                    label: "6. Curated Homepage Feed",
                    html: `<div class="wireframe-lofi">
                            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1.5px dashed #888; padding-bottom:6px; margin-bottom:8px;">
                                <span style="font-size:8px; font-weight:bold; color:#888;">[M]</span>
                                <div style="flex:1; margin:0 8px; height:14px; border:1.5px dashed #888; border-radius:3px;"></div>
                            </div>
                            <div class="lofi-box" style="height:60px; margin-bottom:8px; font-size:8px; display:flex; flex-direction:column; justify-content:center; border-color:var(--color-primary);">
                                <strong>[PERSONALIZED BANNER]</strong>
                                <span style="font-size:6px;">[Nike & Zara Curation]</span>
                            </div>
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;">
                                <div style="border:1.5px dashed #888; padding:4px; height:45px; font-size:6px;">[Nike shoe Card]</div>
                                <div style="border:1.5px dashed #888; padding:4px; height:45px; font-size:6px;">[Zara jacket Card]</div>
                            </div>
                           </div>`
                }
            ],
            layers: [
                `<div class="layer-item active"><i class="fa-solid fa-mobile-screen-button"></i> Frame 1: Splash Onboarding</div>`,
                `<div class="layer-item"><i class="fa-solid fa-mobile-screen-button"></i> Frame 2: Sign-In Gate</div>`,
                `<div class="layer-item"><i class="fa-solid fa-mobile-screen-button"></i> Frame 3: Baseline Home Feed</div>`,
                `<div class="layer-item"><i class="fa-solid fa-mobile-screen-button"></i> Frame 4: Brand Preferences</div>`,
                `<div class="layer-item"><i class="fa-solid fa-mobile-screen-button"></i> Frame 5: Curated Catalog</div>`,
                `<div class="layer-item"><i class="fa-solid fa-mobile-screen-button"></i> Frame 6: Tailored Home</div>`
            ],
            properties: `<div class="property-group">
                            <h5>Frame Properties</h5>
                            <div class="property-row"><span class="property-label">Width</span><span class="property-value">200px (x6)</span></div>
                            <div class="property-row"><span class="property-label">Height</span><span class="property-value">400px</span></div>
                            <div class="property-row"><span class="property-label">Fidelity</span><span class="property-value" style="color:var(--color-primary)">Low Fidelity</span></div>
                        </div>
                        <div class="property-group">
                            <h5>Stroke Parameters</h5>
                            <div class="property-row"><span class="property-label">Vector Style</span><span class="property-value">Dashed Outline</span></div>
                            <div class="property-row"><span class="property-label">Color</span><span class="property-value"><span class="figma-color-box" style="background:#888888;"></span> #888888</span></div>
                        </div>`
        },
        midfi: {
            title: "Mid-Fidelity Wireframes Grayscale",
            label: "Digital Layout Wireframe (Mid-Fi)",
            desc: "Mid-Fidelity grayscale wireframes. Focuses strictly on the structural balance, interface layout, and usability flow of the brand selection features, without any colors or branding assets to prevent aesthetic bias.",
            frames: [
                {
                    label: "1. Splash Onboarding Gate",
                    html: `<div class="wireframe-midfi" style="display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; height:100%; box-sizing:border-box; padding:10px;">
                            <div style="display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; width:100%;">
                                <div class="midfi-avatar" style="width:36px; height:36px; background:#b0b8c6; margin-bottom:12px; display:flex; align-items:center; justify-content:center; color:#fff; font-size:16px; font-weight:bold;">M</div>
                                <div class="midfi-search" style="width:100px; height:12px; background:#d3d9e3; margin-bottom:6px; margin-left:auto; margin-right:auto;"></div>
                                <div class="midfi-search" style="width:70px; height:8px; background:#e2e6ed; margin-left:auto; margin-right:auto;"></div>
                            </div>
                           </div>`
                },
                {
                    label: "2. Secure Login Portal",
                    html: `<div class="wireframe-midfi">
                            <div style="margin-bottom:12px;">
                                <div class="midfi-avatar" style="width:20px; height:20px; margin-bottom:8px;"></div>
                                <div class="midfi-search" style="width:80%; height:10px; background:#d3d9e3; margin-bottom:4px;"></div>
                                <div class="midfi-search" style="width:50%; height:6px; background:#e2e6ed;"></div>
                            </div>
                            <div style="display:flex; flex-direction:column; gap:6px; margin-bottom:16px;">
                                <div style="border:1px solid #c8ced9; background:#fff; border-radius:4px; height:22px; padding:4px; display:flex; align-items:center;"><div class="midfi-search" style="width:70%; height:6px; background:#e8ecf2;"></div></div>
                                <div style="border:1px solid #c8ced9; background:#fff; border-radius:4px; height:22px; padding:4px; display:flex; align-items:center;"><div class="midfi-search" style="width:40%; height:6px; background:#e8ecf2;"></div></div>
                            </div>
                            <div style="background:#555; height:24px; border-radius:4px; display:flex; align-items:center; justify-content:center; color:#fff; font-size:8px; font-weight:600;">Sign In</div>
                           </div>`
                },
                {
                    label: "3. Original Home Feed",
                    html: `<div class="wireframe-midfi">
                            <div class="midfi-header" style="margin-bottom:8px;">
                                <span style="font-weight:bold; font-size:10px; color:#555;">Myntra</span>
                                <div class="midfi-search" style="height:14px; margin-left:6px;"></div>
                            </div>
                            <div class="midfi-card" style="height:55px; background:#e0e4ec; margin-bottom:8px; padding:8px;">
                                <div class="midfi-search" style="width:80%; height:8px; background:#b0b8c6; margin-bottom:4px;"></div>
                                <div class="midfi-search" style="width:50%; height:6px; background:#c8ced9;"></div>
                            </div>
                            <div class="midfi-card" style="margin:0; flex:1;">
                                <div class="midfi-search" style="width:60%; height:8px; background:#ccc; margin-bottom:8px;"></div>
                                <div style="display:flex; gap:6px;">
                                    <div class="midfi-placeholder" style="width:45px; height:45px;"></div>
                                    <div class="midfi-placeholder" style="width:45px; height:45px;"></div>
                                </div>
                            </div>
                           </div>`
                },
                {
                    label: "4. Brand Selection",
                    html: `<div class="wireframe-midfi">
                            <div style="margin-bottom:12px; text-align:center;">
                                <div class="midfi-search" style="width:80%; height:10px; background:#b0b8c6; margin:0 auto 4px;"></div>
                                <div class="midfi-search" style="width:50%; height:6px; background:#d3d9e3; margin:0 auto;"></div>
                            </div>
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:12px;">
                                <div class="midfi-card" style="margin:0; padding:6px; display:flex; align-items:center; gap:4px; border-color:#0077b5;">
                                    <div style="width:8px; height:8px; border-radius:100px; background:#0077b5;"></div>
                                    <span style="font-size:7px; font-weight:bold;">Nike</span>
                                </div>
                                <div class="midfi-card" style="margin:0; padding:6px; display:flex; align-items:center; gap:4px; border-color:#0077b5;">
                                    <div style="width:8px; height:8px; border-radius:100px; background:#0077b5;"></div>
                                    <span style="font-size:7px; font-weight:bold;">Zara</span>
                                </div>
                                <div class="midfi-card" style="margin:0; padding:6px; display:flex; align-items:center; gap:4px;">
                                    <div style="width:8px; height:8px; border-radius:100px; background:#ccc;"></div>
                                    <span style="font-size:7px; color:#555;">H&M</span>
                                </div>
                                <div class="midfi-card" style="margin:0; padding:6px; display:flex; align-items:center; gap:4px;">
                                    <div style="width:8px; height:8px; border-radius:100px; background:#ccc;"></div>
                                    <span style="font-size:7px; color:#555;">Puma</span>
                                </div>
                            </div>
                            <div style="background:#555; height:24px; border-radius:4px; display:flex; align-items:center; justify-content:center; color:#fff; font-size:8px; font-weight:600; margin-top:auto;">Continue</div>
                           </div>`
                },
                {
                    label: "5. Brand Curated PLP",
                    html: `<div class="wireframe-midfi">
                            <div class="midfi-header" style="margin-bottom:8px;">
                                <span style="font-weight:bold; font-size:10px; color:#555;">Catalog</span>
                            </div>
                            <div style="display:flex; gap:4px; margin-bottom:8px;">
                                <div style="background:#ccc; border-radius:10px; font-size:6px; padding:2px 6px; font-weight:bold;">Nike</div>
                                <div style="background:#ccc; border-radius:10px; font-size:6px; padding:2px 6px; font-weight:bold;">Zara</div>
                            </div>
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                                <div class="midfi-card" style="margin:0; padding:4px; height:85px; display:flex; flex-direction:column; gap:4px;">
                                    <div class="midfi-placeholder" style="height:50px;"></div>
                                    <div class="midfi-search" style="width:70%; height:6px; background:#666;"></div>
                                    <div class="midfi-search" style="width:40%; height:6px; background:#999;"></div>
                                </div>
                                <div class="midfi-card" style="margin:0; padding:4px; height:85px; display:flex; flex-direction:column; gap:4px;">
                                    <div class="midfi-placeholder" style="height:50px;"></div>
                                    <div class="midfi-search" style="width:60%; height:6px; background:#666;"></div>
                                    <div class="midfi-search" style="width:40%; height:6px; background:#999;"></div>
                                </div>
                            </div>
                           </div>`
                },
                {
                    label: "6. Curated Homepage Feed",
                    html: `<div class="wireframe-midfi">
                            <div class="midfi-header" style="margin-bottom:8px;">
                                <span style="font-weight:bold; font-size:10px; color:#555;">Myntra</span>
                                <div class="midfi-search" style="height:14px; margin-left:6px;"></div>
                            </div>
                            <div class="midfi-card" style="height:65px; background:#d7dbdf; margin-bottom:8px; padding:8px; border-color:#0077b5;">
                                <div class="midfi-search" style="width:70%; height:8px; background:#0077b5; margin-bottom:4px;"></div>
                                <div class="midfi-search" style="width:90%; height:6px; background:#888; margin-bottom:4px;"></div>
                                <div class="midfi-search" style="width:40%; height:6px; background:#aa8;"></div>
                            </div>
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                                <div class="midfi-card" style="margin:0; padding:6px; height:55px;">
                                    <div class="midfi-search" style="width:80%; height:6px; background:#666; margin-bottom:4px;"></div>
                                    <div class="midfi-search" style="width:50%; height:6px; background:#999;"></div>
                                </div>
                                <div class="midfi-card" style="margin:0; padding:6px; height:55px;">
                                    <div class="midfi-search" style="width:70%; height:6px; background:#666; margin-bottom:4px;"></div>
                                    <div class="midfi-search" style="width:50%; height:6px; background:#999;"></div>
                                </div>
                            </div>
                           </div>`
                }
            ],
            layers: [
                `<div class="layer-item active"><i class="fa-solid fa-mobile-screen-button"></i> Frame 1: Splash Onboarding</div>`,
                `<div class="layer-item"><i class="fa-solid fa-mobile-screen-button"></i> Frame 2: Sign-In Gate</div>`,
                `<div class="layer-item"><i class="fa-solid fa-mobile-screen-button"></i> Frame 3: Baseline Home Feed</div>`,
                `<div class="layer-item"><i class="fa-solid fa-mobile-screen-button"></i> Frame 4: Brand Preferences</div>`,
                `<div class="layer-item"><i class="fa-solid fa-mobile-screen-button"></i> Frame 5: Curated Catalog</div>`,
                `<div class="layer-item"><i class="fa-solid fa-mobile-screen-button"></i> Frame 6: Tailored Home</div>`
            ],
            properties: `<div class="property-group">
                            <h5>Frame Properties</h5>
                            <div class="property-row"><span class="property-label">Width</span><span class="property-value">200px (x6)</span></div>
                            <div class="property-row"><span class="property-label">Height</span><span class="property-value">400px</span></div>
                            <div class="property-row"><span class="property-label">Fidelity</span><span class="property-value" style="color:var(--color-primary)">Mid Fidelity</span></div>
                        </div>
                        <div class="property-group">
                            <h5>Fill Parameters</h5>
                            <div class="property-row"><span class="property-label">Background</span><span class="property-value"><span class="figma-color-box" style="background:#f0f2f5;"></span> #F0F2F5</span></div>
                            <div class="property-row"><span class="property-label">Grayscale Accent</span><span class="property-value"><span class="figma-color-box" style="background:#b0b8c6;"></span> #B0B8C6</span></div>
                        </div>`
        },
                hifi: {
            title: "High-Fidelity Visual Mockups",
            label: "Polished Interface Design (Hi-Fi)",
            desc: "High-Fidelity full color layouts. Outlines the actual visual style, typographic weights, card elevations, and color schemes using Myntra's crimson-to-coral gradient accent system.",
            frames: [
                {
                    label: "1. Splash Onboarding Gate",
                    html: `<div class="hifi-scaled-screen">
                            <div class="sandbox-screen active" style="padding: 0; position: relative; height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;">
                                <div class="splash-logo-animated" style="background: #ffffff; box-shadow: 0 8px 24px rgba(255, 63, 108, 0.25); border-radius: 12px; width: 100px; height: 48px; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px;">
                                    <img src="assets/myntra_logo.svg" alt="Myntra Logo" style="height: 28px; width: auto; vertical-align: middle;">
                                </div>
                                <span class="splash-subtitle" style="margin-top: 4px; color: #FF3F6C; font-weight: 600;">Fashion. Your way.</span>
                            </div>
                           </div>`
                },
                {
                    label: "2. Secure Login Portal",
                    html: `<div class="hifi-scaled-screen">
                            <div class="sandbox-screen active" style="padding: 0; position: relative; height: 100%; display: flex; flex-direction: column;">
                                <div class="login-header">
                                    <span class="login-heading">Login / Sign Up</span>
                                    <p>Welcome to Myntra. Let's personalize your feed.</p>
                                </div>
                                <div class="login-form">
                                    <div class="form-group">
                                        <label>Phone Number</label>
                                        <input type="text" value="+91 98765 43210" readonly>
                                    </div>
                                    <div class="form-group">
                                        <label>Password</label>
                                        <input type="password" value="••••••••" readonly>
                                        <span class="forgot-pass">Forgot password?</span>
                                    </div>
                                    <button class="btn-sandbox-primary animate-pulse">Login</button>
                                    
                                    <div class="form-divider">
                                        <span>or continue with</span>
                                    </div>
                                    
                                    <div class="oauth-buttons">
                                        <button class="btn-oauth-sandbox"><i class="fab fa-google"></i> Google</button>
                                        <button class="btn-oauth-sandbox"><i class="fas fa-phone"></i> OTP</button>
                                    </div>
                                </div>
                                <div class="login-footer">
                                    New to Myntra? <span class="highlight">Create Account</span>
                                </div>
                            </div>
                           </div>`
                },
                {
                    label: "3. Original Home Feed",
                    html: `<div class="hifi-scaled-screen" style="background:#F5F5F6;">
                            <div class="sandbox-screen active flex-column" style="padding: 0; position: relative; height: 100%;">
                                <!-- Status bar & Title bar -->
                                <div class="app-top-nav" style="margin-top: 0;">
                                    <div class="sandbox-app-bar">
                                        <div style="background: #ffffff; padding: 3px 6px; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center; height: 18px; box-sizing: border-box; box-shadow: 0 2px 5px rgba(0,0,0,0.15);">
                                            <img src="assets/myntra_logo.svg" alt="Myntra Logo" style="height: 11px; width: auto; vertical-align: middle;">
                                        </div>
                                        <div class="app-bar-icons">
                                            <i class="fas fa-search"></i>
                                            <i class="far fa-heart"></i>
                                            <i class="fas fa-shopping-bag"></i>
                                        </div>
                                    </div>
                                    <div class="app-category-scroll">
                                        <span class="active">Women</span> <span>Men</span> <span>Kids</span> <span>Home</span> <span>Beauty</span>
                                    </div>
                                </div>

                                <!-- Body Content -->
                                <div class="app-body-content" style="margin: 12px 0 0 0; padding: 0;">
                                    
                                    <!-- Personalization Onboarding Banner Card -->
                                    <div class="introduced-feature-banner animate-glow-pulse" style="margin-bottom: 16px;">
                                        <div class="glow-box-bg"></div>
                                        <div class="feature-banner-inner">
                                            <span class="feat-badge">NEW ON MYNTRA</span>
                                            <h4>Tailored Banners & Bestsellers</h4>
                                            <p>Select your favorite brands upfront and get curated feeds, deals, and product segments.</p>
                                            <button class="btn-get-started-intro">
                                                Get Started <i class="fas fa-arrow-right"></i>
                                            </button>
                                        </div>
                                    </div>

                                    <!-- Standard elements below -->
                                    <div class="home-ad-banner">
                                        <div class="banner-gradient-1"></div>
                                        <div class="banner-details">
                                            <span class="sale-badge">END OF SEASON SALE</span>
                                            <h2>50% - 80% OFF</h2>
                                            <span>Shop top trending styles</span>
                                        </div>
                                    </div>

                                    <div class="sandbox-trending-section">
                                        <h4>TRENDING NOW</h4>
                                        <div class="circle-categories">
                                            <div class="circle-item"><div class="circle-pic pic-dress"></div><span>Dresses</span></div>
                                            <div class="circle-item"><div class="circle-pic pic-tshirt"></div><span>T-Shirts</span></div>
                                            <div class="circle-item"><div class="circle-pic pic-jeans"></div><span>Jeans</span></div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Dynamic Bottom Navigation -->
                                <div class="app-bottom-nav" style="margin: 0 0 -16px 0;">
                                    <button class="bottom-nav-item active"><i class="fas fa-home"></i><span>Home</span></button>
                                    <button class="bottom-nav-item"><i class="fas fa-th-large"></i><span>Categories</span></button>
                                    <button class="bottom-nav-item"><i class="fas fa-play-circle"></i><span>Studio</span></button>
                                    <button class="bottom-nav-item"><i class="far fa-user"></i><span>Profile</span></button>
                                </div>
                            </div>
                           </div>`
                },
                {
                    label: "4. Brand Selection",
                    html: `<div class="hifi-scaled-screen">
                            <div class="sandbox-screen active flex-column" style="padding: 0; position: relative; height: 100%;">
                                <div class="brand-sel-header">
                                    <h3>Choose Brands You Love</h3>
                                    <p>Select 3 or more brands to tailor your home feed experience.</p>
                                </div>
                                
                                <div class="brand-selection-grid-container">
                                    <div class="brand-select-grid">
                                        <!-- Nike -->
                                        <div class="brand-grid-card active" data-brand="Nike">
                                            <div class="brand-card-logo">Nike</div>
                                            <div class="card-select-check"><i class="fas fa-check"></i></div>
                                        </div>
                                        <!-- Zara -->
                                        <div class="brand-grid-card active" data-brand="Zara">
                                            <div class="brand-card-logo">Zara</div>
                                            <div class="card-select-check"><i class="fas fa-check"></i></div>
                                        </div>
                                        <!-- H&M -->
                                        <div class="brand-grid-card active" data-brand="H&M">
                                            <div class="brand-card-logo">H&M</div>
                                            <div class="card-select-check"><i class="fas fa-check"></i></div>
                                        </div>
                                        <!-- Puma -->
                                        <div class="brand-grid-card" data-brand="Puma">
                                            <div class="brand-card-logo">Puma</div>
                                            <div class="card-select-check"><i class="fas fa-check"></i></div>
                                        </div>
                                        <!-- Adidas -->
                                        <div class="brand-grid-card" data-brand="Adidas">
                                            <div class="brand-card-logo">Adidas</div>
                                            <div class="card-select-check"><i class="fas fa-check"></i></div>
                                        </div>
                                        <!-- Roadster -->
                                        <div class="brand-grid-card" data-brand="Roadster">
                                            <div class="brand-card-logo">Roadster</div>
                                            <div class="card-select-check"><i class="fas fa-check"></i></div>
                                        </div>
                                        <!-- Levi's -->
                                        <div class="brand-grid-card" data-brand="Levi's">
                                            <div class="brand-card-logo">Levi's</div>
                                            <div class="card-select-check"><i class="fas fa-check"></i></div>
                                        </div>
                                        <!-- Mango -->
                                        <div class="brand-grid-card" data-brand="Mango">
                                            <div class="brand-card-logo">Mango</div>
                                            <div class="card-select-check"><i class="fas fa-check"></i></div>
                                        </div>
                                        <!-- Jack & Jones -->
                                        <div class="brand-grid-card" data-brand="Jack & Jones">
                                            <div class="brand-card-logo">J&J</div>
                                            <div class="card-select-check"><i class="fas fa-check"></i></div>
                                        </div>
                                    </div>
                                </div>

                                <div class="brand-sel-footer">
                                    <div class="brand-counter">Selected: <span>3</span> / 3</div>
                                    <button class="btn-sandbox-primary">Continue</button>
                                    <span class="skip-link">Skip for now</span>
                                </div>
                            </div>
                           </div>`
                },
                {
                    label: "5. Brand Curated PLP",
                    html: `<div class="hifi-scaled-screen" style="background:#F5F5F6;">
                            <div class="sandbox-screen active flex-column" style="padding: 0; position: relative; height: 100%;">
                                <div class="app-top-nav" style="margin-top: 0;">
                                    <div class="sandbox-app-bar justify-between">
                                        <div class="app-back-btn"><i class="fas fa-arrow-left"></i> Brands</div>
                                        <div class="app-bar-icons">
                                            <i class="fas fa-search"></i>
                                            <i class="fas fa-shopping-bag"></i>
                                        </div>
                                    </div>
                                    <div class="app-category-scroll">
                                        <span class="active">All</span> <span>Men</span> <span>Women</span> <span>Kids</span> <span>Beauty</span>
                                    </div>
                                </div>

                                <div class="app-body-content" style="margin: 12px 0 0 0; padding: 0;">
                                    <div class="segment-title-container">
                                        <h4>EXPLORE YOUR BRANDS</h4>
                                        <p>Dynamic catalog curated specifically for your tastes.</p>
                                    </div>
                                    
                                    <div class="sandbox-grid-products scroll-padding">
                                        <div class="sim-prod-card">
                                            <div class="prod-img img-nike"></div>
                                            <span class="brand-name">Nike</span>
                                            <span class="prod-name">Air Zoom Winflo 10</span>
                                            <span class="prod-price">₹8,495</span>
                                        </div>
                                        <div class="sim-prod-card">
                                            <div class="prod-img img-zara"></div>
                                            <span class="brand-name">Zara</span>
                                            <span class="prod-name">Double-Breasted Blazer</span>
                                            <span class="prod-price">₹8,990</span>
                                        </div>
                                        <div class="sim-prod-card">
                                            <div class="prod-img img-zara"></div>
                                            <span class="brand-name">H&M</span>
                                            <span class="prod-name">Relaxed Fit Premium Hood</span>
                                            <span class="prod-price">₹2,299</span>
                                        </div>
                                        <div class="sim-prod-card">
                                            <div class="prod-img img-nike"></div>
                                            <span class="brand-name">Nike</span>
                                            <span class="prod-name">Air Max SC Sneakers</span>
                                            <span class="prod-price">₹5,995</span>
                                        </div>
                                    </div>
                                </div>

                                <!-- Dynamic Bottom Navigation -->
                                <div class="app-bottom-nav" style="margin: 0 0 -16px 0;">
                                    <button class="bottom-nav-item"><i class="fas fa-home"></i><span>Home</span></button>
                                    <button class="bottom-nav-item active"><i class="fas fa-th-large"></i><span>Categories</span></button>
                                    <button class="bottom-nav-item"><i class="fas fa-play-circle"></i><span>Studio</span></button>
                                    <button class="bottom-nav-item"><i class="far fa-user"></i><span>Profile</span></button>
                                </div>
                            </div>
                           </div>`
                },
                {
                    label: "6. Curated Homepage Feed",
                    html: `<div class="hifi-scaled-screen" style="background:#F5F5F6;">
                            <div class="sandbox-screen active flex-column" style="padding: 0; position: relative; height: 100%;">
                                <div class="app-top-nav" style="margin-top: 0;">
                                    <div class="sandbox-app-bar">
                                        <div style="background: #ffffff; padding: 3px 6px; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center; height: 18px; box-sizing: border-box; box-shadow: 0 2px 5px rgba(0,0,0,0.15);">
                                            <img src="assets/myntra_logo.svg" alt="Myntra Logo" style="height: 11px; width: auto; vertical-align: middle;">
                                        </div>
                                        <div class="app-bar-icons">
                                            <i class="fas fa-search"></i>
                                            <i class="far fa-heart"></i>
                                            <i class="fas fa-shopping-bag"></i>
                                        </div>
                                    </div>
                                    <div class="app-category-scroll">
                                        <span class="active">Women</span> <span>Men</span> <span>Kids</span> <span>Home</span> <span>Beauty</span>
                                    </div>
                                </div>

                                <div class="app-body-content" style="margin: 12px 0 0 0; padding: 0;">
                                    
                                    <!-- Curator Banner: Updates dynamically -->
                                    <div class="personalized-curator-banner">
                                        <div class="banner-gradient-personalized"></div>
                                        <div class="banner-details">
                                            <span class="sale-badge-personal">PERSONALIZED OFFER</span>
                                            <h2>NIKE, ZARA & H&M</h2>
                                            <p>Premium curations from your favorite brands up to 40% OFF.</p>
                                        </div>
                                    </div>

                                    <!-- Segment horizontal scroll chips -->
                                    <div class="personalized-pills-scroll" style="margin-bottom: 12px;">
                                        <span class="personal-chip">Nike</span>
                                        <span class="personal-chip">Zara</span>
                                        <span class="personal-chip">H&M</span>
                                    </div>

                                    <!-- Personal products recommendations -->
                                    <div class="sandbox-trending-section">
                                        <h4>CURATED FOR YOU</h4>
                                        <div class="sandbox-grid-products">
                                            <div class="sim-prod-card">
                                                <div class="prod-img img-nike"></div>
                                                <span class="brand-name">Nike</span>
                                                <span class="prod-name">Air Zoom Winflo 10</span>
                                                <span class="prod-price">₹8,495</span>
                                            </div>
                                            <div class="sim-prod-card">
                                                <div class="prod-img img-zara"></div>
                                                <span class="brand-name">Zara</span>
                                                <span class="prod-name">Double-Breasted Blazer</span>
                                                <span class="prod-price">₹8,990</span>
                                            </div>
                                            <div class="sim-prod-card">
                                                <div class="prod-img img-zara"></div>
                                                <span class="brand-name">H&M</span>
                                                <span class="prod-name">Relaxed Fit Premium Hood</span>
                                                <span class="prod-price">₹2,299</span>
                                            </div>
                                            <div class="sim-prod-card">
                                                <div class="prod-img img-nike"></div>
                                                <span class="brand-name">Nike</span>
                                                <span class="prod-name">Air Max SC Sneakers</span>
                                                <span class="prod-price">₹5,995</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Dynamic Bottom Navigation -->
                                <div class="app-bottom-nav" style="margin: 0 0 -16px 0;">
                                    <button class="bottom-nav-item active"><i class="fas fa-home"></i><span>Home</span></button>
                                    <button class="bottom-nav-item"><i class="fas fa-th-large"></i><span>Categories</span></button>
                                    <button class="bottom-nav-item"><i class="fas fa-play-circle"></i><span>Studio</span></button>
                                    <button class="bottom-nav-item"><i class="far fa-user"></i><span>Profile</span></button>
                                </div>
                            </div>
                           </div>`
                }
            ],
            layers: [
                `<div class="layer-item active"><i class="fa-solid fa-mobile-screen-button"></i> Frame 1: Splash Onboarding</div>`,
                `<div class="layer-item"><i class="fa-solid fa-mobile-screen-button"></i> Frame 2: Sign-In Gate</div>`,
                `<div class="layer-item"><i class="fa-solid fa-mobile-screen-button"></i> Frame 3: Baseline Home Feed</div>`,
                `<div class="layer-item"><i class="fa-solid fa-mobile-screen-button"></i> Frame 4: Brand Preferences</div>`,
                `<div class="layer-item"><i class="fa-solid fa-mobile-screen-button"></i> Frame 5: Curated Catalog</div>`,
                `<div class="layer-item"><i class="fa-solid fa-mobile-screen-button"></i> Frame 6: Tailored Home</div>`
            ],
            properties: `<div class="property-group">
                            <h5>Frame Properties</h5>
                            <div class="property-row"><span class="property-label">Width</span><span class="property-value">200px (x6)</span></div>
                            <div class="property-row"><span class="property-label">Height</span><span class="property-value">400px</span></div>
                            <div class="property-row"><span class="property-label">Fidelity</span><span class="property-value" style="color:var(--color-primary)">High Fidelity</span></div>
                        </div>
                        <div class="property-group">
                            <h5>Fill Parameters</h5>
                            <div class="property-row"><span class="property-label">Background</span><span class="property-value"><span class="figma-color-box" style="background:#ffffff; border:1px solid #d4d5d9;"></span> #FFFFFF</span></div>
                            <div class="property-row"><span class="property-label">Active Accent</span><span class="property-value"><span class="figma-color-box" style="background:#ff3f6c;"></span> #FF3F6C</span></div>
                        </div>`
        }
    };

    const figmaFidelityToggles = document.querySelectorAll('.figma-fidelity-toggle');
    const figmaArtboardsLayout = document.getElementById('figmaArtboardsLayout');
    const figmaLayersList = document.getElementById('figmaLayersList');
    const figmaPropertiesBar = document.getElementById('figmaPropertiesBar');
    const fidelityDescTitle = document.getElementById('fidelityDescTitle');
    const fidelityDescText = document.getElementById('fidelityDescText');

    figmaFidelityToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            // Remove active classes
            figmaFidelityToggles.forEach(t => {
                t.classList.remove('active-blue');
                t.style.background = '#2c2c2c';
                t.style.border = '1px solid #444';
            });

            // Set active toggle visual
            toggle.classList.add('active-blue');
            toggle.style.background = 'var(--color-primary)';
            toggle.style.border = 'none';

            const fidelityKey = toggle.getAttribute('data-fidelity');
            const data = fidelityData[fidelityKey];

            // Trigger canvas loading animation before re-rendering
            figmaArtboardsLayout.style.opacity = '0.3';
            
            setTimeout(() => {
                figmaArtboardsLayout.style.opacity = '1';
                
                // Clear and render all 6 frames side-by-side
                figmaArtboardsLayout.innerHTML = '';
                data.frames.forEach(frame => {
                    const artboard = document.createElement('div');
                    artboard.className = `figma-artboard-frame ${fidelityKey === 'hifi' ? 'figma-hifi-mode' : ''}`;
                    artboard.innerHTML = `
                        <div class="figma-artboard-label">${frame.label}</div>
                        <div class="wireframe-container">
                            ${frame.html}
                        </div>
                    `;
                    figmaArtboardsLayout.appendChild(artboard);
                });

                // Rebuild Layers Panel List
                figmaLayersList.innerHTML = data.layers.join('');

                // Rebuild Properties inspector
                figmaPropertiesBar.innerHTML = data.properties;

                // Update Description Cards below editor
                fidelityDescTitle.innerHTML = `<i class="fa-solid fa-mobile-screen"></i> ${data.title}`;
                fidelityDescText.textContent = data.desc;
            }, 250);
        });
    });

    // Initialize the default workspace render (High Fidelity)
    const defaultFidelityToggle = document.querySelector('.figma-fidelity-toggle[data-fidelity="hifi"]');
    if (defaultFidelityToggle) {
        defaultFidelityToggle.click();
    }


    /* ==========================================
       4. Live Mobile Onboarding Phone Emulator
       ========================================== */
    
    // Core Prototype State Manager
    let splashTimeout = null;
    let selectedBrands = [];
    const minBrandsRequired = 3;

    // Emulator UI Screen Elements
    const screens = {
        splash: document.getElementById('screen-splash'),
        login: document.getElementById('screen-login'),
        originalHome: document.getElementById('screen-original-home'),
        brandSelection: document.getElementById('screen-brand-selection'),
        brandWise: document.getElementById('screen-brand-wise'),
        personalizedHome: document.getElementById('screen-personalized-home')
    };

    // Instructions Steps and Active Badge references
    const stageBadge = document.getElementById('current-screen-badge');
    const instructionSteps = {
        splash: document.getElementById('inst-splash'),
        login: document.getElementById('inst-login'),
        original: document.getElementById('inst-original'),
        brands: document.getElementById('inst-brands'),
        brandwise: document.getElementById('inst-brandwise'),
        personalhome: document.getElementById('inst-personalhome')
    };

    // Mock Catalog Products Database
    const catalogProducts = [
        // Nike Products
        { brand: 'Nike', name: 'Air Zoom Winflo 10', price: '₹8,495', category: 'Men', img: 'shoe' },
        { brand: 'Nike', name: 'Sportswear Therma-FIT', price: '₹4,995', category: 'Men', img: 'hoodie' },
        { brand: 'Nike', name: 'Air Max SC Sneakers', price: '₹5,995', category: 'Women', img: 'shoe' },
        
        // Zara Products
        { brand: 'Zara', name: 'Double-Breasted Blazer', price: '₹8,990', category: 'Women', img: 'suit' },
        { brand: 'Zara', name: 'Oversized Linen Shirt', price: '₹2,990', category: 'Men', img: 'shirt' },
        { brand: 'Zara', name: 'Pleated Suit Trousers', price: '₹4,590', category: 'Men', img: 'pants' },
        
        // H&M Products
        { brand: 'H&M', name: 'Relaxed Fit Premium Hood', price: '₹2,299', category: 'Men', img: 'hoodie' },
        { brand: 'H&M', name: 'Linen-blend Resort Shirt', price: '₹1,499', category: 'Men', img: 'shirt' },
        { brand: 'H&M', name: 'A-Line Satin Skirt', price: '₹1,999', category: 'Women', img: 'dress' },
        
        // Puma Products
        { brand: 'Puma', name: 'Smash V2 Classic Sneakers', price: '₹3,999', category: 'Men', img: 'shoe' },
        { brand: 'Puma', name: 'Evostripe Track Jacket', price: '₹4,499', category: 'Men', img: 'hoodie' },
        
        // Adidas Products
        { brand: 'Adidas', name: 'Stan Smith Classic Shoes', price: '₹7,999', category: 'Women', img: 'shoe' },
        { brand: 'Adidas', name: 'Superstar Track Pants', price: '₹4,599', category: 'Men', img: 'pants' },
        
        // Roadster Products
        { brand: 'Roadster', name: 'Casual Washed Denim Shirt', price: '₹1,399', category: 'Men', img: 'shirt' },
        { brand: 'Roadster', name: 'Standard Regular Cotton Tee', price: '₹599', category: 'Men', img: 'shirt' },
        
        // Levi's Products
        { brand: 'Levi\'s', name: '511 Slim Washed Jeans', price: '₹3,799', category: 'Men', img: 'pants' },
        { brand: 'Levi\'s', name: 'Original Denim Trucker Jacket', price: '₹4,999', category: 'Men', img: 'suit' },
        
        // Mango Products
        { brand: 'Mango', name: 'Floral Print Midi Dress', price: '₹5,590', category: 'Women', img: 'dress' },
        { brand: 'Mango', name: 'Ribbed Knitted Cardigan', price: '₹3,990', category: 'Women', img: 'hoodie' },
        
        // Jack & Jones Products
        { brand: 'Jack & Jones', name: 'Premium Cotton Polo Shirt', price: '₹1,299', category: 'Men', img: 'shirt' },
        { brand: 'Jack & Jones', name: 'Core Graphic Print Tee', price: '₹899', category: 'Men', img: 'shirt' }
    ];

    // Navigation Switch Screen Helper
    const showScreen = (activeScreenKey) => {
        // Clear any pending auto-transition
        if (splashTimeout) {
            clearTimeout(splashTimeout);
            splashTimeout = null;
        }

        // Toggle Active Classes on Dynamic Screens
        Object.keys(screens).forEach(key => {
            if (key === activeScreenKey) {
                screens[key].classList.add('active');
            } else {
                screens[key].classList.remove('active');
            }
        });

        // Update Controller Badges and Side Guides
        Object.keys(instructionSteps).forEach(key => {
            instructionSteps[key].classList.remove('active');
        });

        if (activeScreenKey === 'splash') {
            stageBadge.textContent = 'Splash Screen';
            instructionSteps.splash.classList.add('active');
            
            // Automatically transition to login after 2 seconds
            splashTimeout = setTimeout(() => {
                showScreen('login');
            }, 2000);
        } else if (activeScreenKey === 'login') {
            stageBadge.textContent = 'Login Onboarding';
            instructionSteps.login.classList.add('active');
        } else if (activeScreenKey === 'originalHome') {
            stageBadge.textContent = 'Original Baseline Home';
            instructionSteps.original.classList.add('active');
        } else if (activeScreenKey === 'brandSelection') {
            stageBadge.textContent = 'Brand Preference Grid';
            instructionSteps.brands.classList.add('active');
        } else if (activeScreenKey === 'brandWise') {
            stageBadge.textContent = 'Brand Wise Catalog';
            instructionSteps.brandwise.classList.add('active');
        } else if (activeScreenKey === 'personalizedHome') {
            stageBadge.textContent = 'Tailored Home Feed';
            instructionSteps.personalhome.classList.add('active');
        }
    };

    /* Screen 1 -> Screen 2 Transitions (Auto transitioned) */

    /* Screen 2 -> Screen 3 Transitions */
    document.getElementById('login-submit-btn').addEventListener('click', () => {
        showScreen('originalHome');
        // Scroll original homepage back to top
        document.getElementById('original-home-body').scrollTop = 0;
    });

    /* Screen 3 -> Screen 4 Transitions */
    document.getElementById('feature-get-started-btn').addEventListener('click', () => {
        showScreen('brandSelection');
    });

    /* Screen 4 Setup: Brand selection cards click logic */
    const brandCards = document.querySelectorAll('.brand-grid-card');
    const brandCountSpan = document.getElementById('brand-select-count');
    const continueBtn = document.getElementById('brands-continue-btn');

    brandCards.forEach(card => {
        card.addEventListener('click', () => {
            const brandName = card.getAttribute('data-brand');
            
            if (card.classList.contains('active')) {
                // Deselect brand
                card.classList.remove('active');
                selectedBrands = selectedBrands.filter(b => b !== brandName);
            } else {
                // Select brand
                card.classList.add('active');
                selectedBrands.push(brandName);
            }

            // Update Counter Text
            brandCountSpan.textContent = selectedBrands.length;

            // Enable or Disable continue buttons
            if (selectedBrands.length >= minBrandsRequired) {
                continueBtn.classList.remove('disabled');
                continueBtn.disabled = false;
            } else {
                continueBtn.classList.add('disabled');
                continueBtn.disabled = true;
            }
        });
    });

    // Continue to Catalog
    continueBtn.addEventListener('click', () => {
        generateBrandWiseCatalog();
        showScreen('brandWise');
    });

    // Skip selections flow
    document.getElementById('brands-skip-btn').addEventListener('click', () => {
        // Fallback default brand list if they skip
        selectedBrands = ['Nike', 'Zara', 'H&M'];
        generateBrandWiseCatalog();
        showScreen('brandWise');
    });

    // Back button inside brandwise view
    document.getElementById('brandwise-back-btn').addEventListener('click', () => {
        showScreen('brandSelection');
    });


    /* ==============================================================
       Dynamic Catalog Generator Engine & Personalized Layout Update
       ============================================================== */
    
    const generateBrandWiseCatalog = () => {
        const catalogContainer = document.getElementById('brandwise-products-container');
        catalogContainer.innerHTML = ''; // Reset grid

        // Filter products matching user's selections
        const userProducts = catalogProducts.filter(item => selectedBrands.includes(item.brand));
        
        if (userProducts.length === 0) {
            catalogContainer.innerHTML = '<div style="grid-column: span 2; text-align: center; padding: 40px 0; color: #AEBACD;">No preferred products loaded.</div>';
            return;
        }

        userProducts.forEach(prod => {
            const itemHTML = `
                <div class="sim-prod-card animate-glow-pulse">
                    <div class="prod-img ${getDynamicProdClass(prod.brand, prod.img)}"></div>
                    <span class="brand-name">${prod.brand}</span>
                    <span class="prod-name">${prod.name}</span>
                    <span class="prod-price">${prod.price}</span>
                </div>
            `;
            catalogContainer.insertAdjacentHTML('beforeend', itemHTML);
        });
    };

    // Helper to generate dynamic CSS styles inside simulator mockups
    const getDynamicProdClass = (brand, imgType) => {
        if (brand === 'Nike' || brand === 'Puma' || brand === 'Adidas') return 'img-nike'; // sport gradient
        if (brand === 'Zara' || brand === 'H&M' || brand === 'Mango') return 'img-zara';   // apparel gradient
        return 'img-zara'; // fallback standard
    };

    // Click "Home" Nav bar inside brand wise feed
    document.getElementById('brandwise-home-nav').addEventListener('click', () => {
        generatePersonalizedHome();
        showScreen('personalizedHome');
        document.getElementById('personalized-home-body').scrollTop = 0;
    });

    // Generate Custom Personalized Homepage Banners and recommendations
    const generatePersonalizedHome = () => {
        // Dynamic banner copy based on primary selected brands
        const bannerTitle = document.getElementById('personalized-banner-title');
        const bannerSubtitle = document.getElementById('personalized-banner-subtitle');
        
        if (selectedBrands.length > 0) {
            const primaryBrand = selectedBrands[0];
            const secondaryBrand = selectedBrands[1] || selectedBrands[0];
            bannerTitle.textContent = `${primaryBrand.toUpperCase()} & ${secondaryBrand.toUpperCase()}`;
            bannerSubtitle.textContent = `Premium curations from your favorite brands up to 40% OFF.`;
        } else {
            bannerTitle.textContent = `YOUR EXCLUSIVE COUTURE`;
            bannerSubtitle.textContent = `Curated lists tailored exactly to your styles.`;
        }

        // Generate brand selection chips in top row
        const pillsContainer = document.getElementById('personalized-pills-list');
        pillsContainer.innerHTML = '';
        selectedBrands.forEach(brand => {
            pillsContainer.insertAdjacentHTML('beforeend', `<span class="personal-chip">${brand}</span>`);
        });

        // Load recommended feeds
        const recommendationContainer = document.getElementById('personal-home-products');
        recommendationContainer.innerHTML = '';

        // Select up to 4 products from selected list to display on Home
        const userProducts = catalogProducts.filter(item => selectedBrands.includes(item.brand)).slice(0, 4);
        
        userProducts.forEach(prod => {
            const itemHTML = `
                <div class="sim-prod-card">
                    <div class="prod-img ${getDynamicProdClass(prod.brand, prod.img)}"></div>
                    <span class="brand-name">${prod.brand}</span>
                    <span class="prod-name">${prod.name}</span>
                    <span class="prod-price">${prod.price}</span>
                </div>
            `;
            recommendationContainer.insertAdjacentHTML('beforeend', itemHTML);
        });
    };

    // Category button in personalized Home returns to brandwise Catalog
    document.getElementById('personal-categories-nav-btn').addEventListener('click', () => {
        generateBrandWiseCatalog();
        showScreen('brandWise');
    });

    // Reset prototype flow to start
    const resetPrototype = () => {
        selectedBrands = [];
        brandCards.forEach(c => c.classList.remove('active'));
        brandCountSpan.textContent = '0';
        continueBtn.classList.add('disabled');
        continueBtn.disabled = true;
        showScreen('splash');
    };

    document.getElementById('reset-proto-btn').addEventListener('click', resetPrototype);

    /* ==========================================
       5. Interactive Screen Breakdown Handlers
       ========================================== */
    
    // SCREEN 1: Splash & Login Form Toggle
    const bdS1Splash = document.getElementById('bd-s1-splash');
    const bdS1Login = document.getElementById('bd-s1-login');
    const bdS1Success = document.getElementById('bd-s1-success');
    const bdOtpGroup = document.getElementById('bd-otp-group');
    const bdS1LoginBtn = document.getElementById('bd-s1-login-btn');

    if (bdS1Splash && bdS1Login && bdS1Success) {
        // Tab buttons elements
        const tabSplashBtn = document.getElementById('bd-s1-btn-splash');
        const tabLoginBtn = document.getElementById('bd-s1-btn-login');

        const switchBdS1Tab = (activeTab) => {
            if (activeTab === 'splash') {
                tabSplashBtn.classList.add('active');
                tabSplashBtn.style.color = '#FF3F6C';
                tabLoginBtn.classList.remove('active');
                tabLoginBtn.style.color = '#7E818C';

                bdS1Splash.style.display = 'flex';
                bdS1Login.style.display = 'none';
                bdS1Success.style.display = 'none';
            } else {
                tabLoginBtn.classList.add('active');
                tabLoginBtn.style.color = '#FF3F6C';
                tabSplashBtn.classList.remove('active');
                tabSplashBtn.style.color = '#7E818C';

                bdS1Splash.style.display = 'none';
                bdS1Login.style.display = 'flex';
                bdS1Success.style.display = 'none';
            }
        };

        // Tab click listeners
        tabSplashBtn.addEventListener('click', () => switchBdS1Tab('splash'));
        tabLoginBtn.addEventListener('click', () => switchBdS1Tab('login'));

        // Go Back to Splash button inside Login Card
        document.getElementById('bd-s1-back-to-splash').addEventListener('click', () => {
            switchBdS1Tab('splash');
        });

        // Form Trigger: Get OTP -> Confirm Login -> Success State
        bdS1LoginBtn.addEventListener('click', () => {
            if (bdOtpGroup.style.display === 'none') {
                bdOtpGroup.style.display = 'block';
                bdS1LoginBtn.textContent = 'Confirm Login';
            } else {
                bdS1Login.style.display = 'none';
                bdS1Success.style.display = 'flex';
            }
        });

        // Reset Screen 1 State
        document.getElementById('bd-s1-reset-btn').addEventListener('click', () => {
            bdS1Success.style.display = 'none';
            bdOtpGroup.style.display = 'none';
            bdS1LoginBtn.textContent = 'Get OTP';
            switchBdS1Tab('splash');
        });
    }

    // SCREEN 2: Invitation Banner Slide-Up Modal
    const bdS2Invite = document.getElementById('bd-s2-invite');
    const bdS2Modal = document.getElementById('bd-s2-modal');
    const bdS2CloseModal = document.getElementById('bd-s2-close-modal');

    if (bdS2Invite && bdS2Modal && bdS2CloseModal) {
        // Open Slide-up Modal
        bdS2Invite.addEventListener('click', () => {
            bdS2Modal.style.display = 'block';
        });

        // Close Slide-up Modal
        bdS2CloseModal.addEventListener('click', (e) => {
            e.stopPropagation(); // prevent re-triggering invite click
            bdS2Modal.style.display = 'none';
        });
    }

    // SCREEN 3: Brand Selection Grid Counter & Activation
    const bdS3Tiles = document.querySelectorAll('#bd-screen-3 .bd-brand-tile');
    const bdS3Count = document.getElementById('bd-s3-count');
    const bdS3Progress = document.getElementById('bd-s3-progress');
    const bdS3Apply = document.getElementById('bd-s3-apply');
    const bdS3Toast = document.getElementById('bd-s3-toast');

    if (bdS3Tiles.length > 0 && bdS3Count && bdS3Progress && bdS3Apply) {
        let bdSelected = [];

        bdS3Tiles.forEach(tile => {
            tile.addEventListener('click', () => {
                const brand = tile.getAttribute('data-brand');
                
                if (tile.classList.contains('selected')) {
                    tile.classList.remove('selected');
                    bdSelected = bdSelected.filter(b => b !== brand);
                } else {
                    tile.classList.add('selected');
                    bdSelected.push(brand);
                }

                // Update counter and progress bar
                const count = bdSelected.length;
                bdS3Count.textContent = count;
                const progressPercent = Math.min(100, (count / 3) * 100);
                bdS3Progress.style.width = progressPercent + '%';

                // Toggle Apply button activation
                if (count >= 3) {
                    bdS3Apply.classList.remove('disabled');
                    bdS3Apply.disabled = false;
                } else {
                    bdS3Apply.classList.add('disabled');
                    bdS3Apply.disabled = true;
                }
            });
        });

        // Apply Selection triggers Toast Notification
        bdS3Apply.addEventListener('click', () => {
            if (bdS3Toast) {
                bdS3Toast.style.display = 'block';
                setTimeout(() => {
                    bdS3Toast.style.display = 'none';
                }, 2000);
            }
        });
    }

    // SCREEN 4: Product Catalog Chip Filter
    const bdChips = document.querySelectorAll('#bd-screen-4 .bd-chip');
    const bdProducts = document.querySelectorAll('#bd-s4-products .bd-product-card');
    const bdBannerTitle = document.getElementById('bd-s4-banner-title');

    if (bdChips.length > 0 && bdProducts.length > 0) {
        bdChips.forEach(chip => {
            chip.addEventListener('click', () => {
                // Toggle active chip style
                bdChips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');

                const filter = chip.getAttribute('data-filter');

                // Update curated banner header name dynamically
                if (bdBannerTitle) {
                    if (filter === 'all') {
                        bdBannerTitle.textContent = 'YOUR FAVORITES';
                    } else {
                        bdBannerTitle.textContent = `${filter.toUpperCase()} EXCLUSIVES`;
                    }
                }

                // Filter products list
                bdProducts.forEach(prod => {
                    const brand = prod.getAttribute('data-brand');
                    if (filter === 'all' || brand === filter) {
                        prod.style.display = 'flex';
                    } else {
                        prod.style.display = 'none';
                    }
                });
            });
        });
    }

    // Start the simulator on splash screen to trigger auto transition
    showScreen('splash');

});

