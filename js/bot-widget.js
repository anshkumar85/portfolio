/* ==========================================================================
   ANSH KUMAR — INTERACTIVE FLOATING AI PORTFOLIO BOT WIDGET ("AK Bot")
   --------------------------------------------------------------------------
   - Zero external dependencies (lightweight inline SVG + vanilla JS)
   - Fixed bottom-right with collapsible avatar & expandable chat panel
   - Smooth cursor eye-tracking (lerp) + randomized blinking + mood reactions
   - Proactive "Where did you find this portfolio?" bubble + instant Q&A
   - Built-in Hire / Inquiry form wired to /api/bot-inquiry -> gy190080@gmail.com
   - Respects prefers-reduced-motion & full keyboard accessibility (Esc, focus)
   ========================================================================== */

(function () {
  "use strict";

  const REDUCED_MOTION =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const STORAGE_KEYS = {
    source: "ak_bot_source",
    greetingSeen: "ak_bot_greeting_dismissed",
    cooldownUntil: "ak_bot_last_submit_at"
  };

  const SOURCE_CHIPS = [
    "LinkedIn",
    "Behance / Dribbble",
    "Fiverr / Upwork",
    "GitHub",
    "Referral / Search"
  ];

  const DEFAULT_CHIPS = [
    { label: "Projects", query: "Show me your best projects" },
    { label: "Skills & Tools", query: "What skills and tools do you use?" },
    { label: "Availability", query: "Are you available for freelance or full-time work?" },
    { label: "Hire / Contact Ansh", action: "hire" }
  ];

  const CLIENT_COOLDOWN_MS = 30 * 1000;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeSessionGet(key) {
    try {
      return window.sessionStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeSessionSet(key, value) {
    try {
      window.sessionStorage.setItem(key, value);
    } catch {
      // Ignore storage restrictions
    }
  }

  function getConfig() {
    const cfg = window.SITE_CONFIG || {};
    return {
      name: cfg.name || "ANSH KUMAR",
      email: cfg.email || "gy190080@gmail.com",
      location: cfg.location || "India • Available for Freelance & Full-Time",
      shortBio:
        cfg.shortBio ||
        "Multidisciplinary Graphic Designer, UI/UX Designer & Photoshop Artist crafting bold brand identities, commercial campaigns, and interactive web experiences.",
      tools: Array.isArray(cfg.tools)
        ? cfg.tools
        : [
            "Adobe Photoshop",
            "Adobe Illustrator",
            "Figma",
            "Adobe InDesign",
            "CorelDRAW",
            "WordPress",
            "Webflow",
            "Uizard",
            "Canva",
            "AI Prompting",
            "Claude AI",
            "Antigravity",
            "VS Code",
            "HTML5 / CSS3 / JavaScript",
            "Bootstrap 5"
          ],
      socials: Array.isArray(cfg.socials) ? cfg.socials : [],
      endpoint: cfg.botInquiryEndpoint || "/api/bot-inquiry",
      formSubmitEndpoint:
        cfg.formSubmitEndpoint || `https://formsubmit.co/ajax/${encodeURIComponent(cfg.email || "gy190080@gmail.com")}`,
      formspreeEndpoint: cfg.formspreeEndpoint || ""
    };
  }

  function createBotSvg(idSuffix) {
    const gradId = `akBotBody_${idSuffix}`;
    const visorId = `akBotVisor_${idSuffix}`;
    return `
      <svg class="ak-bot-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="12" y1="14" x2="52" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#2a2a36" />
            <stop offset="55%" stop-color="#171720" />
            <stop offset="100%" stop-color="#0f0f15" />
          </linearGradient>
          <linearGradient id="${visorId}" x1="14" y1="24" x2="50" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#07070a" />
            <stop offset="100%" stop-color="#12141a" />
          </linearGradient>
        </defs>

        <!-- Antenna -->
        <line x1="32" y1="15" x2="32" y2="8.5" stroke="#5e626e" stroke-width="2.4" stroke-linecap="round" />
        <circle class="ak-antenna-tip" cx="32" cy="7" r="3.4" />

        <!-- Success sparkles -->
        <path class="ak-sparkle" d="M12 11l1.2 2.8L16 15l-2.8 1.2L12 19l-1.2-2.8L8 15l2.8-1.2L12 11z" fill="#d4ff3f" />
        <path class="ak-sparkle" d="M53 10l0.9 2.1L56 13l-2.1 0.9L53 16l-0.9-2.1L50 13l2.1-0.9L53 10z" fill="#d4ff3f" />

        <!-- Side ear pads -->
        <rect x="6.5" y="29" width="5.5" height="12" rx="2.75" fill="#23232f" stroke="#d4ff3f" stroke-opacity="0.45" stroke-width="1" />
        <rect x="52" y="29" width="5.5" height="12" rx="2.75" fill="#23232f" stroke="#d4ff3f" stroke-opacity="0.45" stroke-width="1" />

        <!-- Capsule Head -->
        <rect x="10.5" y="15" width="43" height="39" rx="17" fill="url(#${gradId})" stroke="#3b3d4a" stroke-width="1.3" />
        <!-- Subtle top specular -->
        <path d="M19 18.5h26" stroke="#ffffff" stroke-opacity="0.22" stroke-width="1.6" stroke-linecap="round" />

        <!-- Recessed Visor -->
        <rect x="15.5" y="23.5" width="33" height="22" rx="10" fill="url(#${visorId})" stroke="#d4ff3f" stroke-opacity="0.28" stroke-width="1" />

        <!-- Eyes (tracked group moves slightly inside visor) -->
        <g class="ak-eye-track">
          <!-- Left Eye -->
          <g class="ak-eye-group ak-eye-normal">
            <rect x="21.5" y="29.5" width="6.5" height="9.2" rx="3.25" fill="#d4ff3f" />
            <circle class="ak-pupil-shine" cx="24" cy="32" r="1.4" fill="#ffffff" fill-opacity="0.92" />
          </g>
          <!-- Right Eye -->
          <g class="ak-eye-group ak-eye-normal">
            <rect x="36" y="29.5" width="6.5" height="9.2" rx="3.25" fill="#d4ff3f" />
            <circle class="ak-pupil-shine" cx="38.5" cy="32" r="1.4" fill="#ffffff" fill-opacity="0.92" />
          </g>
          <!-- Happy smiling crescent eyes -->
          <path class="ak-eye-happy" d="M21 35.5c1.1-3.3 5.4-3.3 6.5 0" stroke="#d4ff3f" stroke-width="2.6" stroke-linecap="round" />
          <path class="ak-eye-happy" d="M36.5 35.5c1.1-3.3 5.4-3.3 6.5 0" stroke="#d4ff3f" stroke-width="2.6" stroke-linecap="round" />
        </g>

        <!-- Cute tiny smile glow -->
        <path d="M28.5 41.2c2.1 1.6 4.9 1.6 7 0" stroke="#d4ff3f" stroke-opacity="0.55" stroke-width="1.5" stroke-linecap="round" />

        <!-- Subtle cheek glow -->
        <ellipse cx="19.5" cy="39.5" rx="2.3" ry="1.2" fill="#d4ff3f" fill-opacity="0.16" />
        <ellipse cx="44.5" cy="39.5" rx="2.3" ry="1.2" fill="#d4ff3f" fill-opacity="0.16" />
      </svg>
    `;
  }

  function buildSourceReply(source) {
    const map = {
      LinkedIn:
        `Awesome to meet you from <strong>LinkedIn</strong>! Ansh is available for freelance projects and full-time <strong>UI/UX &amp; Graphic Design</strong> roles.`,
      "Behance / Dribbble":
        `Welcome from <strong>Behance / Dribbble</strong>! Glad the visual work caught your eye — ask about any campaign, mockup, or Figma prototype.`,
      "Fiverr / Upwork":
        `Hey there from <strong>Fiverr / Upwork</strong>! You can send a quick project brief right here and it goes straight to Ansh's inbox.`,
      GitHub:
        `Nice to see you from <strong>GitHub</strong>! Ansh pairs high-contrast visual design with clean <strong>HTML5, CSS3, Bootstrap 5, JS &amp; WordPress</strong> builds.`,
      "Referral / Search":
        `Welcome! Thanks for finding Ansh's portfolio via <strong>Referral / Search</strong>. Ask me anything about his projects, skills, or availability.`
    };
    return map[source] || `Great to have you here! Ask me anything about Ansh's work, tools, or availability.`;
  }

  function buildBotAnswer(rawText, cfg) {
    const q = String(rawText || "").toLowerCase().trim();
    const cats = Array.isArray(window.CATEGORIES) ? window.CATEGORIES : [];
    const totalProjects = cats.reduce((acc, c) => acc + ((c.items && c.items.length) || 0), 0);

    // Greeting / small talk
    if (/^(hi|hello|hey|yo|hii|helo|good morning|good evening|good afternoon|sup)\b/.test(q)) {
      return {
        html: `Hey! I'm <strong>AK Bot</strong>, Ansh's portfolio assistant. I can tell you about his <strong>${totalProjects}+ design pieces</strong>, skills &amp; tools, availability, or help you send a direct hiring inquiry.`,
        chips: DEFAULT_CHIPS
      };
    }

    // Thanks
    if (/^(thanks|thank you|thx|ty|awesome|nice|cool)\b/.test(q)) {
      return {
        html: `You're welcome! Let me know if you want to explore a specific category or reach out to Ansh directly.`,
        chips: [
          { label: "Projects", query: "Show me your projects" },
          { label: "Hire / Contact Ansh", action: "hire" }
        ]
      };
    }

    // Hire / availability / rate / budget / freelance / full-time / job
    if (/(hire|availab|freelance|full[- ]?time|job|role|commission|book|price|pricing|rate|cost|budget|quote|collaborat|work with)/.test(q)) {
      return {
        html: `Ansh is currently <strong>${escapeHtml(cfg.location)}</strong> and usually replies within <strong>24 hours</strong>.
        <ul>
          <li>Open for UI/UX web design, brand identities, campaigns &amp; print</li>
          <li>Direct inquiry sends straight to <strong>${escapeHtml(cfg.email)}</strong></li>
        </ul>`,
        chips: [
          { label: "Hire / Contact Ansh", action: "hire" },
          { label: "Skills & Tools", query: "What skills and tools do you use?" },
          { label: "Copy Email", action: "copy-email" }
        ]
      };
    }

    // Contact / email / social
    if (/(contact|email|mail|reach|linkedin|behance|social|message|phone|connect)/.test(q)) {
      const socialLinks = cfg.socials
        .map((s) => `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}</a>`)
        .join(" · ");
      return {
        html: `You can reach Ansh directly via <strong><a href="mailto:${escapeHtml(cfg.email)}">${escapeHtml(cfg.email)}</a></strong>${
          socialLinks ? ` or on ${socialLinks}` : ""
        }. The fastest way is the built-in inquiry form below!`,
        chips: [
          { label: "Hire / Contact Ansh", action: "hire" },
          { label: "Copy Email", action: "copy-email" }
        ]
      };
    }

    // Printing & packaging
    if (/(print|packag|brochure|menu|stationery|editorial|magazine|vogue|indesign|coreldraw|flyer|card)/.test(q)) {
      return {
        html: `Ansh designs production-ready <strong>printing, packaging &amp; editorial layouts</strong> using <strong>InDesign, Illustrator &amp; CorelDRAW</strong>:
        <ul>
          <li>Fashion magazine covers &amp; multi-spread lookbooks (VOGUE India)</li>
          <li>Tri-fold brochures, menus &amp; luxury real-estate print</li>
          <li>Business cards, signage &amp; brand stationery mockups</li>
        </ul>
        Explore <a href="indesign.html">InDesign Layouts</a> or <a href="illustrator.html">Brand &amp; Print Work</a>.`,
        chips: [
          { label: "Projects", query: "Show me your projects" },
          { label: "Hire / Contact Ansh", action: "hire" }
        ]
      };
    }

    // Web / frontend / HTML / CSS / Bootstrap / JS / WordPress / Webflow
    if (/(web|front[- ]?end|html|css|javascript|js\b|bootstrap|wordpress|webflow|code|coding|responsive|website|landing page)/.test(q)) {
      return {
        html: `On the web &amp; frontend side, Ansh builds clean, responsive sites with:
        <ul>
          <li><strong>HTML5, CSS3, Bootstrap 5 &amp; JavaScript</strong></li>
          <li><strong>WordPress &amp; Webflow</strong> websites</li>
          <li>Custom scroll motion &amp; interactive product pages (like the <a href="red-magic.html">REDMAGIC Ecosystem</a>)</li>
        </ul>`,
        chips: [
          { label: "Figma / UI/UX", query: "Tell me about your UI/UX and Figma work" },
          { label: "Hire / Contact Ansh", action: "hire" }
        ]
      };
    }

    // UI/UX / Figma / prototype / Uizard
    if (/(ui|ux|figma|prototype|wireframe|uizard|app|interface|e-?commerce|aura)/.test(q)) {
      return {
        html: `Ansh designs high-contrast <strong>UI/UX systems &amp; clickable Figma prototypes</strong>:
        <ul>
          <li><strong>AURA® Clothing</strong> editorial storefront &amp; PDP flows</li>
          <li><strong>E-commerce</strong> discovery &amp; deal-page architectures</li>
          <li>Rapid wireframing with <strong>Uizard</strong> &amp; interactive builds in HTML/CSS/JS</li>
        </ul>
        Browse <a href="figma.html">Figma UI/UX Systems</a> or <a href="red-magic.html">REDMAGIC Web UI</a>.`,
        chips: [
          { label: "Web & Code", query: "Tell me about your web development skills" },
          { label: "Hire / Contact Ansh", action: "hire" }
        ]
      };
    }

    // Skills & Tools
    if (/(skill|tool|software|stack|tech|ai|claude|antigravity|vs code|canva|photoshop|illustrator|what can you do|capabilit)/.test(q)) {
      const toolBadges = cfg.tools.map((t) => escapeHtml(t)).join(", ");
      return {
        html: `<strong>Core Disciplines:</strong> UI/UX design, Figma prototyping, graphic &amp; editorial design, printing &amp; packaging, and HTML/CSS/Bootstrap/JS/WordPress web builds.
        <br /><br /><strong>Toolkit:</strong> ${toolBadges}.`,
        chips: [
          { label: "Projects", query: "Show me your projects" },
          { label: "Availability", query: "Are you available to hire?" },
          { label: "Hire / Contact Ansh", action: "hire" }
        ]
      };
    }

    // Projects / Portfolio / Work
    if (/(project|portfolio|work|case stud|example|show|sample|gallery|red ?magic|nexora|atriora|dior|jordan|sneaker)/.test(q)) {
      const catList = cats.length
        ? cats
            .map(
              (c) =>
                `<li><a href="${escapeHtml(c.pageUrl)}">${escapeHtml(c.title)}</a> (${(c.items && c.items.length) || 0} pieces)</li>`
            )
            .join("")
        : `<li><a href="photoshope.html">Photoshop &amp; Key Visuals</a></li>
           <li><a href="illustrator.html">Illustrator &amp; Brand Systems</a></li>
           <li><a href="indesign.html">InDesign &amp; Editorial Print</a></li>
           <li><a href="figma.html">Figma UI/UX Systems</a></li>
           <li><a href="red-magic.html">REDMAGIC Gaming Ecosystem</a></li>`;
      return {
        html: `Here are Ansh's featured portfolio collections (<strong>${totalProjects || "50+"} pieces</strong> total):
        <ul>${catList}</ul>`,
        chips: [
          { label: "UI/UX & Figma", query: "Tell me about Figma UI/UX work" },
          { label: "Print & Packaging", query: "Tell me about printing and packaging" },
          { label: "Hire / Contact Ansh", action: "hire" }
        ]
      };
    }

    // About / Bio / Who
    if (/(about|who is|ansh|bio|experience|background|location|where.*based|india)/.test(q)) {
      return {
        html: `${escapeHtml(cfg.shortBio)}<br /><br />Based in <strong>${escapeHtml(cfg.location)}</strong>. See the full story on <a href="about.html">About Ansh</a>.`,
        chips: [
          { label: "Projects", query: "Show me your projects" },
          { label: "Skills & Tools", query: "What skills and tools do you use?" },
          { label: "Hire / Contact Ansh", action: "hire" }
        ]
      };
    }

    // Fallback
    return {
      html: `I'm best at answering questions about Ansh's <strong>projects</strong>, <strong>UI/UX &amp; Figma prototypes</strong>, <strong>graphic/editorial &amp; print design</strong>, <strong>web/WordPress skills</strong>, and <strong>availability</strong>. Want to start a project together?`,
      chips: DEFAULT_CHIPS
    };
  }

  function initBotWidget() {
    if (document.getElementById("akBotRoot")) return;
    const cfg = getConfig();

    const root = document.createElement("aside");
    root.id = "akBotRoot";
    root.className = "ak-bot-root";
    root.setAttribute("aria-label", "Portfolio AI Assistant");

    root.innerHTML = `
      <!-- Proactive First-Visit Speech Bubble -->
      <div class="ak-bot-bubble" id="akBotBubble" role="region" aria-label="Quick greeting" hidden>
        <div class="ak-bot-bubble-head">
          <div>
            <div class="ak-bot-bubble-label">
              <span class="ak-bot-status-dot" aria-hidden="true"></span>
              <span>AK Bot · Quick Hello</span>
            </div>
            <p class="ak-bot-bubble-text">Where did you find this portfolio?</p>
          </div>
          <button type="button" class="ak-bot-icon-close" id="akBubbleClose" aria-label="Dismiss greeting">&times;</button>
        </div>
        <div class="ak-bot-chips" id="akBubbleChips">
          ${SOURCE_CHIPS.map(
            (src) => `<button type="button" class="ak-bot-chip" data-source="${escapeHtml(src)}">${escapeHtml(src)}</button>`
          ).join("")}
        </div>
      </div>

      <!-- Expandable Chat & Hire Panel -->
      <section class="ak-bot-panel" id="akBotPanel" role="dialog" aria-modal="false" aria-label="Chat with AK Bot" hidden>
        <header class="ak-bot-header">
          <div class="ak-bot-brand">
            <div class="ak-bot-mini-avatar">${createBotSvg("mini")}</div>
            <div>
              <div class="ak-bot-title">AK Bot</div>
              <div class="ak-bot-subtitle">
                <span class="ak-bot-status-dot" aria-hidden="true"></span>
                <span>Ansh's Portfolio Assistant</span>
              </div>
            </div>
          </div>
          <button type="button" class="ak-bot-icon-close" id="akPanelClose" aria-label="Close assistant panel">&times;</button>
        </header>

        <div class="ak-bot-tabs" role="tablist" aria-label="Assistant modes">
          <button type="button" class="ak-bot-tab is-active" id="akTabChat" role="tab" aria-selected="true" aria-controls="akViewChat">
            Ask Q&amp;A
          </button>
          <button type="button" class="ak-bot-tab" id="akTabHire" role="tab" aria-selected="false" aria-controls="akViewHire">
            Hire / Inquiry
          </button>
        </div>

        <!-- Chat View -->
        <div class="ak-bot-view" id="akViewChat" role="tabpanel" aria-labelledby="akTabChat">
          <div class="ak-bot-messages" id="akBotMessages" aria-live="polite"></div>
          <form class="ak-bot-composer" id="akBotComposer" autocomplete="off">
            <label class="ak-bot-hp" for="akBotChatInput">Ask a question</label>
            <input
              id="akBotChatInput"
              class="ak-bot-input"
              type="text"
              placeholder="Ask about projects, skills, availability..."
              maxlength="400"
            />
            <button type="submit" class="ak-bot-send" aria-label="Send message">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M22 2L11 13" />
                <path d="M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </form>
        </div>

        <!-- Hire / Inquiry View -->
        <div class="ak-bot-view" id="akViewHire" role="tabpanel" aria-labelledby="akTabHire" hidden>
          <form class="ak-bot-form" id="akHireForm" novalidate>
            <p class="ak-bot-form-intro">
              Send a quick project brief or hiring note straight to <strong>${escapeHtml(cfg.email)}</strong>. Replies usually within 24h.
            </p>

            <!-- Honeypot spam trap -->
            <div class="ak-bot-hp" aria-hidden="true">
              <label for="akHpWebsite">Leave this field empty</label>
              <input id="akHpWebsite" name="website" type="text" tabindex="-1" autocomplete="off" />
            </div>

            <div class="ak-bot-field">
              <label for="akHireName">Your Name *</label>
              <input id="akHireName" name="name" type="text" placeholder="Alex Rivera" maxlength="100" required />
            </div>

            <div class="ak-bot-field">
              <label for="akHireEmail">Your Email *</label>
              <input id="akHireEmail" name="email" type="email" placeholder="alex@company.com" maxlength="160" required />
            </div>

            <div class="ak-bot-field">
              <label for="akHireProject">Project Type / Budget or Role *</label>
              <select id="akHireProject" name="projectType" required>
                <option value="UI/UX Design & Figma Prototype">UI/UX Design &amp; Figma Prototype</option>
                <option value="Brand Identity, Print & Packaging">Brand Identity, Print &amp; Packaging</option>
                <option value="Photoshop Campaign / Key Visual">Photoshop Campaign / Key Visual</option>
                <option value="Website Build (HTML/CSS/JS/WordPress)">Website Build (HTML/CSS/JS/WordPress)</option>
                <option value="Full-Time Design Role">Full-Time Design Role</option>
                <option value="Freelance / Retainer (Custom Budget)">Freelance / Retainer (Custom Budget)</option>
              </select>
            </div>

            <div class="ak-bot-field">
              <label for="akHireSource">How did you find me? (Optional)</label>
              <input id="akHireSource" name="source" type="text" list="akSourceOptions" placeholder="LinkedIn, Behance, Referral..." maxlength="100" />
              <datalist id="akSourceOptions">
                ${SOURCE_CHIPS.map((s) => `<option value="${escapeHtml(s)}"></option>`).join("")}
              </datalist>
            </div>

            <div class="ak-bot-field">
              <label for="akHireMessage">Message *</label>
              <textarea id="akHireMessage" name="message" rows="3" placeholder="Share goals, timeline, or role details..." maxlength="2000" required></textarea>
            </div>

            <div class="ak-bot-form-status" id="akHireStatus" role="status" aria-live="polite" hidden></div>

            <button type="submit" class="ak-bot-submit" id="akHireSubmit">
              <span>Send Inquiry</span>
              <span aria-hidden="true">↗</span>
            </button>

            <div class="ak-bot-fallback">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=${encodeURIComponent(cfg.email)}&amp;su=Portfolio%20Inquiry" target="_blank" rel="noopener noreferrer">Open Gmail ↗</a>
                <a href="mailto:${escapeHtml(cfg.email)}?subject=Portfolio%20Inquiry">Mail App</a>
              </div>
              <button type="button" class="ak-bot-copy-btn" id="akCopyEmailBtn">Copy email</button>
            </div>
          </form>
        </div>
      </section>

      <!-- Collapsible Floating Bot Avatar Launcher -->
      <button
        type="button"
        class="ak-bot-launcher"
        id="akBotLauncher"
        aria-expanded="false"
        aria-controls="akBotPanel"
        aria-label="Open Ansh's AI portfolio assistant"
      >
        ${createBotSvg("main")}
        <span class="ak-bot-unread" id="akBotUnread" aria-hidden="true" hidden></span>
      </button>
    `;

    document.body.appendChild(root);

    // Elements
    const bubble = root.querySelector("#akBotBubble");
    const bubbleClose = root.querySelector("#akBubbleClose");
    const panel = root.querySelector("#akBotPanel");
    const panelClose = root.querySelector("#akPanelClose");
    const launcher = root.querySelector("#akBotLauncher");
    const unreadDot = root.querySelector("#akBotUnread");
    const tabChat = root.querySelector("#akTabChat");
    const tabHire = root.querySelector("#akTabHire");
    const viewChat = root.querySelector("#akViewChat");
    const viewHire = root.querySelector("#akViewHire");
    const messagesEl = root.querySelector("#akBotMessages");
    const composer = root.querySelector("#akBotComposer");
    const chatInput = root.querySelector("#akBotChatInput");
    const hireForm = root.querySelector("#akHireForm");
    const hireName = root.querySelector("#akHireName");
    const hireEmail = root.querySelector("#akHireEmail");
    const hireProject = root.querySelector("#akHireProject");
    const hireSource = root.querySelector("#akHireSource");
    const hireMessage = root.querySelector("#akHireMessage");
    const hireHp = root.querySelector("#akHpWebsite");
    const hireStatus = root.querySelector("#akHireStatus");
    const hireSubmit = root.querySelector("#akHireSubmit");
    const copyEmailBtn = root.querySelector("#akCopyEmailBtn");

    const botSvgs = Array.from(root.querySelectorAll(".ak-bot-svg"));
    const eyeTracks = Array.from(root.querySelectorAll(".ak-eye-track"));

    let isOpen = false;
    let activeTab = "chat";
    let moodTimer = null;
    let blinkTimer = null;
    let hasSeededChat = false;

    // Pre-fill saved source if user already picked one on this visit
    const savedSource = safeSessionGet(STORAGE_KEYS.source);
    if (savedSource) {
      hireSource.value = savedSource;
    }

    /* ----------------------------------------------------------------------
       MOOD, BLINKING & EYE TRACKING
       ---------------------------------------------------------------------- */
    function setMood(mood, revertAfterMs) {
      clearTimeout(moodTimer);
      botSvgs.forEach((svg) => {
        svg.classList.remove("mood-happy", "mood-attentive", "mood-sending", "mood-success");
        if (mood && mood !== "idle") {
          svg.classList.add(`mood-${mood}`);
        }
      });
      if (revertAfterMs) {
        moodTimer = setTimeout(() => setMood("idle"), revertAfterMs);
      }
    }

    function triggerHop() {
      if (REDUCED_MOTION) return;
      launcher.classList.remove("is-excited");
      void launcher.offsetWidth;
      launcher.classList.add("is-excited");
    }

    function scheduleBlink() {
      if (REDUCED_MOTION) return;
      const delay = 3000 + Math.random() * 2000;
      blinkTimer = setTimeout(() => {
        botSvgs.forEach((svg) => svg.classList.add("is-blinking"));
        setTimeout(() => {
          botSvgs.forEach((svg) => svg.classList.remove("is-blinking"));
          // Occasional cute double-blink (~16%)
          if (Math.random() < 0.16) {
            setTimeout(() => {
              botSvgs.forEach((svg) => svg.classList.add("is-blinking"));
              setTimeout(() => {
                botSvgs.forEach((svg) => svg.classList.remove("is-blinking"));
              }, 110);
            }, 130);
          }
          scheduleBlink();
        }, 125);
      }, delay);
    }

    // Smooth lerp eye-tracking toward cursor
    let pointerX = window.innerWidth * 0.5;
    let pointerY = window.innerHeight * 0.5;
    let hasPointerMoved = false;

    const trackState = eyeTracks.map(() => ({ x: 0, y: 0 }));

    function handlePointerMove(clientX, clientY) {
      pointerX = clientX;
      pointerY = clientY;
      hasPointerMoved = true;
    }

    if (!REDUCED_MOTION) {
      document.addEventListener(
        "mousemove",
        (e) => handlePointerMove(e.clientX, e.clientY),
        { passive: true }
      );
      document.addEventListener(
        "touchmove",
        (e) => {
          if (e.touches && e.touches[0]) {
            handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
          }
        },
        { passive: true }
      );

      const MAX_X = 3.1;
      const MAX_Y = 2.4;
      const LERP = 0.14;

      function animateEyes() {
        if (hasPointerMoved) {
          eyeTracks.forEach((group, idx) => {
            const svg = group.ownerSVGElement;
            if (!svg) return;
            const rect = svg.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) return;

            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = pointerX - cx;
            const dy = pointerY - cy;
            const dist = Math.hypot(dx, dy) || 1;
            const strength = Math.min(dist / 220, 1);

            const targetX = (dx / dist) * MAX_X * strength;
            const targetY = (dy / dist) * MAX_Y * strength;

            const s = trackState[idx];
            s.x += (targetX - s.x) * LERP;
            s.y += (targetY - s.y) * LERP;

            group.setAttribute("transform", `translate(${s.x.toFixed(2)}, ${s.y.toFixed(2)})`);
          });
        }
        requestAnimationFrame(animateEyes);
      }

      requestAnimationFrame(animateEyes);
      scheduleBlink();
    }

    /* ----------------------------------------------------------------------
       CHAT RENDERING
       ---------------------------------------------------------------------- */
    function scrollMessagesToBottom() {
      requestAnimationFrame(() => {
        messagesEl.scrollTop = messagesEl.scrollHeight;
      });
    }

    function appendMessage(role, html, chips) {
      const wrap = document.createElement("div");
      wrap.className = `ak-bot-msg ak-bot-msg--${role}`;

      const bubbleEl = document.createElement("div");
      bubbleEl.className = "ak-bot-msg-bubble";
      bubbleEl.innerHTML = html;
      wrap.appendChild(bubbleEl);

      if (Array.isArray(chips) && chips.length) {
        const chipsRow = document.createElement("div");
        chipsRow.className = "ak-bot-chips";
        chips.forEach((chip) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `ak-bot-chip${chip.action === "hire" ? " ak-bot-chip--accent" : ""}`;
          btn.textContent = chip.label;
          btn.addEventListener("click", () => {
            if (chip.action === "hire") {
              switchTab("hire");
            } else if (chip.action === "copy-email") {
              copyEmail(btn);
            } else if (chip.source) {
              pickSource(chip.source);
            } else if (chip.query) {
              sendChatQuery(chip.query);
            }
          });
          chipsRow.appendChild(btn);
        });
        wrap.appendChild(chipsRow);
      }

      messagesEl.appendChild(wrap);
      scrollMessagesToBottom();
    }

    function showTypingThenReply(replyObj, delayMs) {
      const typing = document.createElement("div");
      typing.className = "ak-bot-typing";
      typing.setAttribute("aria-label", "AK Bot is typing");
      typing.innerHTML = "<span></span><span></span><span></span>";
      messagesEl.appendChild(typing);
      scrollMessagesToBottom();
      setMood("attentive");

      setTimeout(() => {
        typing.remove();
        appendMessage("bot", replyObj.html, replyObj.chips);
        setMood("happy", 1400);
      }, REDUCED_MOTION ? 0 : delayMs || 420);
    }

    function seedInitialChat() {
      if (hasSeededChat) return;
      hasSeededChat = true;

      const currentSource = safeSessionGet(STORAGE_KEYS.source);
      if (currentSource) {
        appendMessage(
          "bot",
          `${buildSourceReply(currentSource)}<br /><br />Ask me about Ansh's projects, UI/UX, print &amp; packaging, web skills, or hiring!`,
          DEFAULT_CHIPS
        );
      } else {
        appendMessage(
          "bot",
          `Hey! I'm <strong>AK Bot</strong>. Before we dive in — <strong>where did you find this portfolio?</strong>`,
          SOURCE_CHIPS.map((s) => ({ label: s, source: s }))
        );
      }
    }

    function pickSource(source) {
      safeSessionSet(STORAGE_KEYS.source, source);
      safeSessionSet(STORAGE_KEYS.greetingSeen, "1");
      hireSource.value = source;

      hideBubble();
      if (!isOpen) {
        hasSeededChat = true;
        messagesEl.innerHTML = "";
        openPanel("chat");
      }

      appendMessage("user", escapeHtml(source));
      setMood("happy", 1600);
      triggerHop();
      showTypingThenReply(
        {
          html: buildSourceReply(source),
          chips: DEFAULT_CHIPS
        },
        360
      );
    }

    function sendChatQuery(text) {
      const clean = String(text || "").trim();
      if (!clean) return;
      appendMessage("user", escapeHtml(clean));
      chatInput.value = "";
      const answer = buildBotAnswer(clean, cfg);
      showTypingThenReply(answer, 380);
    }

    /* ----------------------------------------------------------------------
       PANEL, BUBBLE & TAB CONTROLS
       ---------------------------------------------------------------------- */
    function showBubble() {
      if (isOpen || safeSessionGet(STORAGE_KEYS.greetingSeen)) return;
      bubble.hidden = false;
      unreadDot.hidden = false;
      requestAnimationFrame(() => bubble.classList.add("is-visible"));
      setMood("happy", 1800);
    }

    function hideBubble() {
      bubble.classList.remove("is-visible");
      unreadDot.hidden = true;
      setTimeout(() => {
        if (!bubble.classList.contains("is-visible")) {
          bubble.hidden = true;
        }
      }, 280);
    }

    function switchTab(mode) {
      activeTab = mode === "hire" ? "hire" : "chat";
      const isHire = activeTab === "hire";

      tabChat.classList.toggle("is-active", !isHire);
      tabChat.setAttribute("aria-selected", String(!isHire));
      tabHire.classList.toggle("is-active", isHire);
      tabHire.setAttribute("aria-selected", String(isHire));

      viewChat.hidden = isHire;
      viewHire.hidden = !isHire;

      if (isHire) {
        setMood("attentive", 1800);
        setTimeout(() => hireName.focus(), 60);
      } else {
        setTimeout(() => chatInput.focus(), 60);
      }
    }

    function openPanel(mode) {
      isOpen = true;
      hideBubble();
      safeSessionSet(STORAGE_KEYS.greetingSeen, "1");
      seedInitialChat();

      panel.hidden = false;
      launcher.classList.add("is-open");
      launcher.setAttribute("aria-expanded", "true");
      launcher.setAttribute("aria-label", "Close Ansh's AI portfolio assistant");

      requestAnimationFrame(() => panel.classList.add("is-open"));
      setMood("happy", 1400);
      triggerHop();
      switchTab(mode || activeTab);
    }

    function closePanel(returnFocus) {
      isOpen = false;
      panel.classList.remove("is-open");
      launcher.classList.remove("is-open");
      launcher.setAttribute("aria-expanded", "false");
      launcher.setAttribute("aria-label", "Open Ansh's AI portfolio assistant");
      setMood("idle");

      setTimeout(() => {
        if (!isOpen) panel.hidden = true;
      }, 260);

      if (returnFocus) {
        launcher.focus();
      }
    }

    /* ----------------------------------------------------------------------
       EMAIL COPY & HIRE / INQUIRY SUBMISSION
       ---------------------------------------------------------------------- */
    async function copyEmail(btnEl) {
      try {
        await navigator.clipboard.writeText(cfg.email);
        const orig = btnEl.textContent;
        btnEl.textContent = "Copied!";
        setTimeout(() => {
          btnEl.textContent = orig;
        }, 1800);
      } catch {
        window.location.href = `mailto:${cfg.email}`;
      }
    }

    function showFormStatus(type, html) {
      hireStatus.className = `ak-bot-form-status is-${type}`;
      hireStatus.innerHTML = html;
      hireStatus.hidden = false;
    }

    function setSubmitting(submitting) {
      hireSubmit.disabled = submitting;
      if (submitting) {
        hireSubmit.innerHTML = `<span class="ak-bot-spinner" aria-hidden="true"></span><span>Sending...</span>`;
        setMood("sending");
      } else {
        hireSubmit.innerHTML = `<span>Send Inquiry</span><span aria-hidden="true">↗</span>`;
      }
    }

    function buildSubjectAndBody(payload) {
      const subject = `[Portfolio Inquiry] ${payload.projectType} — from ${payload.name}`;
      const body = `Name: ${payload.name}\nEmail: ${payload.email}\nProject Type: ${payload.projectType}\nFound via: ${
        payload.source || "Not specified"
      }\nPage: ${payload.pageUrl}\n\nMessage:\n${payload.message}`;
      return { subject, body };
    }

    function buildMailtoFallback(payload) {
      const { subject, body } = buildSubjectAndBody(payload);
      return `mailto:${cfg.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    function buildGmailComposeUrl(payload) {
      const { subject, body } = buildSubjectAndBody(payload);
      return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        cfg.email
      )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    function renderDirectEmailLinks(payload) {
      const gmailHref = buildGmailComposeUrl(payload);
      const mailtoHref = buildMailtoFallback(payload);
      return `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
        <a href="${gmailHref}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:4px;padding:6px 11px;border-radius:999px;background:var(--accent);color:var(--accent-ink);font-weight:700;text-decoration:none;">Send via Gmail ↗</a>
        <a href="${mailtoHref}" style="display:inline-flex;align-items:center;gap:4px;padding:6px 11px;border-radius:999px;border:1px solid var(--border-strong);color:var(--text-primary);font-weight:600;text-decoration:none;">Mail App ↗</a>
      </div>`;
    }

    async function postJson(url, bodyObj) {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(bodyObj)
      });
      let data = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }
      return { res, data };
    }

    async function handleHireSubmit(e) {
      e.preventDefault();
      hireStatus.hidden = true;

      // Honeypot check (silently fake success for bots)
      if (hireHp.value.trim() !== "") {
        showFormStatus("success", "Thanks! Your inquiry has been received.");
        hireForm.reset();
        return;
      }

      const name = hireName.value.trim();
      const email = hireEmail.value.trim();
      const projectType = hireProject.value;
      const source = hireSource.value.trim();
      const message = hireMessage.value.trim();

      if (!name || !email || !message) {
        setMood("idle");
        showFormStatus("error", "Please fill in your name, email, and message.");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFormStatus("error", "Please enter a valid email address.");
        hireEmail.focus();
        return;
      }

      const lastSubmitAt = Number(safeSessionGet(STORAGE_KEYS.cooldownUntil) || 0);
      const remainingMs = CLIENT_COOLDOWN_MS - (Date.now() - lastSubmitAt);
      if (remainingMs > 0) {
        const secs = Math.ceil(remainingMs / 1000);
        showFormStatus(
          "error",
          `Please wait <strong>${secs}s</strong> before sending another inquiry.`
        );
        return;
      }

      const payload = {
        name,
        email,
        projectType,
        source,
        message,
        website: hireHp.value,
        pageUrl: window.location.href
      };

      const isFileProtocol = window.location.protocol === "file:";

      // If opened directly via file:// (double-clicked HTML), browsers block AJAX to form endpoints.
      // Provide an instant pre-filled Gmail compose & Mail App handoff instead of a dead-end error.
      if (isFileProtocol) {
        setMood("happy", 3200);
        triggerHop();
        showFormStatus(
          "success",
          `Your message for <strong>${escapeHtml(cfg.email)}</strong> is ready to send! Click below to launch Gmail with everything pre-filled (or open via Live Server / deploy online for automatic background sending).${renderDirectEmailLinks(
            payload
          )}`
        );
        return;
      }

      setSubmitting(true);

      const handleSuccess = () => {
        safeSessionSet(STORAGE_KEYS.cooldownUntil, String(Date.now()));
        setSubmitting(false);
        setMood("success", 4200);
        triggerHop();

        showFormStatus(
          "success",
          `Inquiry sent! <strong>Ansh (${escapeHtml(cfg.email)})</strong> has been notified and usually replies within 24 hours.`
        );

        appendMessage(
          "bot",
          `Sent! Thanks <strong>${escapeHtml(name)}</strong> — your inquiry about <strong>${escapeHtml(
            projectType
          )}</strong> is on its way to <strong>${escapeHtml(cfg.email)}</strong>.`
        );

        hireForm.reset();
        if (safeSessionGet(STORAGE_KEYS.source)) {
          hireSource.value = safeSessionGet(STORAGE_KEYS.source);
        }
      };

      try {
        // 1. Explicit Formspree override if configured
        if (cfg.formspreeEndpoint) {
          const { res, data } = await postJson(cfg.formspreeEndpoint, payload);
          if (!res.ok) {
            throw new Error(data.error || `Formspree error (${res.status}).`);
          }
          handleSuccess();
          return;
        }

        // 2. Try first-party serverless endpoint (/api/bot-inquiry) if deployed
        let shouldTryFormSubmit = true;
        try {
          const { res, data } = await postJson(cfg.endpoint, payload);
          if (res.ok) {
            handleSuccess();
            return;
          }
          if (res.status === 429 || res.status === 400) {
            shouldTryFormSubmit = false;
            throw new Error(data.error || "Please check your message and try again.");
          }
        } catch (apiErr) {
          if (!shouldTryFormSubmit) throw apiErr;
          // 404/405/500/not-configured/network error -> fall back to FormSubmit direct Gmail link
        }

        // 3. Zero-backend fallback: FormSubmit -> directly delivers to gy190080@gmail.com
        const formSubmitPayload = {
          _subject: `[Portfolio Bot] ${projectType} — from ${name}`,
          _replyto: email,
          _template: "table",
          _captcha: "false",
          _honey: hireHp.value,
          name,
          email,
          projectType,
          source: source || "Not specified",
          message,
          pageUrl: window.location.href
        };

        const { res, data } = await postJson(cfg.formSubmitEndpoint, formSubmitPayload);
        const fsSuccess = data && (data.success === true || data.success === "true");
        const fsMsg = (data && data.message) || "";

        if (res.ok && fsSuccess) {
          handleSuccess();
          return;
        }

        if (/activat/i.test(fsMsg)) {
          setSubmitting(false);
          setMood("happy", 3200);
          showFormStatus(
            "success",
            `Almost done! FormSubmit sent a <strong>one-time activation email</strong> to <strong>${escapeHtml(
              cfg.email
            )}</strong>. Click "Activate Form" in that inbox once and all future messages will deliver automatically.${renderDirectEmailLinks(
              payload
            )}`
          );
          return;
        }

        throw new Error(fsMsg || `Email service returned ${res.status}.`);
      } catch (err) {
        setSubmitting(false);
        setMood("idle");

        const detail =
          err && err.message
            ? escapeHtml(err.message)
            : "Could not send automatically right now.";

        showFormStatus(
          "error",
          `${detail} Send it directly to <strong>${escapeHtml(cfg.email)}</strong>:${renderDirectEmailLinks(
            payload
          )}`
        );
      }
    }

    /* ----------------------------------------------------------------------
       EVENT WIRING
       ---------------------------------------------------------------------- */
    launcher.addEventListener("click", () => {
      if (isOpen) {
        closePanel(true);
      } else {
        openPanel("chat");
      }
    });

    panelClose.addEventListener("click", () => closePanel(true));

    bubbleClose.addEventListener("click", () => {
      safeSessionSet(STORAGE_KEYS.greetingSeen, "1");
      hideBubble();
    });

    bubble.querySelectorAll("[data-source]").forEach((btn) => {
      btn.addEventListener("click", () => pickSource(btn.dataset.source));
    });

    tabChat.addEventListener("click", () => switchTab("chat"));
    tabHire.addEventListener("click", () => switchTab("hire"));

    composer.addEventListener("submit", (e) => {
      e.preventDefault();
      sendChatQuery(chatInput.value);
    });

    // Attentive look while typing in any bot input
    [chatInput, hireName, hireEmail, hireSource, hireMessage].forEach((el) => {
      el.addEventListener("focus", () => setMood("attentive"));
      el.addEventListener("input", () => setMood("attentive", 1400));
      el.addEventListener("blur", () => {
        if (!hireSubmit.disabled) setMood("idle");
      });
    });

    hireForm.addEventListener("submit", handleHireSubmit);
    copyEmailBtn.addEventListener("click", () => copyEmail(copyEmailBtn));

    // Esc closes panel or dismisses proactive bubble
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (isOpen) {
        e.preventDefault();
        closePanel(true);
      } else if (!bubble.hidden) {
        safeSessionSet(STORAGE_KEYS.greetingSeen, "1");
        hideBubble();
      }
    });

    // Proactive greeting after short delay on first visit
    if (!safeSessionGet(STORAGE_KEYS.greetingSeen)) {
      setTimeout(showBubble, REDUCED_MOTION ? 600 : 1800);
    }

    // Clean up timer on page unload
    window.addEventListener("beforeunload", () => {
      clearTimeout(blinkTimer);
      clearTimeout(moodTimer);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBotWidget);
  } else {
    initBotWidget();
  }
})();
