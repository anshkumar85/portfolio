/**
 * REDMAGIC UNIVERSAL CYBERPUNK SCROLL REVEAL ENGINE
 * Drives scroll-triggered reveals across sections, cards, specs, and benchmarks.
 * Hero images and the angled speed demonstrator chassis are preserved with their original styling and hover effects.
 */

(function () {
    'use strict';

    function initPageScrollAnimations() {
        const path = window.location.pathname.toLowerCase();
        const isPhone = path.includes('phone-detail');
        const isTablet = path.includes('tab-details');
        const isProductDetail = path.includes('charger-detail') || path.includes('case-detail') || path.includes('tempered-glass-detail');
        const isIndex = !isPhone && !isTablet && !isProductDetail;

        // =========================================================
        // 1. PAGE SPECIFIC AUTOMATIC ELEMENT TAGGING
        // =========================================================

        if (isProductDetail) {
            // --- PRODUCT DETAIL PAGES (CHARGER, CASE, TEMPERED GLASS) ---
            document.querySelectorAll('.rm-bento-card, .rm-feature-row, .rm-benchmark-card, .rm-specs-row, .rm-faq-item').forEach((el) => {
                if (!el.classList.contains('scroll-reveal')) {
                    el.classList.add('scroll-reveal', 'reveal-up');
                }
            });
        }

        if (isIndex) {
            // --- LANDING / HOME PAGE ---
            // Tablet Hero Text (Hero image .tabimg is left completely untouched)
            const tabHeroText = document.querySelector('#tablets .herotext');
            if (tabHeroText) {
                tabHeroText.classList.add('scroll-reveal', 'reveal-left');
                const h1 = tabHeroText.querySelector('h1');
                const sub = tabHeroText.querySelector('.fs-3');
                const p = tabHeroText.querySelector('p:not(.fs-3)');
                const price = tabHeroText.querySelector('.d-flex.align-items-end');
                const btns = tabHeroText.querySelector('.d-flex.flex-wrap.gap-2');
                if (h1) h1.classList.add('scroll-reveal', 'reveal-left', 'stagger-1');
                if (sub) sub.classList.add('scroll-reveal', 'reveal-left', 'stagger-2');
                if (p) p.classList.add('scroll-reveal', 'reveal-left', 'stagger-3');
                if (price) price.classList.add('scroll-reveal', 'reveal-left', 'stagger-4');
                if (btns) btns.classList.add('scroll-reveal', 'reveal-up', 'stagger-5');
            }

            // Phone Hero Text (Hero image .phoneimg is left completely untouched)
            const phoneHeroText = document.querySelector('#phone-hero .herotext');
            if (phoneHeroText) {
                phoneHeroText.classList.add('scroll-reveal', 'reveal-left');
                const h1 = phoneHeroText.querySelector('h1');
                const sub = phoneHeroText.querySelector('.fs-3');
                const p = phoneHeroText.querySelector('p:not(.fs-3)');
                const price = phoneHeroText.querySelector('.d-flex.align-items-end');
                const btns = phoneHeroText.querySelector('.d-flex.flex-wrap.gap-2');
                if (h1) h1.classList.add('scroll-reveal', 'reveal-left', 'stagger-1');
                if (sub) sub.classList.add('scroll-reveal', 'reveal-left', 'stagger-2');
                if (p) p.classList.add('scroll-reveal', 'reveal-left', 'stagger-3');
                if (price) price.classList.add('scroll-reveal', 'reveal-left', 'stagger-4');
                if (btns) btns.classList.add('scroll-reveal', 'reveal-up', 'stagger-5');
            }

            // Phone Variations Section
            const variationHeader = document.querySelector('.variation-section > .row.align-items-end');
            if (variationHeader) {
                const hLeft = variationHeader.querySelector('.col-12.col-lg-7');
                const hRight = variationHeader.querySelector('.col-12.col-lg-5');
                if (hLeft) hLeft.classList.add('scroll-reveal', 'reveal-up');
                if (hRight) hRight.classList.add('scroll-reveal', 'reveal-up', 'stagger-2');
            }

            document.querySelectorAll('.phone-variation-card').forEach((card, i) => {
                card.classList.add('scroll-reveal', 'reveal-glow', 'stagger-' + ((i % 4) + 1));
            });

            // Cooling and Accessories
            const coolingSection = document.querySelector('#cooling-ecosystem');
            if (coolingSection) {
                const cols = coolingSection.querySelectorAll('.col-12.col-md-6');
                if (cols[0]) cols[0].classList.add('scroll-reveal', 'reveal-left');
                if (cols[1]) cols[1].classList.add('scroll-reveal', 'reveal-right', 'stagger-2');
            }

            const sliderPills = document.querySelector('.slider-indicators-pills');
            if (sliderPills) sliderPills.classList.add('scroll-reveal', 'reveal-scale');
        }

        if (isPhone) {
            // --- PHONE DETAIL PAGE ---
            // (Hero phone image .phone-img-hero and #heroPhoneWrap are left completely untouched)

            const thumbList = document.getElementById('thumbList');
            if (thumbList) thumbList.classList.add('scroll-reveal', 'reveal-left');

            const actionCard = document.querySelector('.horizontal-action-card');
            if (actionCard) actionCard.classList.add('scroll-reveal', 'reveal-up', 'stagger-2');

            const heroInfoCol = document.querySelector('.phone-hero .col-12.col-lg-6.order-1');
            if (heroInfoCol) {
                const title = heroInfoCol.querySelector('#heroTitle');
                const variant = heroInfoCol.querySelector('#heroVariant');
                const price = heroInfoCol.querySelector('.price-display');
                const ctas = heroInfoCol.querySelector('.cta-group');
                const stats = heroInfoCol.querySelector('.quick-stats');
                if (title) title.classList.add('scroll-reveal', 'reveal-right', 'stagger-1');
                if (variant) variant.classList.add('scroll-reveal', 'reveal-right', 'stagger-2');
                if (price) price.classList.add('scroll-reveal', 'reveal-right', 'stagger-3');
                if (ctas) ctas.classList.add('scroll-reveal', 'reveal-up', 'stagger-4');
                if (stats) stats.classList.add('scroll-reveal', 'reveal-up', 'stagger-5');
            }

            // Flagship showcase chip & title
            const showcaseHero = document.querySelector('.flagship-showcase-section .showcase-hero-title');
            if (showcaseHero) showcaseHero.classList.add('scroll-reveal', 'reveal-up');

            const showcaseChips = document.querySelector('.showcase-chips-display');
            if (showcaseChips) showcaseChips.classList.add('scroll-reveal', 'reveal-scale', 'stagger-2');

            // Built to Outrun
            const chipGlowCard = document.querySelector('.chip-glow-card');
            if (chipGlowCard) chipGlowCard.classList.add('scroll-reveal', 'reveal-left');

            document.querySelectorAll('.outrun-kpi-item').forEach((item, idx) => {
                item.classList.add('scroll-reveal', 'reveal-up', 'stagger-' + ((idx % 4) + 1));
            });

            // NOTE: .speed-phone-chassis is deliberately EXCLUDED so its 3D angle and hover effect work 100% as designed

            // Feature rows
            document.querySelectorAll('.feature-showcase-row').forEach((row, idx) => {
                row.classList.add('scroll-reveal', idx % 2 === 0 ? 'reveal-left' : 'reveal-right');
            });

            // Victory phone chassis
            const victoryChassis = document.querySelector('.victory-phone-chassis');
            if (victoryChassis) victoryChassis.classList.add('scroll-reveal', 'reveal-scale');

            // Telemetry benchmark
            const telemetryNumCards = document.querySelectorAll('.benchmark-stat-card');
            telemetryNumCards.forEach((c, idx) => {
                c.classList.add('scroll-reveal', 'reveal-left', 'stagger-' + (idx + 1));
            });

            const chartBox = document.querySelector('.benchmark-chart-box');
            if (chartBox) chartBox.classList.add('scroll-reveal', 'reveal-right', 'stagger-2');

            // Categories jump bar
            const categoriesBar = document.querySelector('.categories-quick-bar');
            if (categoriesBar) categoriesBar.classList.add('scroll-reveal', 'reveal-up');

            // Spec cards
            document.querySelectorAll('.spec-card').forEach((card, idx) => {
                card.classList.add('scroll-reveal', 'reveal-glow', 'stagger-' + ((idx % 4) + 1));
            });

            // Esports index card
            const esportsIndex = document.querySelector('.esports-index-card');
            if (esportsIndex) esportsIndex.classList.add('scroll-reveal', 'reveal-left');
        }

        if (isTablet) {
            // --- TABLET DETAIL PAGE ---
            // (Hero banner image is left completely untouched)

            // Key highlights
            const highlightsHeader = document.querySelector('.key-highlights-section .section-header-row');
            if (highlightsHeader) highlightsHeader.classList.add('scroll-reveal', 'reveal-up');

            document.querySelectorAll('.highlight-card').forEach((card, idx) => {
                card.classList.add('scroll-reveal', 'reveal-glow', 'stagger-' + ((idx % 4) + 1));
            });

            // Designed iconic section
            const iconicTitle = document.querySelector('.iconic-title-block');
            const iconicTabs  = document.querySelector('.iconic-tabs-list');
            const iconicCard  = document.querySelector('.iconic-display-card');
            if (iconicTitle) iconicTitle.classList.add('scroll-reveal', 'reveal-up');
            if (iconicTabs)  iconicTabs.classList.add('scroll-reveal', 'reveal-left', 'stagger-2');
            if (iconicCard)  iconicCard.classList.add('scroll-reveal', 'reveal-right', 'stagger-3');

            // Cyber pill banner
            const cyberPills = document.querySelectorAll('.cyber-pill-banner');
            cyberPills.forEach(p => p.classList.add('scroll-reveal', 'reveal-scale'));

            // Step Into Tomorrow / Chips Pedestal
            const tomorrowHeader = document.querySelector('.tomorrow-heading-wrap');
            const pedestalImg    = document.querySelector('.chips-pedestal-img');
            if (tomorrowHeader) tomorrowHeader.classList.add('scroll-reveal', 'reveal-up');
            if (pedestalImg)    pedestalImg.classList.add('scroll-reveal', 'reveal-scale', 'stagger-2');

            document.querySelectorAll('.stat-matrix-cell').forEach((cell, idx) => {
                cell.classList.add('scroll-reveal', 'reveal-glow', 'stagger-' + ((idx % 3) + 1));
            });

            const redcoreBlock = document.querySelector('.redcore-subblock');
            if (redcoreBlock) redcoreBlock.classList.add('scroll-reveal', 'reveal-up', 'stagger-2');

            // Every Frame in Focus
            const frameHeader = document.querySelector('.frame-focus-header');
            const videoStage  = document.querySelector('.video-device-stage');
            if (frameHeader) frameHeader.classList.add('scroll-reveal', 'reveal-up');
            if (videoStage)  videoStage.classList.add('scroll-reveal', 'reveal-scale', 'stagger-2');

            document.querySelectorAll('.bench-card').forEach((card, idx) => {
                card.classList.add('scroll-reveal', 'reveal-up', 'stagger-' + (idx + 1));
            });

            // Immersion Redefined
            const immersionHeader = document.querySelector('.immersion-header-row');
            const immersionMarquee = document.querySelector('.immersion-marquee-wrapper');
            if (immersionHeader) immersionHeader.classList.add('scroll-reveal', 'reveal-up');
            if (immersionMarquee) immersionMarquee.classList.add('scroll-reveal', 'reveal-up', 'stagger-2');

            // Clarity & Vision feature rows (skip elements using explicit data-aos)
            document.querySelectorAll('.vision-feature-row').forEach(row => {
                const imgBox = row.querySelector('.vision-feature-img-box');
                const content = row.querySelector('.vision-feature-content');
                if (imgBox && !imgBox.querySelector('[data-aos]')) {
                    imgBox.classList.add('scroll-reveal', row.classList.contains('reverse') ? 'reveal-right' : 'reveal-left');
                }
                if (content && !content.hasAttribute('data-aos')) {
                    content.classList.add('scroll-reveal', row.classList.contains('reverse') ? 'reveal-left' : 'reveal-right', 'stagger-2');
                }
            });

            // Fallback for [data-aos] elements when AOS CDN library is unavailable
            if (typeof window.AOS === 'undefined') {
                document.querySelectorAll('[data-aos]').forEach(el => {
                    const aosType = el.getAttribute('data-aos');
                    const revealClass = aosType === 'fade-right' ? 'reveal-left' :
                                        aosType === 'fade-left' ? 'reveal-right' : 'reveal-up';
                    el.classList.add('scroll-reveal', revealClass);
                });
            }

            // Buy Section
            const buySection = document.getElementById('buy');
            if (buySection) {
                const buyCards = buySection.querySelectorAll('.col-12.col-lg-6');
                if (buyCards[0]) buyCards[0].classList.add('scroll-reveal', 'reveal-left');
                if (buyCards[1]) buyCards[1].classList.add('scroll-reveal', 'reveal-right', 'stagger-2');
            }
        }

        // Universal section tags, titles, headings, and desc across all pages
        // Exclude hero elements and speed-phone-chassis
        document.querySelectorAll('.section-tag, .section-heading, .section-title').forEach(el => {
            if (!el.classList.contains('scroll-reveal') && !el.closest('.scroll-reveal')) {
                el.classList.add('scroll-reveal', 'reveal-up');
            }
        });

        // =========================================================
        // 2. INTERSECTION OBSERVER ENGINE
        // =========================================================
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -60px 0px',
            threshold: 0.08
        };

        const scrollObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    entry.target.classList.add('visible'); // For legacy .reveal classes
                    scrollObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Attach observer to all scroll-reveal and reveal elements (except speed-phone-chassis)
        const targets = document.querySelectorAll('.scroll-reveal:not(.speed-phone-chassis), .reveal:not(.speed-phone-chassis)');
        targets.forEach(function (el) {
            scrollObserver.observe(el);
        });

        // Immediately reveal anything already visible in viewport (on page load)
        requestAnimationFrame(function () {
            targets.forEach(function (el) {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                    el.classList.add('revealed');
                    el.classList.add('visible');
                    scrollObserver.unobserve(el);
                }
            });
        });

        // Dynamic re-observation helper (for dynamically filtered items)
        window.reobserveScrollReveals = function () {
            document.querySelectorAll('.scroll-reveal:not(.revealed):not(.speed-phone-chassis), .reveal:not(.visible):not(.speed-phone-chassis)').forEach(el => {
                scrollObserver.observe(el);
            });
        };
    }

    // =========================================================
    // 3. SMOOTH CYBER PAGE TRANSITION ENGINE (ZERO FLASH / JERK)
    // =========================================================
    function initPageTransitions() {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        let overlay = document.getElementById('rm-page-transition');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'rm-page-transition';
            overlay.setAttribute('aria-hidden', 'true');
            // Critical inline layout ensures zero page-flow bleed even when CSS is cached
            overlay.style.position = 'fixed';
            overlay.style.inset = '0';
            overlay.style.zIndex = '99999';
            overlay.style.background = 'radial-gradient(circle at 50% 45%, #16060b 0%, #06080d 72%)';
            overlay.style.opacity = '0';
            overlay.style.visibility = 'hidden';
            overlay.style.pointerEvents = 'none';
            overlay.style.transition = 'opacity 0.34s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.34s cubic-bezier(0.22, 1, 0.36, 1)';
            overlay.innerHTML = '<div class="rm-pt-bar" style="position:fixed;top:0;left:0;height:3px;width:0%;background:linear-gradient(90deg,#ff1725 0%,#ff5e67 60%,#ffffff 100%);box-shadow:0 0 18px rgba(255,23,37,0.9);transition:width 0.36s cubic-bezier(0.22,1,0.36,1);"></div>';
            document.body.appendChild(overlay);
        }

        function showCurtain() {
            overlay.style.opacity = '1';
            overlay.style.visibility = 'visible';
            overlay.style.pointerEvents = 'all';
            const bar = overlay.querySelector('.rm-pt-bar');
            if (bar) bar.style.width = '100%';
            overlay.classList.add('rm-pt-active');
        }

        function hideCurtain() {
            overlay.style.opacity = '0';
            overlay.style.visibility = 'hidden';
            overlay.style.pointerEvents = 'none';
            const bar = overlay.querySelector('.rm-pt-bar');
            if (bar) bar.style.width = '0%';
            overlay.classList.remove('rm-pt-active', 'rm-pt-entering');
        }

        try {
            if (sessionStorage.getItem('rmPageTransitionActive') === '1') {
                sessionStorage.removeItem('rmPageTransitionActive');
                overlay.style.transition = 'opacity 0.42s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.42s cubic-bezier(0.22, 1, 0.36, 1)';
                overlay.style.opacity = '1';
                overlay.style.visibility = 'visible';
                overlay.classList.add('rm-pt-entering');
                requestAnimationFrame(function () {
                    requestAnimationFrame(function () {
                        hideCurtain();
                    });
                });
            }
        } catch (_) {}

        let isNavigating = false;

        document.addEventListener('click', function (e) {
            if (isNavigating || e.defaultPrevented || e.button !== 0) return;
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

            const link = e.target.closest('a[href]');
            if (!link) return;

            if (link.hasAttribute('download') || link.hasAttribute('data-bs-toggle')) return;
            const target = (link.getAttribute('target') || '').trim().toLowerCase();
            if (target && target !== '_self') return;

            const rawHref = (link.getAttribute('href') || '').trim();
            if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('javascript:') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
                return;
            }

            let destUrl;
            try {
                destUrl = new URL(link.href, window.location.href);
            } catch (_) {
                return;
            }

            if (destUrl.protocol !== window.location.protocol) return;
            if (destUrl.protocol !== 'file:' && destUrl.origin !== window.location.origin) return;

            // Keep same-page hash navigation using native smooth scroll
            if (destUrl.pathname === window.location.pathname && destUrl.search === window.location.search && destUrl.hash) {
                return;
            }

            e.preventDefault();
            isNavigating = true;

            try {
                sessionStorage.setItem('rmPageTransitionActive', '1');
            } catch (_) {}

            overlay.classList.remove('rm-pt-entering');
            overlay.style.transition = 'opacity 0.34s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.34s cubic-bezier(0.22, 1, 0.36, 1)';
            void overlay.offsetWidth;
            showCurtain();

            setTimeout(function () {
                window.location.href = destUrl.href;
            }, 340);
        });

        window.addEventListener('pageshow', function () {
            isNavigating = false;
            hideCurtain();
            try {
                sessionStorage.removeItem('rmPageTransitionActive');
            } catch (_) {}
        });
    }

    function initAll() {
        initPageScrollAnimations();
        initPageTransitions();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAll);
    } else {
        initAll();
    }
})();
