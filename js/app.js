/* ==========================================================================
   ANSH KUMAR PORTFOLIO — CORE APPLICATION SCRIPT
   Handles:
   - Auto-generated sticky navbar & mobile drawer from window.CATEGORIES
   - Active page highlighting & smooth page transitions
   - Subtle custom cursor & magnetic button hover (respects reduced motion)
   - Scroll-triggered reveal animations & subtle parallax
   - Interactive category masonry filtering & Project Detail Lightbox
   - Home, Category, About, and Contact page hydration
   ========================================================================== */

(function () {
  "use strict";

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE_POINTER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ------------------------------------------------------------------------
     UTILITIES
     ------------------------------------------------------------------------ */
  function encodeAssetPath(path) {
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;
    // Encode local URI segments safely while preserving slashes
    return path
      .split("/")
      .map((seg) => encodeURIComponent(seg))
      .join("/");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getCurrentPageKey() {
    const file = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    const params = new URLSearchParams(window.location.search);
    if (file === "category.html" && params.get("cat")) {
      return "cat:" + params.get("cat").toLowerCase();
    }
    return file || "index.html";
  }

  function getCategoryHref(cat) {
    return cat.pageUrl || `category.html?cat=${encodeURIComponent(cat.slug)}`;
  }

  function findItemRef(categorySlug, itemId) {
    const cat = (window.CATEGORIES || []).find((c) => c.slug === categorySlug);
    if (!cat) return null;
    const item = cat.items.find((it) => it.id === itemId);
    if (!item) return null;
    return { category: cat, item };
  }

  /* ------------------------------------------------------------------------
     AUTO-GENERATED STICKY NAVBAR, MOBILE DRAWER & FOOTER
     ------------------------------------------------------------------------ */
  function buildNavigation() {
    const header = document.getElementById("siteHeader");
    const footer = document.getElementById("siteFooter");
    const cfg = window.SITE_CONFIG || {};
    const categories = window.CATEGORIES || [];
    const currentKey = getCurrentPageKey();

    const bySlug = (slug) => categories.find((c) => (c.slug || "").toLowerCase() === slug);
    const makeCatChild = (cat, overrideLabel) =>
      cat
        ? {
          label: overrideLabel || cat.navLabel || cat.folder,
          href: getCategoryHref(cat),
          key: (cat.pageUrl || "").toLowerCase(),
          altKey: "cat:" + cat.slug.toLowerCase(),
          count: (cat.items || []).length
        }
        : null;

    const graphicChildren = [
      makeCatChild(bySlug("photoshope"), "Photoshop"),
      makeCatChild(bySlug("illustrator"), "Illustrator"),
      makeCatChild(bySlug("indesign"), "InDesign")
    ].filter(Boolean);

    const webChildren = [
      makeCatChild(bySlug("red-magic"), "UI / UX Design"),
      makeCatChild(bySlug("figma"), "Figma")
    ].filter(Boolean);

    const groupedSlugs = new Set(["photoshope", "illustrator", "indesign", "red-magic", "figma"]);
    const extraCategories = categories.filter(
      (c) => !groupedSlugs.has((c.slug || "").toLowerCase())
    );

    const navItems = [
      { label: "Home", href: "index.html", key: "index.html" },
      ...(graphicChildren.length
        ? [{ label: "Graphic Design", type: "dropdown", id: "graphic", children: graphicChildren }]
        : []),
      ...(webChildren.length
        ? [{ label: "Web Design", type: "dropdown", id: "web", children: webChildren }]
        : []),
      ...extraCategories.map((cat) => makeCatChild(cat)),
      { label: "About", href: "about.html", key: "about.html" },
      { label: "Contact", href: "contact.html", key: "contact.html" }
    ];

    const isActive = (item) =>
      Boolean(item.key && currentKey === item.key) ||
      Boolean(item.altKey && currentKey === item.altKey);

    const isGroupActive = (item) =>
      item.type === "dropdown" && item.children.some((child) => isActive(child));

    if (header) {
      const chevronSvg = `
        <svg class="nav-chevron" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 6l4 4 4-4"/>
        </svg>`;

      header.innerHTML = `
        <div class="container nav-inner">
          <a href="index.html" class="brand-mark" data-nav-link aria-label="${escapeHtml(cfg.brandShort || "ANSH KUMAR")} Home">
            <svg class="brand-ak-svg" viewBox="0 0 46 32" width="42" height="29" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M2 29L13.5 3H20.5L16.2 13.5H23.2L20.8 19.2H13.8L9.6 29H2Z" fill="#ffffff"/>
              <path d="M21 29L27.5 3H34L30.8 15.6L40.5 3H46L34.5 16.5L42 29H35.4L29.6 18.6L26.8 29H21Z" fill="#d4ff3f"/>
            </svg>
          </a>

          <nav aria-label="Primary Navigation">
            <ul class="nav-links">
              ${navItems
          .map((item) => {
            if (item.type === "dropdown") {
              const groupActive = isGroupActive(item);
              const menuId = `navDropdown_${item.id}`;
              return `
                    <li class="nav-dropdown ${groupActive ? "is-group-active" : ""}" data-nav-dropdown>
                      <button
                        type="button"
                        class="nav-link nav-dropdown-trigger ${groupActive ? "is-group-active" : ""}"
                        aria-expanded="false"
                        aria-haspopup="true"
                        aria-controls="${menuId}">
                        <span>${escapeHtml(item.label)}</span>
                        ${chevronSvg}
                      </button>
                      <div class="nav-dropdown-menu" id="${menuId}" role="menu">
                        ${item.children
                  .map(
                    (child) => `
                          <a href="${escapeHtml(child.href)}"
                             role="menuitem"
                             class="nav-dropdown-item ${isActive(child) ? "active" : ""}"
                             ${isActive(child) ? 'aria-current="page"' : ""}
                             data-nav-link>
                            <span>${escapeHtml(child.label)}</span>
                            <span class="nav-dropdown-count">${child.count}</span>
                          </a>`
                  )
                  .join("")}
                      </div>
                    </li>`;
            }
            return `
                  <li>
                    <a href="${escapeHtml(item.href)}"
                       class="nav-link ${isActive(item) ? "active" : ""}"
                       ${isActive(item) ? 'aria-current="page"' : ""}
                       data-nav-link>
                      <span>${escapeHtml(item.label)}</span>
                      ${typeof item.count === "number" ? `<span class="nav-count">${item.count}</span>` : ""}
                    </a>
                  </li>`;
          })
          .join("")}
            </ul>
          </nav>

          <div class="nav-cta-wrap">
            <a href="contact.html" class="btn btn-primary btn-sm nav-cta-desktop magnetic-btn" data-nav-link>
              Hire Me ↗
            </a>
            <button
              type="button"
              class="nav-toggle"
              id="navToggle"
              aria-label="Toggle navigation menu"
              aria-expanded="false"
              aria-controls="mobileDrawer">
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      `;

      // Wire Desktop Dropdown hover + click + Esc accessibility
      const dropdownEls = Array.from(header.querySelectorAll("[data-nav-dropdown]"));
      const closeAllDropdowns = (exceptEl) => {
        dropdownEls.forEach((dd) => {
          if (dd === exceptEl) return;
          dd.classList.remove("is-open");
          const trig = dd.querySelector(".nav-dropdown-trigger");
          if (trig) trig.setAttribute("aria-expanded", "false");
        });
      };

      dropdownEls.forEach((dd) => {
        const trigger = dd.querySelector(".nav-dropdown-trigger");
        let closeTimer = null;

        const open = () => {
          clearTimeout(closeTimer);
          closeAllDropdowns(dd);
          dd.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        };

        const scheduleClose = () => {
          clearTimeout(closeTimer);
          closeTimer = setTimeout(() => {
            dd.classList.remove("is-open");
            trigger.setAttribute("aria-expanded", "false");
          }, 160);
        };

        dd.addEventListener("mouseenter", open);
        dd.addEventListener("mouseleave", scheduleClose);
        dd.addEventListener("focusin", open);
        dd.addEventListener("focusout", (e) => {
          if (!dd.contains(e.relatedTarget)) scheduleClose();
        });

        trigger.addEventListener("click", (e) => {
          e.stopPropagation();
          const willOpen = !dd.classList.contains("is-open");
          if (willOpen) {
            open();
          } else {
            dd.classList.remove("is-open");
            trigger.setAttribute("aria-expanded", "false");
          }
        });
      });

      document.addEventListener("click", (e) => {
        if (!e.target.closest("[data-nav-dropdown]")) {
          closeAllDropdowns(null);
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          const openDd = header.querySelector("[data-nav-dropdown].is-open");
          closeAllDropdowns(null);
          if (openDd) {
            const trig = openDd.querySelector(".nav-dropdown-trigger");
            if (trig) trig.focus();
          }
        }
      });

      // Create Mobile Drawer with grouped sections
      const drawer = document.createElement("div");
      drawer.className = "mobile-drawer";
      drawer.id = "mobileDrawer";
      drawer.setAttribute("aria-hidden", "true");
      drawer.innerHTML = `
        <ul class="mobile-nav-list">
          ${navItems
          .map((item) => {
            if (item.type === "dropdown") {
              return `
                <li class="mobile-nav-group">
                  <div class="mobile-nav-group-label ${isGroupActive(item) ? "is-active" : ""}">
                    ${escapeHtml(item.label)}
                  </div>
                  <ul class="mobile-nav-sublist">
                    ${item.children
                  .map(
                    (child) => `
                      <li>
                        <a href="${escapeHtml(child.href)}"
                           class="mobile-nav-link mobile-nav-sublink ${isActive(child) ? "active" : ""}"
                           data-nav-link>
                          <span>${escapeHtml(child.label)}</span>
                          <span class="font-mono" style="font-size:0.8rem;color:var(--text-muted);">
                            ${child.count} works
                          </span>
                        </a>
                      </li>`
                  )
                  .join("")}
                  </ul>
                </li>`;
            }
            return `
              <li>
                <a href="${escapeHtml(item.href)}"
                   class="mobile-nav-link ${isActive(item) ? "active" : ""}"
                   data-nav-link>
                  <span>${escapeHtml(item.label)}</span>
                  <span class="font-mono" style="font-size:0.85rem;color:var(--text-muted);">
                    ${typeof item.count === "number" ? `${item.count} works` : "↗"}
                  </span>
                </a>
              </li>`;
          })
          .join("")}
        </ul>
        <div style="display:flex;flex-direction:column;gap:12px;">
          <a href="mailto:${escapeHtml(cfg.email || "")}" class="font-mono" style="color:var(--accent);font-size:0.9rem;">
            ${escapeHtml(cfg.email || "")}
          </a>
          <div style="display:flex;gap:16px;flex-wrap:wrap;">
            ${(cfg.socials || [])
          .map(
            (s) =>
              `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" style="color:var(--text-secondary);font-size:0.9rem;">${escapeHtml(s.label)} ↗</a>`
          )
          .join("")}
          </div>
        </div>
      `;
      document.body.appendChild(drawer);

      const toggleBtn = document.getElementById("navToggle");
      toggleBtn.addEventListener("click", () => {
        const open = drawer.classList.toggle("is-open");
        toggleBtn.setAttribute("aria-expanded", String(open));
        drawer.setAttribute("aria-hidden", String(!open));
        document.body.style.overflow = open ? "hidden" : "";
      });

      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          drawer.classList.remove("is-open");
          toggleBtn.setAttribute("aria-expanded", "false");
          drawer.setAttribute("aria-hidden", "true");
          document.body.style.overflow = "";
        });
      });

      // Sticky shadow state on scroll
      window.addEventListener(
        "scroll",
        () => {
          header.classList.toggle("is-scrolled", window.scrollY > 24);
        },
        { passive: true }
      );
    }

    if (footer) {
      const year = new Date().getFullYear();
      footer.innerHTML = `
        <div class="container footer-inner">
          <div>
            <div class="font-display" style="font-weight:800;font-size:1.05rem;">
              ${escapeHtml(cfg.name || "ANSH KUMAR")}
            </div>
            <div class="font-mono" style="font-size:0.75rem;color:var(--text-muted);margin-top:4px;">
              © ${year} • ${escapeHtml(cfg.role || "Graphic & UI/UX Designer")}
            </div>
          </div>

          <div class="footer-links">
            <a href="index.html" data-nav-link>Home</a>
            ${categories
          .map(
            (c) =>
              `<a href="${escapeHtml(getCategoryHref(c))}" data-nav-link>${escapeHtml(
                c.navLabel || c.folder
              )}</a>`
          )
          .join("")}
            <a href="about.html" data-nav-link>About</a>
            <a href="contact.html" data-nav-link>Contact</a>
            ${(cfg.socials || [])
          .map(
            (s) =>
              `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
                s.label
              )} ↗</a>`
          )
          .join("")}
          </div>
        </div>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     SMOOTH PAGE TRANSITIONS
     ------------------------------------------------------------------------ */
  function initPageTransitions() {
    if (REDUCED_MOTION) return;

    const curtain = document.createElement("div");
    curtain.className = "page-transition";
    document.body.appendChild(curtain);

    document.addEventListener("click", (event) => {
      const link = event.target.closest("a[data-nav-link]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || link.target === "_blank") {
        return;
      }
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      curtain.classList.add("is-entering");
      window.setTimeout(() => {
        window.location.href = href;
      }, 220);
    });
  }

  /* ------------------------------------------------------------------------
     CUSTOM CURSOR & MAGNETIC BUTTON HOVER
     ------------------------------------------------------------------------ */
  function initCursorAndMagnetics() {
    if (REDUCED_MOTION || !FINE_POINTER) return;

    const cursor = document.createElement("div");
    cursor.className = "custom-cursor";
    cursor.setAttribute("aria-hidden", "true");
    document.body.appendChild(cursor);

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    document.addEventListener("mousemove", (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      cursor.classList.add("is-visible");
    });

    document.addEventListener("mouseleave", () => {
      cursor.classList.remove("is-visible");
    });

    document.addEventListener("mouseover", (e) => {
      const interactive = e.target.closest("a, button, .project-card, .category-card, .filter-pill");
      cursor.classList.toggle("is-hovering", Boolean(interactive));
    });

    function tickCursor() {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      const offset = cursor.classList.contains("is-hovering") ? 26 : 14;
      cursor.style.transform = `translate3d(${currentX - offset}px, ${currentY - offset}px, 0)`;
      requestAnimationFrame(tickCursor);
    }
    requestAnimationFrame(tickCursor);

    // Subtle magnetic pull on buttons
    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = (e.clientX - rect.left - rect.width / 2) * 0.18;
        const relY = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate3d(${relX}px, ${relY}px, 0)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     SCROLL REVEAL, PARALLAX & SCROLLTIDE MOTION ENGINE
     ------------------------------------------------------------------------ */
  function initScrollEffects() {
    const revealEls = document.querySelectorAll(".reveal-on-scroll");
    if (REDUCED_MOTION || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
      );
      revealEls.forEach((el) => observer.observe(el));
    }

    initScrolltideEngine();
  }

  function clamp01(val) {
    return val < 0 ? 0 : val > 1 ? 1 : val;
  }

  function initScrolltideEngine() {
    if (REDUCED_MOTION) return;
    if (window.__tideInitialized) {
      if (typeof window.__wakeTide === "function") window.__wakeTide();
      return;
    }
    window.__tideInitialized = true;

    // 1. Global Tide Scroll Progress Hairline
    if (!document.getElementById("tideProgressBar")) {
      const bar = document.createElement("div");
      bar.id = "tideProgressBar";
      bar.className = "tide-progress-bar";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
    }

    const root = document.documentElement;
    const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));
    const heroEl = document.querySelector(".hero, .category-hero");
    const stageSection = document.getElementById("scrolltideSection");
    const marqueeTrack = document.querySelector(".marquee-track");

    let lastScrollY = window.scrollY;
    let smoothScrollY = window.scrollY;
    let velocity = 0;
    let marqueeX = 0;
    let rafActive = false;

    function refreshTide() {
      const winH = window.innerHeight || 800;
      const docMax = Math.max(1, document.documentElement.scrollHeight - winH);
      const rawY = window.scrollY;

      // Smooth damped tide interpolation
      smoothScrollY += (rawY - smoothScrollY) * 0.18;
      const deltaY = rawY - lastScrollY;
      lastScrollY = rawY;
      velocity += (Math.max(-45, Math.min(45, deltaY)) - velocity) * 0.16;

      // Global progress bar (0..1)
      const globalProgress = clamp01(smoothScrollY / docMax);
      root.style.setProperty("--tide-global", globalProgress.toFixed(4));
      root.style.setProperty("--tide-vel", velocity.toFixed(2));

      // Hero scrub (0..1 across hero height)
      if (heroEl) {
        const heroH = Math.max(320, heroEl.offsetHeight);
        const heroP = clamp01(smoothScrollY / (heroH * 0.9));
        root.style.setProperty("--tide-hero-p", heroP.toFixed(4));
      }

      // Subtle Parallax layers
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.getAttribute("data-parallax")) || 0.15;
        el.style.transform = `translate3d(0, ${Math.round(smoothScrollY * speed)}px, 0)`;
      });

      // Scroll-scrubbed card entrance (--tide-enter: 0 -> 1 as card enters lower 88% of viewport)
      const tideCards = document.querySelectorAll("[data-tide-card]");
      tideCards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const enter = clamp01((winH * 0.96 - rect.top) / (winH * 0.38));
        card.style.setProperty("--tide-enter", enter.toFixed(3));
      });

      // Velocity-boosted marquee tide current
      if (marqueeTrack) {
        const speedBoost = Math.abs(velocity) * 0.14;
        marqueeX -= 0.7 + speedBoost;
        const halfWidth = marqueeTrack.scrollWidth / 2 || 800;
        if (Math.abs(marqueeX) >= halfWidth) marqueeX = 0;
        marqueeTrack.style.animation = "none";
        marqueeTrack.style.transform = `translate3d(${marqueeX.toFixed(1)}px, 0, 0)`;
      }

      if (
        Math.abs(rawY - smoothScrollY) > 0.25 ||
        Math.abs(velocity) > 0.15 ||
        marqueeTrack
      ) {
        requestAnimationFrame(refreshTide);
      } else {
        rafActive = false;
      }
    }

    function wakeTide() {
      if (!rafActive) {
        rafActive = true;
        requestAnimationFrame(refreshTide);
      }
    }

    window.__wakeTide = wakeTide;
    window.addEventListener("scroll", wakeTide, { passive: true });
    window.addEventListener("resize", wakeTide, { passive: true });
    wakeTide();
  }

  /* ------------------------------------------------------------------------
     LIGHTBOX PROJECT DETAIL MODAL (NEXT / PREVIOUS + KEYBOARD)
     ------------------------------------------------------------------------ */
  let lightboxState = {
    items: [],
    index: 0,
    lastFocused: null
  };

  function ensureLightboxDom() {
    let modal = document.getElementById("projectLightbox");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "projectLightbox";
    modal.className = "lightbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "lbTitle");
    modal.innerHTML = `
      <div class="lightbox-dialog">
        <div class="lightbox-media" id="lbMedia"></div>
        <div class="lightbox-sidebar">
          <div>
            <div class="lightbox-header">
              <span class="lightbox-counter" id="lbCounter">01 / 01</span>
              <button type="button" class="btn-icon" id="lbClose" aria-label="Close project view">✕</button>
            </div>
            <div style="margin-top:16px;">
              <span class="badge-chip badge-chip--accent" id="lbCategory">Category</span>
            </div>
            <h2 class="lightbox-title" id="lbTitle">Project Title</h2>
            <p class="lightbox-desc" id="lbDesc"></p>

            <div class="lightbox-meta-list">
              <div class="lightbox-meta-row">
                <span class="lightbox-meta-label">Tools & Stack</span>
                <div class="lightbox-tools" id="lbTools"></div>
              </div>
              <div class="lightbox-meta-row">
                <span class="lightbox-meta-label">Source File</span>
                <span class="font-mono" id="lbFile" style="font-size:0.76rem;color:var(--text-secondary);word-break:break-all;"></span>
              </div>
            </div>

            <div id="lbLiveWrap" style="margin-top:18px;display:none;">
              <a href="#" id="lbLiveBtn" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                Launch Live Interactive Page ↗
              </a>
            </div>
          </div>

          <div class="lightbox-nav">
            <button type="button" class="btn btn-outline btn-sm" id="lbPrev">← Previous</button>
            <button type="button" class="btn btn-outline btn-sm" id="lbNext">Next →</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("lbClose").addEventListener("click", closeLightbox);
    document.getElementById("lbPrev").addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lbNext").addEventListener("click", () => stepLightbox(1));

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });

    return modal;
  }

  function renderLightboxItem() {
    const entry = lightboxState.items[lightboxState.index];
    if (!entry) return;

    const mediaEl = document.getElementById("lbMedia");
    const counterEl = document.getElementById("lbCounter");
    const catEl = document.getElementById("lbCategory");
    const titleEl = document.getElementById("lbTitle");
    const descEl = document.getElementById("lbDesc");
    const toolsEl = document.getElementById("lbTools");
    const fileEl = document.getElementById("lbFile");
    const liveWrap = document.getElementById("lbLiveWrap");
    const liveBtn = document.getElementById("lbLiveBtn");

    const src = encodeAssetPath(entry.file);
    if (entry.mediaType === "video") {
      mediaEl.innerHTML = `<video src="${escapeHtml(src)}" controls playsinline ${entry.poster ? `poster="${escapeHtml(encodeAssetPath(entry.poster))}"` : ""
        }></video>`;
    } else {
      mediaEl.innerHTML = `<img src="${escapeHtml(src)}" alt="${escapeHtml(entry.title)}" />`;
    }

    const total = lightboxState.items.length;
    counterEl.textContent = `${String(lightboxState.index + 1).padStart(2, "0")} / ${String(
      total
    ).padStart(2, "0")}`;
    catEl.textContent = entry.categoryLabel || entry.tag || "Project";
    titleEl.textContent = entry.title;
    descEl.textContent = entry.description || "";
    fileEl.textContent = entry.file;

    toolsEl.innerHTML = (entry.tools || ["Adobe Creative Cloud"])
      .map((t) => `<span class="tool-tag">${escapeHtml(t)}</span>`)
      .join("");

    if (entry.liveUrl) {
      liveWrap.style.display = "block";
      liveBtn.href = encodeAssetPath(entry.liveUrl);
      liveBtn.textContent = /figma\.com/i.test(entry.liveUrl)
        ? "Open Live Figma Prototype ↗"
        : "Launch Live Interactive Page ↗";
    } else {
      liveWrap.style.display = "none";
    }
  }

  function openLightbox(items, startIndex) {
    ensureLightboxDom();
    lightboxState.items = items;
    lightboxState.index = Math.max(0, Math.min(startIndex, items.length - 1));
    lightboxState.lastFocused = document.activeElement;

    renderLightboxItem();
    const modal = document.getElementById("projectLightbox");
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    document.getElementById("lbClose").focus();
  }

  function closeLightbox() {
    const modal = document.getElementById("projectLightbox");
    if (!modal) return;
    modal.classList.remove("is-open");
    document.getElementById("lbMedia").innerHTML = "";
    document.body.style.overflow = "";
    if (lightboxState.lastFocused && typeof lightboxState.lastFocused.focus === "function") {
      lightboxState.lastFocused.focus();
    }
  }

  function stepLightbox(delta) {
    if (!lightboxState.items.length) return;
    lightboxState.index =
      (lightboxState.index + delta + lightboxState.items.length) % lightboxState.items.length;
    renderLightboxItem();
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE NESTED MAGAZINE ISSUE READER MODAL (INDESIGN ONLY)
     ------------------------------------------------------------------------ */
  const magazineState = {
    issues: [],
    index: 0,
    zoom: "fit",
    lastFocused: null
  };

  function ensureMagazineReaderDom() {
    if (document.getElementById("magazineReaderModal")) {
      return document.getElementById("magazineReaderModal");
    }

    const modal = document.createElement("div");
    modal.id = "magazineReaderModal";
    modal.className = "mag-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "magModalTitle");
    modal.innerHTML = `
      <div class="mag-dialog">
        <header class="mag-header">
          <div class="mag-header-info">
            <div class="mag-eyebrow-row">
              <span class="badge-chip badge-chip--accent" id="magBadge">Magazine Issue</span>
              <span class="font-mono mag-count" id="magCount">Cover + Inside Spreads</span>
            </div>
            <h2 class="mag-title" id="magModalTitle">Issue Title</h2>
          </div>

          <div class="mag-header-controls">
            <div class="mag-jump-tabs" role="tablist" aria-label="Jump to magazine section">
              <button type="button" class="mag-pill is-active" id="magJumpCover" data-mag-jump="cover">
                Cover
              </button>
              <button type="button" class="mag-pill" id="magJumpSpreads" data-mag-jump="spreads">
                Inside Pages
              </button>
            </div>

            <button
              type="button"
              class="mag-pill mag-zoom-btn"
              id="magZoomBtn"
              aria-label="Toggle spread zoom"
              title="Toggle zoom to inspect typography"
            >
              Zoom: Fit
            </button>

            <button
              type="button"
              class="btn-icon"
              id="magClose"
              aria-label="Close magazine reader"
            >✕</button>
          </div>
        </header>

        <div class="mag-scroll-body" id="magScrollBody">
          <div class="mag-pages-stack" id="magPagesStack"></div>
        </div>

        <footer class="mag-footer">
          <div class="mag-tools" id="magTools"></div>
          <div class="mag-nav" id="magIssueNav">
            <button type="button" class="btn btn-outline btn-sm" id="magPrevIssue">← Prev Issue</button>
            <button type="button" class="btn btn-outline btn-sm" id="magNextIssue">Next Issue →</button>
          </div>
        </footer>
      </div>
    `;

    document.body.appendChild(modal);

    const scrollBody = document.getElementById("magScrollBody");
    const zoomBtn = document.getElementById("magZoomBtn");
    const jumpCover = document.getElementById("magJumpCover");
    const jumpSpreads = document.getElementById("magJumpSpreads");

    document.getElementById("magClose").addEventListener("click", closeMagazineReader);
    document.getElementById("magPrevIssue").addEventListener("click", () => stepMagazineIssue(-1));
    document.getElementById("magNextIssue").addEventListener("click", () => stepMagazineIssue(1));

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeMagazineReader();
    });

    jumpCover.addEventListener("click", () => {
      const target = document.getElementById("magSectionCover");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      jumpCover.classList.add("is-active");
      jumpSpreads.classList.remove("is-active");
    });

    jumpSpreads.addEventListener("click", () => {
      const target = document.getElementById("magSectionSpreads");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      jumpSpreads.classList.add("is-active");
      jumpCover.classList.remove("is-active");
    });

    scrollBody.addEventListener(
      "scroll",
      () => {
        const spreadsSec = document.getElementById("magSectionSpreads");
        if (!spreadsSec) return;
        const bodyTop = scrollBody.getBoundingClientRect().top;
        const spreadTop = spreadsSec.getBoundingClientRect().top - bodyTop;
        const inSpreads = spreadTop <= 140;
        jumpCover.classList.toggle("is-active", !inSpreads);
        jumpSpreads.classList.toggle("is-active", inSpreads);
      },
      { passive: true }
    );

    zoomBtn.addEventListener("click", () => {
      const order = ["fit", "wide", "zoom"];
      const labels = { fit: "Zoom: Fit", wide: "Zoom: Wide", zoom: "Zoom: 1.4×" };
      const next = order[(order.indexOf(magazineState.zoom) + 1) % order.length];
      magazineState.zoom = next;
      zoomBtn.textContent = labels[next];
      const stack = document.getElementById("magPagesStack");
      if (stack) {
        stack.classList.remove("is-wide", "is-zoom");
        if (next === "wide") stack.classList.add("is-wide");
        if (next === "zoom") stack.classList.add("is-zoom");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") closeMagazineReader();
      if (e.key === "ArrowLeft") stepMagazineIssue(-1);
      if (e.key === "ArrowRight") stepMagazineIssue(1);
    });

    return modal;
  }

  function renderMagazineIssue() {
    const issue = magazineState.issues[magazineState.index];
    if (!issue) return;

    const spreads = Array.isArray(issue.spreads) ? issue.spreads : [];
    const stack = document.getElementById("magPagesStack");
    const scrollBody = document.getElementById("magScrollBody");
    const zoomBtn = document.getElementById("magZoomBtn");

    document.getElementById("magModalTitle").textContent = issue.title;
    document.getElementById("magBadge").textContent = issue.tag || "Magazine Issue";
    document.getElementById("magCount").textContent = `Cover + ${spreads.length} Inside Spread${spreads.length === 1 ? "" : "s"
      } · Issue ${String(magazineState.index + 1).padStart(2, "0")} / ${String(
        magazineState.issues.length
      ).padStart(2, "0")}`;

    document.getElementById("magTools").innerHTML = (issue.tools || [])
      .map((t) => `<span class="badge-chip">${escapeHtml(t)}</span>`)
      .join("");

    const navWrap = document.getElementById("magIssueNav");
    navWrap.style.display = magazineState.issues.length > 1 ? "flex" : "none";

    // Reset zoom and jump tab state for each opened issue
    magazineState.zoom = "fit";
    zoomBtn.textContent = "Zoom: Fit";
    stack.classList.remove("is-wide", "is-zoom");
    document.getElementById("magJumpCover").classList.add("is-active");
    document.getElementById("magJumpSpreads").classList.remove("is-active");

    const coverSrc = encodeAssetPath(issue.file);
    const spreadsHtml = spreads
      .map(
        (sp, i) => `
        <figure class="mag-page mag-page--spread">
          <div class="mag-page-meta">
            <span class="badge-chip badge-chip--accent">${escapeHtml(
          sp.label || `Spread ${i + 1}`
        )}</span>
            <div>
              <h3>${escapeHtml(sp.title || `${issue.title} — Inside Spread ${i + 1}`)}</h3>
              ${sp.subtitle ? `<p>${escapeHtml(sp.subtitle)}</p>` : ""}
            </div>
          </div>
          <div class="mag-page-frame">
            <img src="${escapeHtml(encodeAssetPath(sp.file))}"
                 alt="${escapeHtml(sp.title || issue.title)}"
                 loading="lazy"
                 decoding="async" />
          </div>
        </figure>
      `
      )
      .join("");

    stack.innerHTML = `
      <figure class="mag-page mag-page--cover" id="magSectionCover">
        <div class="mag-page-meta">
          <span class="badge-chip badge-chip--accent">01 / Cover</span>
          <div>
            <h3>${escapeHtml(issue.title)}</h3>
            <p>${escapeHtml(issue.description || "")}</p>
          </div>
        </div>
        <div class="mag-page-frame mag-page-frame--cover">
          <img src="${escapeHtml(coverSrc)}"
               alt="${escapeHtml(issue.title)} cover"
               decoding="async" />
        </div>
        <div class="mag-scroll-cue">
          <span>Scroll down to inspect all nested inside spreads</span>
          <span aria-hidden="true">↓</span>
        </div>
      </figure>

      <div class="mag-divider" id="magSectionSpreads">
        <span class="mag-divider-line" aria-hidden="true"></span>
        <span class="font-mono mag-divider-label">INSIDE PAGES · FULL EDITORIAL LAYOUT</span>
        <span class="mag-divider-line" aria-hidden="true"></span>
      </div>

      ${spreadsHtml}
    `;

    scrollBody.scrollTop = 0;
  }

  function openMagazineReader(allItems, clickedItem) {
    ensureMagazineReaderDom();
    const issues = allItems.filter((it) => Array.isArray(it.spreads) && it.spreads.length > 0);
    if (!issues.length) return;

    magazineState.issues = issues;
    const foundIdx = issues.findIndex((it) => it.id === clickedItem.id);
    magazineState.index = foundIdx >= 0 ? foundIdx : 0;
    magazineState.lastFocused = document.activeElement;

    renderMagazineIssue();
    const modal = document.getElementById("magazineReaderModal");
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    document.getElementById("magClose").focus();
  }

  function closeMagazineReader() {
    const modal = document.getElementById("magazineReaderModal");
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    if (magazineState.lastFocused && typeof magazineState.lastFocused.focus === "function") {
      magazineState.lastFocused.focus();
    }
  }

  function stepMagazineIssue(delta) {
    if (!magazineState.issues.length) return;
    magazineState.index =
      (magazineState.index + delta + magazineState.issues.length) % magazineState.issues.length;
    renderMagazineIssue();
  }

  function openProjectItem(items, startIndex) {
    const entry = items[startIndex];
    if (entry && Array.isArray(entry.spreads) && entry.spreads.length > 0) {
      openMagazineReader(items, entry);
    } else {
      openLightbox(items, startIndex);
    }
  }

  /* ------------------------------------------------------------------------
     PROJECT CARD TEMPLATE
     ------------------------------------------------------------------------ */
  function createProjectCardHtml(item, idx, categoryLabel, masonryMode) {
    const thumbSrc = encodeAssetPath(item.mediaType === "video" ? item.poster || "" : item.file);
    const hasSpreads = Array.isArray(item.spreads) && item.spreads.length > 0;
    const spreadBadgeText = hasSpreads
      ? `Open Issue · ${item.spreads.length} Inside Spread${item.spreads.length === 1 ? "" : "s"} ↗`
      : item.liveUrl
        ? "Live UI ↗"
        : "Inspect ↗";

    return `
      <article class="project-card ${masonryMode ? "project-card--masonry masonry-item" : ""} ${hasSpreads ? "project-card--magazine" : ""
      } reveal-on-scroll"
               data-tide-card
               tabindex="0"
               role="button"
               data-project-index="${idx}"
               aria-label="${hasSpreads
        ? `Open magazine issue ${escapeHtml(item.title)} with nested inside spreads`
        : `View project ${escapeHtml(item.title)}`
      }">
        ${hasSpreads
        ? `<div class="mag-stack-layer mag-stack-layer--back" aria-hidden="true"></div>
               <div class="mag-stack-layer mag-stack-layer--mid" aria-hidden="true"></div>`
        : ""
      }
        <div class="project-thumb">
          <img src="${escapeHtml(thumbSrc)}"
               alt="${escapeHtml(item.title)}"
               loading="lazy"
               decoding="async" />
          ${hasSpreads
        ? `<span class="mag-corner-pill" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                  </svg>
                  Inside Spreads
                </span>`
        : ""
      }
          <div class="project-overlay">
            <div class="project-overlay-top">
              <span class="badge-chip badge-chip--accent">${escapeHtml(item.tag || categoryLabel)}</span>
              <span class="badge-chip">${escapeHtml(spreadBadgeText)}</span>
            </div>
            <div class="project-overlay-bottom">
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml((item.tools || []).join(" • "))}</p>
            </div>
          </div>
        </div>
        <div class="project-meta-bar">
          <span class="project-meta-title">${escapeHtml(item.title)}</span>
          <span class="project-meta-cat">${hasSpreads ? "COVER + SPREADS" : escapeHtml(item.tag || categoryLabel)
      }</span>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     PAGE RENDERERS
     ------------------------------------------------------------------------ */
  function renderHomePage() {
    const cfg = window.SITE_CONFIG;
    const categories = window.CATEGORIES || [];

    const totalWorks = categories.reduce((acc, c) => acc + (c.items || []).length, 0);
    const statCountEl = document.getElementById("statTotalWorks");
    const statCatEl = document.getElementById("statCategories");
    if (statCountEl) statCountEl.textContent = `${totalWorks}+`;
    if (statCatEl) statCatEl.textContent = `0${categories.length}`;

    // Hero Featured Spotlight Card
    const heroSpot = findItemRef("photoshope", "ps-nexora-studio") || {
      category: categories[0],
      item: categories[0]?.items[0]
    };
    const heroFrame = document.getElementById("heroSpotlight");
    if (heroFrame && heroSpot?.item) {
      heroFrame.innerHTML = `
        <img src="${escapeHtml(encodeAssetPath(heroSpot.item.file))}"
             alt="${escapeHtml(heroSpot.item.title)}" />
        <div class="hero-featured-caption">
          <div>
            <div class="hero-caption-label">Featured Visual • ${escapeHtml(
        heroSpot.category.navLabel
      )}</div>
            <div class="hero-caption-title">${escapeHtml(heroSpot.item.title)}</div>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="heroSpotlightOpen">View</button>
        </div>
      `;
    }

    // Featured Work Grid (3-6 best pieces)
    const featuredGrid = document.getElementById("featuredGrid");
    const featuredList = (cfg.featuredRefs || [])
      .map((ref) => {
        const found = findItemRef(ref.category, ref.id);
        return found
          ? {
            ...found.item,
            categoryLabel: found.category.navLabel
          }
          : null;
      })
      .filter(Boolean);

    if (featuredGrid) {
      featuredGrid.innerHTML = featuredList
        .map((item, idx) => createProjectCardHtml(item, idx, item.categoryLabel, false))
        .join("");

      featuredGrid.querySelectorAll(".project-card").forEach((card) => {
        const open = () => openLightbox(featuredList, Number(card.dataset.projectIndex));
        card.addEventListener("click", open);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      });

      const spotBtn = document.getElementById("heroSpotlightOpen");
      if (spotBtn) {
        spotBtn.addEventListener("click", () => openLightbox(featuredList, 0));
      }
    }

    // Scrolltide True 3D Cylinder Carousel (Scroll-Linked + Mouse Drag Momentum & Snap)
    const chaptersWrap = document.getElementById("scrolltideChapters");
    const drumEl = document.getElementById("scrolltideSlides");
    const stageSection = document.getElementById("scrolltideSection");
    const viewportEl = document.getElementById("cylinderViewport");
    const orbitDotsWrap = document.getElementById("tideOrbitDots");
    const orbitPrevBtn = document.getElementById("tideOrbitPrev");
    const orbitNextBtn = document.getElementById("tideOrbitNext");
    const scrubFill = document.getElementById("tideScrubFill");

    if (chaptersWrap && drumEl && categories.length) {
      const total = categories.length;
      const stepDeg = 360 / total;
      const maxScrollSpanDeg = stepDeg * (total - 1);

      chaptersWrap.innerHTML = categories
        .map(
          (cat, i) => `
          <div class="tide-chapter-item ${i === 0 ? "is-active" : ""}" data-tide-index="${i}">
            <div class="tide-chapter-top">
              <span class="tide-chapter-title">${escapeHtml(cat.title)}</span>
              <span class="font-mono" style="font-size:0.74rem;color:var(--accent);">0${i + 1} • ${cat.items.length} WORKS</span>
            </div>
            <p class="tide-chapter-desc">${escapeHtml(cat.description)}</p>
          </div>
        `
        )
        .join("");

      drumEl.innerHTML = categories
        .map(
          (cat, i) => `
          <div class="cylinder-card ${i === 0 ? "is-active" : ""}" data-cyl-index="${i}">
            <div class="cylinder-card-media">
              <img src="${escapeHtml(encodeAssetPath(cat.bannerImage || cat.items[0]?.file || ""))}"
                   alt="${escapeHtml(cat.title)}"
                   draggable="false"
                   loading="lazy" />
            </div>
            <div class="cylinder-card-caption">
              <div style="min-width:0;">
                <div class="cylinder-card-label">0${i + 1} / ${escapeHtml(cat.navLabel || cat.folder)}</div>
                <div class="cylinder-card-title">${escapeHtml(cat.title)}</div>
              </div>
              <a href="${escapeHtml(getCategoryHref(cat))}" class="cylinder-card-open" data-nav-link>Open ↗</a>
            </div>
          </div>
        `
        )
        .join("");

      if (orbitDotsWrap) {
        orbitDotsWrap.innerHTML = categories
          .map(
            (cat, i) =>
              `<button type="button" class="tide-orbit-dot ${i === 0 ? "is-active" : ""}" data-orbit-dot="${i}" role="tab" aria-selected="${i === 0 ? "true" : "false"}" aria-label="View ${escapeHtml(cat.title)}"></button>`
          )
          .join("");
      }

      const chapterEls = Array.from(chaptersWrap.querySelectorAll(".tide-chapter-item"));
      const cardEls = Array.from(drumEl.querySelectorAll(".cylinder-card"));
      const dotEls = orbitDotsWrap
        ? Array.from(orbitDotsWrap.querySelectorAll(".tide-orbit-dot"))
        : [];

      // Cylinder state with frame-rate-independent silky momentum & snap
      let currentAngle = 0;
      let targetAngle = 0;
      let velocity = 0;
      let isDragging = false;
      let dragStartX = 0;
      let dragMoved = false;
      let lastDragX = 0;
      let lastDragTime = 0;
      let dragOverrideUntil = 0;
      let activeIdx = 0;
      let rafRunning = false;
      let lastTickTime = performance.now();
      let cachedRadius = 360;
      let cachedStageSpan = 1;

      function updateMetrics() {
        cachedRadius =
          window.innerWidth <= 960
            ? 275
            : Math.min(435, Math.max(330, window.innerWidth * 0.285));
        if (stageSection) {
          cachedStageSpan = Math.max(1, stageSection.offsetHeight - window.innerHeight);
        }
      }
      updateMetrics();

      function normalizeIndexFromAngle(deg) {
        const raw = Math.round(-deg / stepDeg);
        return ((raw % total) + total) % total;
      }

      function syncActiveUi(idx) {
        if (idx === activeIdx) return;
        activeIdx = idx;
        chapterEls.forEach((c, j) => c.classList.toggle("is-active", j === idx));
        dotEls.forEach((d, j) => {
          d.classList.toggle("is-active", j === idx);
          d.setAttribute("aria-selected", String(j === idx));
        });
        cardEls.forEach((card, j) => card.classList.toggle("is-active", j === idx));
      }

      function renderCylinder(angleDeg) {
        const radius = cachedRadius;
        drumEl.style.transform = `translate3d(0, 0, ${(-radius * 0.72).toFixed(1)}px) rotateY(${angleDeg.toFixed(2)}deg)`;

        cardEls.forEach((card, idx) => {
          const itemAngle = idx * stepDeg;
          const totalRad = ((itemAngle + angleDeg) * Math.PI) / 180;
          const frontFactor = (Math.cos(totalRad) + 1) / 2; // 1 = front, 0 = back

          const scale = 0.8 + frontFactor * 0.25; // 1.05 front, 0.80 back
          const opacity = 0.16 + Math.pow(frontFactor, 1.4) * 0.84;
          const zIndex = Math.round(frontFactor * 100);

          // Pure GPU-composited transform + opacity (no expensive per-frame blur repaints!)
          card.style.transform = `translate3d(-50%, -50%, 0) rotateY(${itemAngle}deg) translateZ(${radius}px) scale3d(${scale.toFixed(3)}, ${scale.toFixed(3)}, 1)`;
          card.style.opacity = opacity.toFixed(3);
          card.style.zIndex = String(zIndex);
          card.classList.toggle("is-depth-back", frontFactor < 0.42);
        });

        // Smooth continuous progress bar directly from rotation (no root style recalc!)
        const progressNorm = Math.max(0, Math.min(1, -angleDeg / Math.max(1, maxScrollSpanDeg)));
        if (scrubFill) {
          scrubFill.style.transform = `scaleX(${progressNorm.toFixed(4)})`;
        }
        syncActiveUi(normalizeIndexFromAngle(angleDeg));
      }

      function wakeCylinder() {
        if (!rafRunning) {
          rafRunning = true;
          lastTickTime = performance.now();
          requestAnimationFrame(tickCylinder);
        }
      }

      // Frame-rate independent damped spring glide (smooth on 60Hz, 90Hz, 120Hz & 144Hz!)
      function tickCylinder(now) {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTickTime) / 1000));
        lastTickTime = now;

        if (!isDragging) {
          if (Math.abs(velocity) > 0.04) {
            targetAngle += velocity * (dt * 60);
            velocity *= Math.pow(0.92, dt * 60);
            if (Math.abs(velocity) <= 0.32) {
              targetAngle = Math.round(targetAngle / stepDeg) * stepDeg;
              velocity = 0;
            }
          }
          const smooth = REDUCED_MOTION ? 1 : 1 - Math.exp(-dt * 7.2);
          currentAngle += (targetAngle - currentAngle) * smooth;
        } else {
          const dragSmooth = 1 - Math.exp(-dt * 18);
          currentAngle += (targetAngle - currentAngle) * dragSmooth;
        }

        renderCylinder(currentAngle);

        // Sleep RAF loop when settled so scrolling elsewhere stays effortlessly smooth
        const delta = Math.abs(targetAngle - currentAngle);
        if (isDragging || Math.abs(velocity) > 0.04 || delta > 0.03) {
          requestAnimationFrame(tickCylinder);
        } else {
          currentAngle = targetAngle;
          renderCylinder(currentAngle);
          rafRunning = false;
        }
      }

      function spinToIndex(idx) {
        dragOverrideUntil = Date.now() + 2600;
        const currNorm = normalizeIndexFromAngle(currentAngle);
        let delta = idx - currNorm;
        if (delta > total / 2) delta -= total;
        if (delta < -total / 2) delta += total;
        targetAngle = Math.round(currentAngle / stepDeg) * stepDeg - delta * stepDeg;
        velocity = 0;
        wakeCylinder();
      }

      // Scroll-linked glide: scrolling down steps smoothly through 01 -> 05
      function syncFromScroll() {
        if (!stageSection || window.innerWidth <= 960 || isDragging) return;
        if (Date.now() < dragOverrideUntil) return;

        const rect = stageSection.getBoundingClientRect();
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          const stageP = Math.max(0, Math.min(1, -rect.top / cachedStageSpan));
          targetAngle = -stageP * maxScrollSpanDeg;
          wakeCylinder();
        }
      }

      window.addEventListener("scroll", syncFromScroll, { passive: true });
      window.addEventListener(
        "resize",
        () => {
          updateMetrics();
          renderCylinder(currentAngle);
        },
        { passive: true }
      );

      // Clicking a discipline chapter scrolls smoothly (desktop) or spins directly (mobile)
      chapterEls.forEach((item) => {
        item.addEventListener("click", () => {
          const idx = Number(item.dataset.tideIndex);
          if (window.innerWidth > 960 && !REDUCED_MOTION && stageSection) {
            dragOverrideUntil = 0;
            const stageTop = stageSection.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({
              top: stageTop + cachedStageSpan * (idx / Math.max(1, total - 1)),
              behavior: "smooth"
            });
          } else {
            spinToIndex(idx);
          }
        });
      });

      dotEls.forEach((dot) => {
        dot.addEventListener("click", () => spinToIndex(Number(dot.dataset.orbitDot)));
      });
      if (orbitPrevBtn) {
        orbitPrevBtn.addEventListener("click", () =>
          spinToIndex((activeIdx - 1 + total) % total)
        );
      }
      if (orbitNextBtn) {
        orbitNextBtn.addEventListener("click", () =>
          spinToIndex((activeIdx + 1) % total)
        );
      }

      // Click a visible side card to rotate it directly to the front
      cardEls.forEach((card) => {
        card.addEventListener("click", (e) => {
          if (dragMoved) {
            e.preventDefault();
            return;
          }
          const idx = Number(card.dataset.cylIndex);
          if (idx !== activeIdx && !e.target.closest(".cylinder-card-open")) {
            e.preventDefault();
            spinToIndex(idx);
          }
        });
      });

      // Mouse / touch drag with velocity momentum & snap
      if (viewportEl) {
        viewportEl.addEventListener("pointerdown", (e) => {
          if (e.target.closest(".cylinder-card-open")) return;
          isDragging = true;
          dragMoved = false;
          dragStartX = e.clientX;
          lastDragX = e.clientX;
          lastDragTime = performance.now();
          velocity = 0;
          dragOverrideUntil = Date.now() + 4000;
          viewportEl.classList.add("is-dragging");
          wakeCylinder();
        });

        window.addEventListener("pointermove", (e) => {
          if (!isDragging) return;
          const dx = e.clientX - lastDragX;
          if (Math.abs(e.clientX - dragStartX) > 6) dragMoved = true;

          const now = performance.now();
          const dt = Math.max(8, now - lastDragTime);
          const degDelta = dx * 0.28;

          targetAngle += degDelta;
          velocity = (degDelta / dt) * 16;

          lastDragX = e.clientX;
          lastDragTime = now;
          wakeCylinder();
        });

        const endDrag = () => {
          if (!isDragging) return;
          isDragging = false;
          viewportEl.classList.remove("is-dragging");
          if (Math.abs(velocity) < 0.8) {
            targetAngle = Math.round(targetAngle / stepDeg) * stepDeg;
            velocity = 0;
          }
          dragOverrideUntil = Date.now() + 3000;
          wakeCylinder();
          setTimeout(() => {
            dragMoved = false;
          }, 40);
        };

        window.addEventListener("pointerup", endDrag);
        window.addEventListener("pointercancel", endDrag);
      }

      // Initialize once & sync immediately with initial scroll position
      renderCylinder(0);
      syncFromScroll();
    }

    // Home Figma UI/UX Prototypes Showcase
    const figmaCat = categories.find((c) => c.slug === "figma");
    const figmaGrid = document.getElementById("figmaShowcaseGrid");
    if (figmaGrid && figmaCat && Array.isArray(figmaCat.livePrototypes)) {
      figmaGrid.innerHTML = figmaCat.livePrototypes
        .map(
          (proto) => `
          <article class="prototype-card reveal-on-scroll" style="padding:0;overflow:hidden;">
            ${proto.previewImage
              ? `<div class="project-thumb" style="aspect-ratio:16/10;border-bottom:1px solid var(--border-subtle);">
                    <img src="${escapeHtml(encodeAssetPath(proto.previewImage))}"
                         alt="${escapeHtml(proto.title)}"
                         loading="lazy" />
                  </div>`
              : ""
            }
            <div style="padding:22px;display:flex;flex-direction:column;justify-content:space-between;gap:16px;flex:1;">
              <div>
                <span class="badge-chip badge-chip--accent" style="margin-bottom:12px;">${escapeHtml(
              proto.badge
            )}</span>
                <h3 style="font-size:1.35rem;">${escapeHtml(proto.title)}</h3>
                <p style="margin-top:8px;">${escapeHtml(proto.description)}</p>
              </div>
              <div class="prototype-actions">
                <a href="${escapeHtml(encodeAssetPath(proto.url))}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="btn btn-primary btn-sm magnetic-btn">
                  ${escapeHtml(proto.ctaLabel || "Open Prototype ↗")}
                </a>
                <a href="${escapeHtml(getCategoryHref(figmaCat))}"
                   class="btn btn-outline btn-sm"
                   data-nav-link>
                  Explore UI Screens →
                </a>
              </div>
            </div>
          </article>
        `
        )
        .join("");
    }

    // Home InDesign & Editorial Print Showcase
    const indesignCat = categories.find((c) => c.slug === "indesign");
    const indesignGrid = document.getElementById("indesignShowcaseGrid");
    if (indesignGrid && indesignCat && Array.isArray(indesignCat.items)) {
      const previewItems = indesignCat.items.slice(0, 3).map((it) => ({
        ...it,
        categoryLabel: indesignCat.navLabel
      }));
      indesignGrid.innerHTML = previewItems
        .map((item, idx) => createProjectCardHtml(item, idx, indesignCat.navLabel, false))
        .join("");

      indesignGrid.querySelectorAll(".project-card").forEach((card) => {
        const open = () => openProjectItem(previewItems, Number(card.dataset.projectIndex));
        card.addEventListener("click", open);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      });
    }

    // Category Cards (Auto-generated from sub-folders)
    const catGrid = document.getElementById("categoryCardsGrid");
    if (catGrid) {
      catGrid.innerHTML = categories
        .map(
          (cat, i) => `
          <a href="${escapeHtml(getCategoryHref(cat))}" class="category-card reveal-on-scroll" data-tide-card data-nav-link>
            <div class="category-card-bg">
              <img src="${escapeHtml(encodeAssetPath(cat.bannerImage || cat.items[0]?.file || ""))}"
                   alt="${escapeHtml(cat.title)}"
                   loading="lazy" />
            </div>
            <div class="category-card-top">
              <span class="category-index">0${i + 1} / FOLDER: ${escapeHtml(cat.folder.toUpperCase())}</span>
              <span class="category-arrow" aria-hidden="true">↗</span>
            </div>
            <div class="category-card-bottom">
              <h3 class="category-card-title">${escapeHtml(cat.title)}</h3>
              <p class="category-card-desc">${escapeHtml(cat.description)}</p>
              <div class="category-card-meta">
                ${cat.items.length} Projects ${cat.livePrototypes ? `• ${cat.livePrototypes.length} Live HTML Pages` : ""
            }
              </div>
            </div>
          </a>
        `
        )
        .join("");
    }

    // Home About Teaser + Email Copy
    const homeBioEl = document.getElementById("homeAboutBio");
    if (homeBioEl) homeBioEl.textContent = cfg.shortBio;

    const homeEmailEl = document.getElementById("homeEmailText");
    if (homeEmailEl) homeEmailEl.textContent = cfg.email;

    bindEmailCopyButtons();
  }

  function renderCategoryPage(explicitSlug) {
    const params = new URLSearchParams(window.location.search);
    const slug = (explicitSlug || params.get("cat") || "").toLowerCase();
    const categories = window.CATEGORIES || [];
    const cat = categories.find((c) => c.slug.toLowerCase() === slug) || categories[0];
    if (!cat) return;

    document.title = `${cat.title} — ${window.SITE_CONFIG.name}`;

    const bannerImg = document.getElementById("catBannerImg");
    const eyebrow = document.getElementById("catEyebrow");
    const title = document.getElementById("catTitle");
    const desc = document.getElementById("catDesc");
    const countLabel = document.getElementById("catCountLabel");

    if (bannerImg) {
      bannerImg.src = encodeAssetPath(cat.bannerImage || cat.items[0]?.file || "");
      bannerImg.alt = cat.title;
    }
    if (eyebrow) eyebrow.textContent = `Folder / ${cat.folder}`;
    if (title) title.textContent = cat.title;
    if (desc) desc.textContent = cat.description;

    // Live Prototypes section (for Red Magic UI/UX & Figma UI/UX folders)
    const protoSection = document.getElementById("livePrototypesWrap");
    if (protoSection && Array.isArray(cat.livePrototypes) && cat.livePrototypes.length) {
      protoSection.style.display = "block";
      protoSection.innerHTML = `
        <div class="section-header" style="margin-bottom:20px;">
          <div>
            <span class="eyebrow">${escapeHtml(cat.prototypeEyebrow || "Interactive HTML Builds")}</span>
            <h2 class="section-heading" style="font-size:clamp(1.5rem,2.6vw,2.2rem);margin-top:8px;">
              ${escapeHtml(cat.prototypeHeading || "Live Coded UI/UX Prototypes")}
            </h2>
          </div>
          <p class="section-sub" style="font-size:0.92rem;">
            ${escapeHtml(
        cat.prototypeSubtitle ||
        "Launch the real multi-page REDMAGIC web experience directly in your browser."
      )}
          </p>
        </div>
        <div class="prototypes-grid">
          ${cat.livePrototypes
          .map(
            (p) => `
            <a href="${escapeHtml(encodeAssetPath(p.url))}"
               target="_blank"
               rel="noopener noreferrer"
               class="prototype-card reveal-on-scroll"
               aria-label="Open ${escapeHtml(p.title)}"
               ${p.previewImage ? 'style="padding:0;overflow:hidden;"' : ""}>
              ${p.previewImage
                ? `<div class="project-thumb" style="aspect-ratio:16/10;border-bottom:1px solid var(--border-subtle);">
                      <img src="${escapeHtml(encodeAssetPath(p.previewImage))}"
                           alt="${escapeHtml(p.title)}"
                           loading="lazy" />
                    </div>`
                : ""
              }
              <div style="${p.previewImage
                ? "padding:20px;display:flex;flex-direction:column;justify-content:space-between;gap:14px;flex:1;"
                : "display:flex;flex-direction:column;justify-content:space-between;gap:14px;flex:1;"
              }">
                <div>
                  <span class="badge-chip badge-chip--accent" style="margin-bottom:12px;">${escapeHtml(
                p.badge
              )}</span>
                  <h3>${escapeHtml(p.title)}</h3>
                  <p style="margin-top:8px;">${escapeHtml(p.description)}</p>
                </div>
                <div class="prototype-actions">
                  <span class="btn btn-primary btn-sm">
                    ${escapeHtml(p.ctaLabel || "Open Live Page ↗")}
                  </span>
                  ${/^https?:\/\//i.test(p.url)
                ? `<span class="font-mono" style="font-size:0.72rem;color:var(--text-muted);">Figma Interactive Flow</span>`
                : `<span class="font-mono" style="font-size:0.72rem;color:var(--text-muted);">${escapeHtml(
                  p.url
                )}</span>`
              }
                </div>
              </div>
            </a>
          `
          )
          .join("")}
        </div>
      `;
    }

    // Build filter pills
    const tags = ["All", ...Array.from(new Set(cat.items.map((it) => it.tag).filter(Boolean)))];
    const filterContainer = document.getElementById("filterPills");
    const galleryEl = document.getElementById("categoryGallery");

    let activeTag = "All";

    function renderGallery() {
      const filtered =
        activeTag === "All"
          ? cat.items
          : cat.items.filter((it) => (it.tag || "") === activeTag);

      const enriched = filtered.map((it) => ({
        ...it,
        categoryLabel: cat.navLabel || cat.title
      }));

      if (countLabel) {
        countLabel.textContent = `Showing ${enriched.length} of ${cat.items.length} real files in /${cat.folder}`;
      }

      galleryEl.innerHTML = enriched
        .map((item, idx) => createProjectCardHtml(item, idx, cat.navLabel, true))
        .join("");

      galleryEl.querySelectorAll(".project-card").forEach((card) => {
        const open = () => openProjectItem(enriched, Number(card.dataset.projectIndex));
        card.addEventListener("click", open);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      });

      // Trigger reveal for newly filtered cards
      initScrollEffects();
    }

    if (filterContainer) {
      filterContainer.innerHTML = tags
        .map(
          (tag) => `
          <button type="button"
                  class="filter-pill ${tag === activeTag ? "is-active" : ""}"
                  data-filter="${escapeHtml(tag)}">
            ${escapeHtml(tag)}
          </button>
        `
        )
        .join("");

      filterContainer.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-pill");
        if (!btn) return;
        activeTag = btn.dataset.filter;
        filterContainer.querySelectorAll(".filter-pill").forEach((el) => {
          el.classList.toggle("is-active", el === btn);
        });
        renderGallery();
      });
    }

    renderGallery();
  }

  function renderAboutPage() {
    const cfg = window.SITE_CONFIG;
    const shortBio = document.getElementById("aboutShortBio");
    const extBio = document.getElementById("aboutExtendedBio");
    const skillsGrid = document.getElementById("aboutSkillsGrid");
    const toolsWrap = document.getElementById("aboutToolsWrap");
    const expList = document.getElementById("aboutExperienceList");

    if (shortBio) shortBio.textContent = cfg.shortBio;
    if (extBio) extBio.textContent = cfg.extendedBio;

    if (skillsGrid) {
      skillsGrid.innerHTML = (cfg.skills || [])
        .map(
          (s, i) => `
          <div class="info-card reveal-on-scroll">
            <div class="info-card-num">0${i + 1}</div>
            <h3>${escapeHtml(s.title)}</h3>
            <p>${escapeHtml(s.description)}</p>
          </div>
        `
        )
        .join("");
    }

    if (toolsWrap) {
      toolsWrap.innerHTML = (cfg.tools || [])
        .map((t) => `<span class="badge-chip" style="padding:10px 16px;font-size:0.8rem;">${escapeHtml(t)}</span>`)
        .join("");
    }

    if (expList) {
      expList.innerHTML = (cfg.experience || [])
        .map(
          (ex) => `
          <div class="timeline-item reveal-on-scroll">
            <div class="timeline-period">${escapeHtml(ex.period)}</div>
            <div>
              <h3 class="font-display" style="font-size:1.25rem;font-weight:700;">${escapeHtml(
            ex.role
          )}</h3>
              <div class="font-mono" style="font-size:0.8rem;color:var(--text-muted);margin:4px 0 10px;">
                ${escapeHtml(ex.org)}
              </div>
              <p style="color:var(--text-secondary);font-size:0.94rem;">${escapeHtml(ex.summary)}</p>
            </div>
          </div>
        `
        )
        .join("");
    }
  }

  function renderContactPage() {
    const cfg = window.SITE_CONFIG;
    const emailEl = document.getElementById("contactEmailValue");
    const socialsWrap = document.getElementById("contactSocialsWrap");
    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");

    if (emailEl) emailEl.textContent = cfg.email;

    if (socialsWrap) {
      socialsWrap.innerHTML = (cfg.socials || [])
        .map(
          (s) => `
          <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="contact-link-card">
            <div>
              <div class="font-mono" style="font-size:0.72rem;color:var(--accent);text-transform:uppercase;">
                ${escapeHtml(s.label)}
              </div>
              <div style="font-weight:600;margin-top:4px;">${escapeHtml(s.handle)}</div>
            </div>
            <span aria-hidden="true">↗</span>
          </a>
        `
        )
        .join("");
    }

    bindEmailCopyButtons();

    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = form.querySelector("#senderName").value.trim();
        const email = form.querySelector("#senderEmail").value.trim();
        const projectType = form.querySelector("#projectType").value;
        const message = form.querySelector("#senderMessage").value.trim();
        const submitBtn = form.querySelector('button[type="submit"]');

        const subjectText = `[Portfolio Inquiry] ${projectType} — from ${name}`;
        const bodyText = `Name: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\nMessage:\n${message}`;
        const mailtoHref = `mailto:${cfg.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
        const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(cfg.email)}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;

        const linksHtml = `<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:8px;">
          <a href="${gmailHref}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">Send via Gmail ↗</a>
          <a href="${mailtoHref}" style="text-decoration:underline;font-weight:600;">Open Mail App ↗</a>
        </div>`;

        if (window.location.protocol === "file:") {
          status.className = "form-status is-success";
          status.innerHTML = `Your message for <strong>${escapeHtml(cfg.email)}</strong> is ready! Click below to send via Gmail or your mail app:${linksHtml}`;
          return;
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Sending...";
        }

        try {
          const endpoint = cfg.formSubmitEndpoint || `https://formsubmit.co/ajax/${encodeURIComponent(cfg.email)}`;
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              _subject: subjectText,
              _replyto: email,
              _template: "table",
              _captcha: "false",
              name,
              email,
              projectType,
              message
            })
          });
          const data = await res.json().catch(() => ({}));
          const ok = res.ok && (data.success === true || data.success === "true");
          const msg = data.message || "";

          if (ok) {
            status.className = "form-status is-success";
            status.innerHTML = `Thanks <strong>${escapeHtml(name)}</strong>! Your inquiry was sent to <strong>${escapeHtml(cfg.email)}</strong>.`;
            form.reset();
          } else if (/activat/i.test(msg)) {
            status.className = "form-status is-success";
            status.innerHTML = `One-time activation email sent to <strong>${escapeHtml(cfg.email)}</strong>. Click "Activate Form" once to receive all future messages automatically.${linksHtml}`;
          } else {
            throw new Error(msg || "Could not send automatically.");
          }
        } catch {
          status.className = "form-status is-success";
          status.innerHTML = `Ready to send to <strong>${escapeHtml(cfg.email)}</strong> — click below:${linksHtml}`;
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "Send Inquiry ↗";
          }
        }
      });
    }
  }

  function bindEmailCopyButtons() {
    const cfg = window.SITE_CONFIG;
    document.querySelectorAll("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(cfg.email);
          const prev = btn.textContent;
          btn.textContent = "Copied!";
          setTimeout(() => {
            btn.textContent = prev;
          }, 1800);
        } catch {
          window.location.href = `mailto:${cfg.email}`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     BOOTSTRAP ON DOM READY
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    buildNavigation();
    initPageTransitions();
    initCursorAndMagnetics();

    const pageType = document.body.dataset.page || "home";
    if (pageType === "home") {
      renderHomePage();
    } else if (pageType === "category") {
      renderCategoryPage(document.body.dataset.category || "");
    } else if (pageType === "about") {
      renderAboutPage();
    } else if (pageType === "contact") {
      renderContactPage();
    }

    initScrollEffects();
  });
})();
