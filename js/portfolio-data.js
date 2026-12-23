/* ==========================================================================
   PORTFOLIO DATA MANIFEST
   --------------------------------------------------------------------------
   EDIT THIS FILE TO PERSONALIZE YOUR PORTFOLIO:
   1. Update SITE_CONFIG (your name, bio, email, Behance/LinkedIn/Instagram).
   2. Edit titles, descriptions, or tools for any project below.
   3. Run `scan-portfolio.ps1` (or `node scan-portfolio.mjs`) after adding a
      new folder or new artwork files — the navigation menu and category
      pages update automatically!
   ========================================================================== */

window.SITE_CONFIG = {
  name: "ANSH KUMAR",
  brandShort: "ANSH KUMAR",
  role: "Graphic Designer • UI/UX Designer • Photoshop Artist",
  heroHeadlineTop: "CRAFTING BOLD",
  heroHeadlineAccent: "VISUAL WORLDS",
  heroTagline:
    "Graphic Designer, UI/UX Designer & Photoshop Artist turning ideas into high-impact brand identities, commercial campaigns, and interactive web experiences.",
  shortBio:
    "I'm Ansh Kumar — a multidisciplinary visual designer specializing in Adobe Photoshop compositing, Adobe Illustrator brand systems, and responsive UI/UX web design. From luxury fragrance campaigns and streetwear posters to full interactive product ecosystems, I build visuals that command attention and communicate with clarity.",
  extendedBio:
    "Every pixel has a job: guide the eye, tell a story, and leave a lasting impression. Across commercial key visuals, print and packaging layouts, editorial magazine covers, and front-end UI/UX builds like the REDMAGIC Gaming Ecosystem, I combine strategic visual hierarchy with bold craft. Whether designing a minimal monogram or an entire interactive storefront, I focus on clean execution, strong contrast, and memorable visual storytelling.",
  location: "India • Available for Freelance & Full-Time",
  email: "gy190080@gmail.com",
  botInquiryEndpoint: "/api/bot-inquiry",
  // Zero-backend direct email delivery (no API key needed; confirm once via email)
  formSubmitEndpoint: "https://formsubmit.co/ajax/gy190080@gmail.com",
  // Optional: set a Formspree URL to use Formspree instead of FormSubmit
  // formspreeEndpoint: "https://formspree.io/f/xxxxxxxx",
  // Optional: drop an MP3 file in assets/ and set its path here to replace the built-in lo-fi synth
  backgroundMusicUrl: "",
  socials: [
    {
      label: "Behance",
      handle: "behance.net/anshsingh150",
      url: "https://www.behance.net/anshsingh150"
    },
    {
      label: "LinkedIn",
      handle: "linkedin.com/in/ansh-singh-4123602ab",
      url: "https://www.linkedin.com/in/ansh-singh-4123602ab/"
    }
    // EDIT: Uncomment below to add Instagram when ready
    // ,{
    //   label: "Instagram",
    //   handle: "@yourhandle",
    //   url: "https://www.instagram.com/yourhandle/"
    // }
  ],
  skills: [
    {
      title: "Commercial Key Visuals & Retouching",
      description:
        "High-contrast product compositing, atmospheric lighting, multi-channel billboard & social ad mockups in Adobe Photoshop."
    },
    {
      title: "Brand Identity & Vector Systems",
      description:
        "Minimalist monograms, geometric logos, brand style sheets, print brochures, menus, and packaging design in Adobe Illustrator."
    },
    {
      title: "UI/UX & Interactive Web Design",
      description:
        "Responsive product landing pages, detailed e-commerce flows, scroll choreography, and front-end builds in HTML, CSS & JS."
    },
    {
      title: "Editorial & Social Media Campaigns",
      description:
        "Magazine covers, streetwear posters, launch carousels, and story creatives crafted for scroll-stopping engagement."
    }
  ],
  tools: [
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
  experience: [
    {
      period: "Core Focus",
      role: "Graphic Designer & Photoshop Artist",
      org: "Brand Campaigns, Key Visuals & Print",
      summary:
        "Designed end-to-end campaign visuals, outdoor/retail mockups, packaging concepts, and editorial layouts for footwear, audio, luxury fragrance, and lifestyle brands."
    },
    {
      period: "Interactive UI/UX",
      role: "UI/UX & Front-End Web Designer",
      org: "REDMAGIC Gaming Ecosystem Web Concept",
      summary:
        "Architected and coded a multi-page gaming hardware showcase (Phones, Astra 2 Tablet, Chargers, Cases & Screen Protectors) with custom scroll animations and interactive spec pages."
    },
    {
      period: "Brand Systems",
      role: "Visual Identity & Print Designer",
      org: "ATRIORA, Lunara Casa, Aura Arch & Hospitality Print",
      summary:
        "Built cohesive geometric brand identities, tri-fold agency & restaurant brochures, illustrated menus, and stationery mockups ready for production."
    }
  ],
  // Featured pieces shown on Home (referencing category slug + item id)
  featuredRefs: [
    { category: "figma", id: "fg-aura-pdp-top" },
    { category: "photoshope", id: "ps-nexora-neon" },
    { category: "illustrator", id: "il-atriora-mockup" },
    { category: "indesign", id: "id-lunara-residences" },
    { category: "figma", id: "fg-nova-deals" },
    { category: "red-magic", id: "rm-live-index" }
  ]
};

/* ==========================================================================
   CATEGORIES (1 ENTRY PER SUB-FOLDER IN YOUR PORTFOLIO DIRECTORY)
   --------------------------------------------------------------------------
   - Folder: "photoshope"  -> Page: photoshope.html
   - Folder: "illustrator" -> Page: illustrator.html
   - Folder: "red magic"   -> Page: red-magic.html
   ========================================================================== */
window.CATEGORIES = [
  {
    slug: "photoshope",
    folder: "photoshope",
    navLabel: "Photoshop",
    title: "Photoshop & Key Visuals",
    pageUrl: "photoshope.html",
    bannerImage: "photoshope/Cool Blue Air Jordan Streetwear Poster.png",
    description:
      "Commercial product campaigns, sneaker streetwear posters, luxury fragrance dreamscapes, editorial covers, and multi-format OOH & digital mockups from the photoshope folder.",
    items: [
      {
        id: "ps-showcase-board",
        title: "Ansh Kumar — Multidisciplinary Design Showcase",
        file: "photoshope/ChatGPT Image Aug 23, 2026, 09_23_25 PM.png",
        tag: "Showcase",
        tools: ["Adobe Photoshop", "Adobe Illustrator", "Figma"],
        description:
          "Master portfolio overview board highlighting graphic design, UI/UX systems, web design, gaming posters, branding, and motion disciplines."
      },
      {
        id: "ps-nexora-neon",
        title: "NEXORA Neon Wireless Headphones Campaign",
        file: "photoshope/NEXORA Neon Wireless Headphones Campaign.png",
        tag: "Campaign",
        tools: ["Adobe Photoshop", "3D Lighting", "Retouching"],
        description:
          "High-energy dark neon product campaign for NEXORA wireless headphones, combining key visual hero art with billboard, app, and lifestyle mockups."
      },
      {
        id: "ps-nexora-studio",
        title: "NEXORA Premium Wireless Headphones",
        file: "photoshope/NEXORA Premium Wireless Headphones.png",
        tag: "Product Ad",
        tools: ["Adobe Photoshop", "Compositing"],
        description:
          "Clean studio lighting product poster emphasizing Deep Bass, Low Latency, and 70-hour battery specs for NEXORA audio."
      },
      {
        id: "ps-nexora-omnichannel",
        title: "NEXORA Social & Device Mockup Suite",
        file: "photoshope/Gemini_Generated_Image_pyy62xpyy62xpyy6-clean.png",
        tag: "Mockup",
        tools: ["Adobe Photoshop", "Social Media Kit"],
        description:
          "Multi-touchpoint campaign rollout across Instagram Story, tablet feed, laptop storefront, and smartphone sponsored placements."
      },
      {
        id: "ps-headphones-comfort",
        title: "Premium Headphones — Ultimate Comfort",
        file: "photoshope/Premium Headphones, Ultimate Comfort.png",
        tag: "Product Ad",
        tools: ["Adobe Photoshop", "Typography"],
        description:
          "Sleek audio advertising layout balancing tactile headphone photography with crisp feature callouts."
      },
      {
        id: "ps-razer-viper",
        title: "Razer Viper V3 Monochrome Poster",
        file: "photoshope/Razer Viper V3 Monochrome Poster.png",
        tag: "Gaming",
        tools: ["Adobe Photoshop", "Key Visual"],
        description:
          "High-contrast monochrome esports hardware poster highlighting 59g ultra-light ergonomics, Focus+ 26K DPI sensor, and HyperSpeed wireless."
      },
      {
        id: "ps-razer-mockups",
        title: "Razer Viper V3 Multi-Screen Campaign",
        file: "photoshope/fesgh-clean.png",
        tag: "Mockup",
        tools: ["Adobe Photoshop", "OOH & Digital"],
        description:
          "Cross-device presentation of the Viper V3 key visual across mobile scroll, tablet view, curved gaming monitor, laptop, and desktop ad units."
      },
      {
        id: "ps-jordan-showcase",
        title: "Air Jordan Blue Branding Showcase",
        file: "photoshope/Air Jordan Blue Branding Showcase.png",
        tag: "Mockup",
        tools: ["Adobe Photoshop", "Packaging & OOH"],
        description:
          "Complete streetwear campaign presentation featuring framed wall poster, shoebox packaging, night billboard, and hang-tag collateral."
      },
      {
        id: "ps-jordan-streetwear",
        title: "Cool Blue Air Jordan Streetwear Poster",
        file: "photoshope/Cool Blue Air Jordan Streetwear Poster.png",
        tag: "Poster",
        tools: ["Adobe Photoshop", "Compositing"],
        description:
          "Dynamic sky-lit sneaker poster with expressive brush typography and urban skyline atmosphere."
      },
      {
        id: "ps-af1-poster",
        title: "Premium Air Force 1 Poster",
        file: "photoshope/Premium Air Force 1 Poster.png",
        tag: "Poster",
        tools: ["Adobe Photoshop", "Product Retouching"],
        description:
          "Crisp studio sneaker key visual built around angled typographic geometry and subtle shadow depth."
      },
      {
        id: "ps-af1-beyond",
        title: "Nike Air Force 1 — Beyond The Ordinary",
        file: "photoshope/Gemini_Generated_Image_4vfjuo4vfjuo4vfj-clean.png",
        tag: "Poster",
        tools: ["Adobe Photoshop", "Matte Compositing"],
        description:
          "Moody industrial atmosphere levitating the denim-washed Air Force 1 over oversized layered display typography."
      },
      {
        id: "ps-af1-ooh",
        title: "Nike Air Force 1 Outdoor & Retail Suite",
        file: "photoshope/Gemini_Generated_Image_lnng7rlnng7rlnng-clean.png",
        tag: "Mockup",
        tools: ["Adobe Photoshop", "OOH Mockups"],
        description:
          "Real-world campaign deployment across highway billboard, bus shelter, retail lightbox, subway station, and indoor frame."
      },
      {
        id: "ps-af1-denim",
        title: "Nike Air Force Limited Edition Blue",
        file: "photoshope/e12eb3d5013dbd82607bdbde4bc9325c.jpg",
        tag: "Poster",
        tools: ["Adobe Photoshop", "Editorial Poster"],
        description:
          "Split-tone blue denim Air Force 1 poster pairing vertical outline typography with collector heritage copy."
      },
      {
        id: "ps-green-sneaker",
        title: "Nike Classic Green Sneaker Campaign",
        file: "photoshope/Premium Green Sneaker Campaign.png",
        tag: "Campaign",
        tools: ["Adobe Photoshop", "Color Grading"],
        description:
          "Forest-green & gum-sole sneaker key visual staged on stone geometry with warm spotlighting."
      },
      {
        id: "ps-green-sneaker-ooh",
        title: "Nike Classic Retail & Billboard Rollout",
        file: "photoshope/hvh nb-clean.png",
        tag: "Mockup",
        tools: ["Adobe Photoshop", "OOH Mockups"],
        description:
          "Clean multi-surface outdoor mockup presentation including rooftop billboard, bus stop poster, and in-store display."
      },
      {
        id: "ps-green-sneaker-ooh-raw",
        title: "Nike Classic Retail Rollout (Original Edit)",
        file: "photoshope/hvh nb.png",
        tag: "Mockup",
        tools: ["Adobe Photoshop"],
        description:
          "Earlier working composite of the Nike Classic outdoor and retail display presentation."
      },
      {
        id: "ps-hiking-boots",
        title: "Outdoor Hiking Boots Adventure Ad",
        file: "photoshope/hiking_boots_ad.png",
        tag: "Campaign",
        tools: ["Adobe Photoshop", "Photo Manipulation"],
        description:
          "Rugged trail footwear advertisement blending rocky terrain texture with bold promotional hierarchy."
      },
      {
        id: "ps-lunara-casa",
        title: "Lunara Casa — Quiet Luxury Interiors",
        file: "photoshope/Lunara Casa_ Quiet Luxury Interiors.png",
        tag: "Editorial",
        tools: ["Adobe Photoshop", "Art Direction"],
        description:
          "Four-panel architectural furniture editorial system pairing warm neutral photography with refined serif typography."
      },
      {
        id: "ps-miss-dior-dream",
        title: "Miss Dior Blooming Bouquet Dreamscape",
        file: "photoshope/Miss Dior Blooming Bouquet Dreamscape-1.png",
        tag: "Campaign",
        tools: ["Adobe Photoshop", "Luxury Retouching"],
        description:
          "Luminous floral water-splash composite showcasing Miss Dior Blooming Bouquet amidst pink peony petals."
      },
      {
        id: "ps-miss-dior-paris",
        title: "Miss Dior Paris Sunset Key Visual",
        file: "photoshope/56c2d273-8ff9-4340-9324-8a517a9cdb6a.png",
        tag: "Campaign",
        tools: ["Adobe Photoshop", "Compositing"],
        description:
          "Golden-hour Parisian fragrance visual with silk ribbon motion, sakura blossoms, and Eiffel Tower backdrop."
      },
      {
        id: "ps-miss-dior-boutique",
        title: "Miss Dior Luxury Boutique Display Mockup",
        file: "photoshope/tf mn-clean.png",
        tag: "Mockup",
        tools: ["Adobe Photoshop", "Retail Environmental"],
        description:
          "In-situ luxury boutique corridor installation displaying the Miss Dior vertical lightbox next to marble showcase vitrines."
      },
      {
        id: "ps-miss-dior-boutique-raw",
        title: "Miss Dior Boutique Display (Original Edit)",
        file: "photoshope/tf mn.png",
        tag: "Mockup",
        tools: ["Adobe Photoshop"],
        description:
          "Pre-cleanup composite of the Miss Dior luxury retail corridor installation."
      },
      {
        id: "ps-wotton-mockup",
        title: "Wotton's Fragrance Mobile Story Mockup",
        file: "photoshope/Gemini_Generated_Image_zg6gnjzg6gnjzg6g-clean.png",
        tag: "Mockup",
        tools: ["Adobe Photoshop", "Social Media Design"],
        description:
          "Botanical marble-tabletop smartphone mockup presenting a luxury perfume swipe-up story creative."
      },
      {
        id: "ps-wotton-creative",
        title: "Wotton's Fragrance Story Creative",
        file: "photoshope/component.webp",
        tag: "Editorial",
        tools: ["Adobe Photoshop", "Typography"],
        description:
          "Soft blush watercolor perfume story layout with editorial serif headline and swipe-up CTA."
      },
      {
        id: "ps-bellavita-clean",
        title: "Bellavita Ocean Man Luxury Grid",
        file: "photoshope/watermarked_img_14965837236846976640-clean.png",
        tag: "Campaign",
        tools: ["Adobe Photoshop", "Product Photography"],
        description:
          "Nine-tile luxury fragrance campaign exploring underwater coral, ice-block suspension, macro bottle detail, and flat-lay styling."
      },
      {
        id: "ps-bellavita-raw",
        title: "Bellavita Ocean Man Grid (Original)",
        file: "photoshope/watermarked_img_14965837236846976640.webp",
        tag: "Campaign",
        tools: ["Adobe Photoshop"],
        description:
          "Original draft of the Bellavita Ocean Man nine-tile campaign layout."
      },
      {
        id: "ps-medicube-clean",
        title: "Medicube+ Skincare Brand & Packaging Suite",
        file: "photoshope/watermarked_img_6495227072973553377-clean.png",
        tag: "Campaign",
        tools: ["Adobe Photoshop", "Brand Packaging"],
        description:
          "Warm taupe & blush skincare brand system covering logo grid, color palette, serum splash, jar trio, and stationery."
      },
      {
        id: "ps-medicube-raw",
        title: "Medicube+ Skincare Suite (Original)",
        file: "photoshope/watermarked_img_6495227072973553377.webp",
        tag: "Campaign",
        tools: ["Adobe Photoshop"],
        description:
          "Original working sheet for the Medicube+ skincare brand and packaging visual."
      },
      {
        id: "ps-stay-in-game",
        title: "Stay In The Game — Smartwatch & Fitness App Ad",
        file: "photoshope/Gemini_Generated_Image_uc7defuc7defuc7d-clean.png",
        tag: "Campaign",
        tools: ["Adobe Photoshop", "UI + Product Composite"],
        description:
          "High-impact athletic wearable campaign pairing water-splash smartwatch retouching with a companion mobile UI screen."
      },
      {
        id: "ps-tour-match",
        title: "Tour Match — Ride Beyond Limits",
        file: "photoshope/Tour Match_ Ride Beyond Limits.png",
        tag: "Poster",
        tools: ["Adobe Photoshop", "Photo Manipulation"],
        description:
          "High-energy moto-adventure poster contrasting vivid KTM orange against deep teal alpine skies and brush lettering."
      },
      {
        id: "ps-travel-more-poster",
        title: "Travel More — Mountain Adventure Poster",
        file: "photoshope/Travel More_ Mountain Adventure Poster.png",
        tag: "Poster",
        tools: ["Adobe Photoshop", "Compositing"],
        description:
          "Alpine trekking promotional poster with scenic depth-compositing and clean adventure typography."
      },
      {
        id: "ps-travel-more-merch",
        title: "Travel More — Adventure Merch & Gear Mockup",
        file: "photoshope/Gemini_Generated_Image_hpizj4hpizj4hpiz-clean.png",
        tag: "Mockup",
        tools: ["Adobe Photoshop", "Merchandise Branding"],
        description:
          "Cohesive outdoor merchandise suite applying the Travel More script mark to backpack, steel flask, enamel mug, stickers, and field book."
      },
      {
        id: "ps-travel-more-social",
        title: "Travel More — In-Hand Instagram Mockup",
        file: "photoshope/Gemini_Generated_Image_rfy94rrfy94rrfy9-clean.png",
        tag: "Mockup",
        tools: ["Adobe Photoshop", "Social Mockup"],
        description:
          "Contextual outdoor lifestyle mockup displaying the Travel More social post at a Rocky Mountains campsite."
      },
      {
        id: "ps-gq-cover",
        title: "GQ Style Editorial Magazine Cover Mockup",
        file: "photoshope/ma2.jpg",
        tag: "Editorial",
        tools: ["Adobe Photoshop", "Editorial Design"],
        description:
          "Issue 22 British GQ Style print cover design staged in an overhead minimalist tabletop mockup."
      },
      {
        id: "ps-focus-cover",
        title: "FOCUS Streetwear Editorial Magazine Mockup",
        file: "photoshope/mg.jpg",
        tag: "Editorial",
        tools: ["Adobe Photoshop", "Editorial Design"],
        description:
          "Contemporary typographic magazine cover mixing outline display headlines with dynamic perspective layering."
      },
      {
        id: "ps-scifi-matte",
        title: "Orbital Monoliths — Sci-Fi Matte Painting",
        file: "photoshope/_.png",
        tag: "Matte Painting",
        tools: ["Adobe Photoshop", "Digital Manipulation"],
        description:
          "Atmospheric post-apocalyptic matte painting blending overgrown classical ruins, flooded streets, and monumental hovering megastructures."
      }
    ]
  },

  {
    slug: "illustrator",
    folder: "illustrator",
    navLabel: "Illustrator",
    title: "Illustrator & Brand Systems",
    pageUrl: "illustrator.html",
    bannerImage: "illustrator/ATRIORA Premium Brand Mockup Collection.png",
    description:
      "Geometric brand identities, monograms, tri-fold agency & restaurant brochures, illustrated menus, and vector editorial artwork from the illustrator folder.",
    items: [
      {
        id: "il-atriora-logo",
        title: "ATRIORA Minimalist Brand Identity",
        file: "illustrator/Atriora Minimalist Brand Identity.png",
        tag: "Brand Identity",
        tools: ["Adobe Illustrator", "Logo Design"],
        description:
          "Architectural folded-ribbon 'A' monogram paired with wide-tracked geometric sans-serif typography and tagline system."
      },
      {
        id: "il-atriora-mockup",
        title: "ATRIORA Premium Brand Mockup Collection",
        file: "illustrator/ATRIORA Premium Brand Mockup Collection.png",
        tag: "Brand Identity",
        tools: ["Adobe Illustrator", "Adobe Photoshop"],
        description:
          "Full brand touchpoint showcase across embossed business cards, marble studio reception signage, canvas tote, cap, and phone case."
      },
      {
        id: "il-aura-arch",
        title: "Aura Arch — Geometric Brand Identity",
        file: "illustrator/watermark-removed-watermarked_img_1973016837103332784.webp",
        tag: "Brand Identity",
        tools: ["Adobe Illustrator", "Grid Construction"],
        description:
          "Precision grid-constructed infinity arch emblem in teal and gold gradients, extended into cards, mobile UI, storefront signage, and packaging."
      },
      {
        id: "il-lunara-monogram",
        title: "Lunara Casa — Luxury Monogram & Identity",
        file: "illustrator/watermark-removed-watermarked_img_717236234644543272.webp",
        tag: "Brand Identity",
        tools: ["Adobe Illustrator", "Foil Mockups"],
        description:
          "Sculptural brushed-gold LC crescent monogram presented across stationery, marble wall signage, tote bags, luxury gift boxes, and mobile app."
      },
      {
        id: "il-graphstates-brochure",
        title: "Graphstates Creative Agency Tri-Fold Brochure",
        file: "illustrator/graphstates-brochure.jpg",
        tag: "Print & Layout",
        tools: ["Adobe Illustrator", "Adobe InDesign"],
        description:
          "High-contrast crimson, charcoal, and white corporate tri-fold brochure layout with QR integration and angled photographic framing."
      },
      {
        id: "il-fox-garden-front",
        title: "Fox Garden Restaurant Tri-Fold Brochure (Front)",
        file: "illustrator/braucher.psd front new.jpg",
        tag: "Print & Layout",
        tools: ["Adobe Illustrator", "Print Design"],
        description:
          "Front spread of a three-panel hospitality brochure blending circular food photography with hand-drawn culinary line illustrations."
      },
      {
        id: "il-fox-garden-back",
        title: "Fox Garden Restaurant Tri-Fold Brochure (Inside)",
        file: "illustrator/braucher.psd back new.jpg",
        tag: "Print & Layout",
        tools: ["Adobe Illustrator", "Print Design"],
        description:
          "Interior menu spread organizing starters, mains, and beverages with warm slate panels and bespoke vector doodles."
      },
      {
        id: "il-india-menu",
        title: "India Menu — Illustrated Restaurant Spread",
        file: "illustrator/menu.jpg",
        tag: "Illustration",
        tools: ["Adobe Illustrator", "Vector Illustration"],
        description:
          "Flat-lay vector culinary menu featuring custom-illustrated Indian curries, samosas, naan, star anise, and saffron brush banners."
      },
      {
        id: "il-different-winter",
        title: "Different Winter — Editorial Cover Design",
        file: "illustrator/mg.png",
        tag: "Editorial",
        tools: ["Adobe Illustrator", "Vector Shapes"],
        description:
          "Minimalist sage-and-amber organic wave editorial publication cover staged in a warm interior tabletop mockup."
      },
      {
        id: "il-eco-sprout",
        title: "Recycled Growth — Minimalist Concept Visual",
        file: "illustrator/recycled-growth-concept.jpg",
        tag: "Concept Art",
        tools: ["Adobe Illustrator", "Adobe Photoshop"],
        description:
          "Clean sustainability concept graphic depicting fresh botanical leaves sprouting from crumpled kraft paper."
      },
      {
        id: "il-pine-ocean-drop",
        title: "Forest & Ocean Drop — Double Exposure Print",
        file: "illustrator/forest-ocean-drop.jpg",
        tag: "Illustration",
        tools: ["Adobe Illustrator", "Vector Art"],
        description:
          "Emerald glass-droplet silhouette enclosing pine forest trees and swimming silhouettes against muted slate blue."
      },
      {
        id: "il-nyc-sunset",
        title: "NYC W 4th St — Golden Hour Street Illustration",
        file: "illustrator/width_550.webp",
        tag: "Illustration",
        tools: ["Digital Illustration", "Color Styling"],
        description:
          "Warm sunset editorial street scene in Greenwich Village featuring bold linework and atmospheric city glow."
      },
      {
        id: "il-john-wick",
        title: "John Wick — Yellow Pop-Art Wallpaper",
        file: "illustrator/aesthetic-john-wick-yellow-desktop-wallpaper.jpg",
        tag: "Vector Poster",
        tools: ["Adobe Illustrator", "Graphic Art"],
        description:
          "High-contrast duotone yellow and black desktop graphic composition."
      },
      {
        id: "il-jamie-foxx",
        title: "Jamie Foxx — 4K Pop-Culture Illustration",
        file: "illustrator/jamie-foxx-sunglasses-meme-desktop-wallpaper-4k.jpg",
        tag: "Vector Poster",
        tools: ["Adobe Illustrator", "Graphic Art"],
        description:
          "Stylized 4K pop-culture portrait wallpaper with clean color blocking and bold character framing."
      }
    ]
  },

  {
    slug: "red-magic",
    folder: "red magic",
    navLabel: "Red Magic UI/UX",
    title: "REDMAGIC Web & UI/UX",
    pageUrl: "red-magic.html",
    bannerImage: "red magic/1/Frame_2117131527_ca09770c-fed4-4a4c-8c3f-d936b58e94d5.webp",
    description:
      "Full interactive multi-page gaming hardware web concept coded with HTML5, CSS3, Bootstrap 5, and custom scroll animations — plus curated product UI & visual renders from the red magic folder.",
    // Live HTML pages inside `red magic/` that users can launch directly!
    livePrototypes: [
      {
        title: "REDMAGIC Flagship Storefront (index.html)",
        url: "red magic/index.html",
        badge: "Live Interactive Site",
        previewImage: "red magic/1/Frame_2117131527_ca09770c-fed4-4a4c-8c3f-d936b58e94d5.webp",
        description:
          "Main gaming phones & ecosystem landing page featuring hover mega-menus, Orbitron/Space Grotesk typography, hero showcases, and animated sections."
      },
      {
        title: "Gaming Phone Detail Experience",
        url: "red magic/phone-detail.html",
        badge: "Product UI Page",
        previewImage: "red magic/2/PHONE ITEMS/2560__2x_c70f72fe-3d77-4d89-b462-479892c71cbb_x993.webp",
        description:
          "Dedicated handset detail view covering ICE cooling architecture, transparent editions, variant selectors, and hardware specs."
      },
      {
        title: "Astra 2 Gaming Tablet Showcase",
        url: "red magic/tab-details.html",
        badge: "Product UI Page",
        previewImage: "red magic/tab/tab.webp",
        description:
          "Tablet product landing experience featuring visible liquid cooling visuals, display specs, and accessory cross-links."
      },
      {
        title: "DAO 100W GaN6 Pro Charger Detail",
        url: "red magic/charger-detail.html",
        badge: "Accessory UI",
        previewImage: "red magic/Accessories/CHARGER/REDMAGIC DAO 100W 3-Port GaN6 Pro Power Charger (EU Standard)_files/100w__pc_03_750x.png",
        description:
          "Power accessory product detail page with gallery switcher, port breakdown, and charging performance cards."
      },
      {
        title: "Armor Protective Case Detail",
        url: "red magic/case-detail.html",
        badge: "Accessory UI",
        previewImage: "red magic/Accessories/phone case/PC_2_5ba0812a-8a99-489e-bbf0-2191ebaa593a_1200x.webp",
        description:
          "Interactive case product page with color/variant preview and protection highlights."
      },
      {
        title: "Tempered Glass Protector Detail",
        url: "red magic/tempered-glass-detail.html",
        badge: "Accessory UI",
        previewImage: "red magic/Accessories/REDMAGIC Astra 2 Screen Protector_files/01-PC_750x.png",
        description:
          "Clean accessory spec layout detailing hardness, anti-glare coating, and edge-to-edge clarity."
      }
    ],
    items: [
      {
        id: "rm-live-index",
        title: "REDMAGIC Gaming Ecosystem — Live Web Concept",
        file: "red magic/hero/PHONE.png",
        liveUrl: "red magic/index.html",
        tag: "Live UI/UX",
        tools: ["HTML5", "CSS3", "JavaScript", "Bootstrap 5"],
        description:
          "Flagship UI/UX web design for REDMAGIC Gaming Phones & Ecosystem. Click 'Launch Live Prototype' inside this view to explore the full interactive coded website."
      },
      {
        id: "rm-tab-hero",
        title: "REDMAGIC Astra 2 Gaming Tablet — Hero Stage",
        file: "red magic/hero/tab.jpg",
        liveUrl: "red magic/tab-details.html",
        tag: "Live UI/UX",
        tools: ["UI/UX Design", "HTML/CSS", "Art Direction"],
        description:
          "Wide-format cybernetic hero composition created for the Astra 2 Gaming Tablet product detail page."
      },
      {
        id: "rm-tab-cutout",
        title: "Astra 2 Tablet — Transparent & Cyber Hand Render",
        file: "red magic/hero/tabb.png",
        liveUrl: "red magic/tab-details.html",
        tag: "Product UI",
        tools: ["UI Asset", "Product Visual"],
        description:
          "Layered tablet hardware visual showcasing the transparent cooling strip and edge-to-edge 144Hz gaming screen."
      },
      {
        id: "rm-rog-pc",
        title: "Gaming Desktop & Compact Rig Showcase",
        file: "red magic/pc.jpg",
        liveUrl: "red magic/index.html",
        tag: "Hardware UI",
        tools: ["Web Visual", "Color Grading"],
        description:
          "Dual-rig cosmic studio showcase used within the gaming ecosystem section."
      },
      {
        id: "rm-cooling-rgb",
        title: "RGB Magnetic Cooler Feature Banner",
        file: "red magic/hero/colrgb.webp",
        liveUrl: "red magic/index.html",
        tag: "Hardware UI",
        tools: ["UI Layout", "Product Showcase"],
        description:
          "Thermal accessory feature card highlighting active RGB cooling architecture."
      },
      {
        id: "rm-cooling-ice",
        title: "ICE Cooling Core Showcase",
        file: "red magic/hero/col.webp",
        liveUrl: "red magic/phone-detail.html",
        tag: "Hardware UI",
        tools: ["UI/UX", "Visual Design"],
        description:
          "High-detail hardware cooling visual integrated into the phone detail scroll sequence."
      },
      {
        id: "rm-snapdragon",
        title: "Snapdragon Flagship Chipset Hero",
        file: "red magic/2/PHONE ITEMS/snapdragon_chip_hero.jpg",
        liveUrl: "red magic/phone-detail.html",
        tag: "Hardware UI",
        tools: ["Web Design", "Scroll Animation"],
        description:
          "Silicon performance hero banner anchoring the processor benchmark section."
      },
      {
        id: "rm-tab-explode",
        title: "Astra 2 Exploded Internal Architecture",
        file: "red magic/tab/explode.webp",
        liveUrl: "red magic/tab-details.html",
        tag: "Product UI",
        tools: ["Technical Visual", "UI/UX"],
        description:
          "Exploded hardware diagram illustrating multi-layer thermal dissipation and battery layout."
      },
      {
        id: "rm-charger-pdp",
        title: "REDMAGIC 80W GaN Fast Charger PDP Banner",
        file: "red magic/Accessories/CHARGER/REDMAGIC-80W-EU2-Fast-Charger2/REDMAGIC-80W-Fast-Charger-PDP-PC-1_1920x (1).webp",
        liveUrl: "red magic/charger-detail.html",
        tag: "Accessory UI",
        tools: ["E-Commerce UI", "PDP Design"],
        description:
          "Desktop product detail banner for the REDMAGIC 80W fast charging ecosystem."
      },
      {
        id: "rm-gamepad-ksp",
        title: "Shadow Blade Gamepad 3 — Key Selling Points",
        file: "red magic/Accessories/REDMAGIC Shadow Blade Gamepad 3 - REDMAGIC (Europe)_files/Gamepad3KSP-pc_1920x (1).webp",
        liveUrl: "red magic/case-detail.html",
        tag: "Accessory UI",
        tools: ["E-Commerce UI", "Web Banner"],
        description:
          "Feature highlight banner for mobile console-grade controller ergonomics."
      },
      {
        id: "rm-phone-9s",
        title: "REDMAGIC 9S Pro Flagship Card Visual",
        file: "red magic/2/617usrBXWwL._AC_UF894,1000_QL80_.jpg",
        liveUrl: "red magic/phone-detail.html",
        tag: "Product UI",
        tools: ["E-Commerce UI", "Bootstrap 5"],
        description:
          "Flagship handset card integrated into the hover dropdown menu and variation selector."
      },
      {
        id: "rm-phone-snowfall",
        title: "REDMAGIC 9 Pro Snowfall Edition",
        file: "red magic/2/67e527afa833c37117221c0c-gaming-phone-nubia-red-magic-9-pro-5g.jpg",
        liveUrl: "red magic/phone-detail.html?id=1",
        tag: "Product UI",
        tools: ["E-Commerce UI", "Product Grid"],
        description:
          "Transparent Silver variant showcase linked directly from the interactive navbar panel."
      },
      {
        id: "rm-wuthering",
        title: "Wuthering Waves 120FPS Experience Cover",
        file: "red magic/2/PHONE ITEMS/PC-Wuthering_Waves_1780x.webp",
        liveUrl: "red magic/phone-detail.html",
        tag: "Gaming UI",
        tools: ["Web UI", "Gaming Visual"],
        description:
          "Full-bleed gaming performance section artwork inside the phone showcase."
      },
      {
        id: "rm-arena-breakout",
        title: "Arena Breakout Frame-Rate Showcase",
        file: "red magic/2/PHONE ITEMS/Arena_Breakout_b6ad423b-746a-41a5-b990-465716cd2f44_1780x.webp",
        liveUrl: "red magic/phone-detail.html",
        tag: "Gaming UI",
        tools: ["Web UI", "Gaming Visual"],
        description:
          "Tactical mobile gaming performance banner featured on the REDMAGIC site."
      },
      {
        id: "rm-motion-video",
        title: "ROG / Gaming Motion Reel Preview",
        file: "red magic/vidssave.com RE_SET _ ROG 720P.mp4",
        mediaType: "video",
        poster: "red magic/pc.jpg",
        liveUrl: "red magic/index.html",
        tag: "Motion UI",
        tools: ["HTML5 Video", "Web Motion"],
        description:
          "Embedded hero/motion video asset included in the Red Magic interactive web project."
      }
    ]
  },

  {
    slug: "figma",
    folder: "figma",
    navLabel: "Figma UI/UX",
    title: "Figma UI/UX Prototypes",
    pageUrl: "figma.html",
    bannerImage: "figma/cloths/Screenshot 2026-12-15 204424.png",
    prototypeEyebrow: "Interactive Figma Links",
    prototypeHeading: "Live Figma Prototypes",
    prototypeSubtitle:
      "Click either prototype below to test the interactive flows directly inside Figma.",
    description:
      "End-to-end website UI/UX design systems and interactive clickable prototypes built in Figma — featuring the AURA® technical clothing storefront and the Nova multi-category e-commerce experience.",
    livePrototypes: [
      {
        title: "AURA® — Technical Clothing & Apparel Website",
        url: "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=37-372&t=yLpLxdPj3oX2ttR0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=37%3A372",
        badge: "Cloth Website • Figma Proto",
        ctaLabel: "Open Cloth Prototype ↗",
        previewImage: "figma/cloths/Screenshot 2026-12-15 204424.png",
        description:
          "Minimalist technical apparel storefront featuring Drop 04 hero architecture, filterable catalog, Forma Shell Jacket PDP, Field Notes journal, mega-menu, predictive search, and slide-over bag states."
      },
      {
        title: "Nova — Multi-Category E-Commerce Website",
        url: "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=191-1098&t=CkYSCmoQZRQga39y-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=191%3A1098",
        badge: "E-Commerce Website • Figma Proto",
        ctaLabel: "Open E-Commerce Prototype ↗",
        previewImage: "figma/ecommerce/Screenshot 2026-12-15 212213.png",
        description:
          "Modern Indian e-commerce platform covering electronics & fashion departments, standout deal cards, product detail configuration, shopping bag summary, delivery/payment checkout, and order confirmation."
      }
    ],
    items: [
      {
        id: "fg-aura-hero",
        title: "AURA® Clothing — Split Editorial Hero",
        file: "figma/cloths/Screenshot 2026-12-15 204424.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=37-372&t=yLpLxdPj3oX2ttR0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=37%3A372",
        tag: "AURA Clothing",
        tools: ["Figma", "Design System", "UI/UX"],
        description:
          "Above-the-fold hero for the AURA® technical apparel storefront pairing brutalist architecture photography with electric lime CTAs and trust badges."
      },
      {
        id: "fg-aura-categories",
        title: "AURA® — Outerwear, Accessories & Footwear Grid",
        file: "figma/cloths/Screenshot 2026-12-15 204440.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=37-372&t=yLpLxdPj3oX2ttR0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=37%3A372",
        tag: "AURA Clothing",
        tools: ["Figma", "Auto Layout", "UI Design"],
        description:
          "Category discovery section ('Everyday, elevated.') with style counters and clean editorial card hierarchy."
      },
      {
        id: "fg-aura-rotation",
        title: "AURA® — Proven In Motion Product Grid",
        file: "figma/cloths/Screenshot 2026-12-15 204453.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=37-372&t=yLpLxdPj3oX2ttR0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=37%3A372",
        tag: "AURA Clothing",
        tools: ["Figma", "Component Variants"],
        description:
          "Tabbed bestsellers shelf featuring color swatches, wishlist toggles, and product badges."
      },
      {
        id: "fg-aura-lookbook",
        title: "AURA® — Iceland Field Notes Banner",
        file: "figma/cloths/Screenshot 2026-12-15 204503.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=37-372&t=yLpLxdPj3oX2ttR0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=37%3A372",
        tag: "AURA Clothing",
        tools: ["Figma", "Editorial Web"],
        description:
          "Full-bleed campaign banner ('Outside the ordinary.') linking product cards into seasonal brand storytelling."
      },
      {
        id: "fg-aura-specs",
        title: "AURA® — 20K Waterproof Material Breakdown",
        file: "figma/cloths/Screenshot 2026-12-15 204514.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=37-372&t=yLpLxdPj3oX2ttR0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=37%3A372",
        tag: "AURA Clothing",
        tools: ["Figma", "Typography"],
        description:
          "Technical textile macro section showcasing 20K waterproof rating, 340g ultralight weight, and 100% recycled face fabric."
      },
      {
        id: "fg-aura-reviews",
        title: "AURA® — Community Reviews & Journal Teaser",
        file: "figma/cloths/Screenshot 2026-12-15 204523.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=37-372&t=yLpLxdPj3oX2ttR0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=37%3A372",
        tag: "AURA Clothing",
        tools: ["Figma", "Social Proof UI"],
        description:
          "Verified-buyer style stories from London, Copenhagen, and New York alongside the Field Notes editorial intro."
      },
      {
        id: "fg-aura-journal",
        title: "AURA® — Field Notes Article & Newsletter Footer",
        file: "figma/cloths/Screenshot 2026-12-15 204530.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=37-372&t=yLpLxdPj3oX2ttR0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=37%3A372",
        tag: "AURA Clothing",
        tools: ["Figma", "Layout Grid"],
        description:
          "Editorial feature card ('The art of moving through.') paired with the dark inner-circle newsletter signup band."
      },
      {
        id: "fg-aura-shop-header",
        title: "AURA® — Shop Catalog & Filter Sidebar",
        file: "figma/cloths/Screenshot 2026-12-15 204810.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=37-372&t=yLpLxdPj3oX2ttR0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=37%3A372",
        tag: "AURA Clothing",
        tools: ["Figma", "E-Commerce UX"],
        description:
          "Collection catalog page ('Made to move.') with quick category pills, active filter chips, and left sidebar facets."
      },
      {
        id: "fg-aura-shop-facets",
        title: "AURA® — Multi-Facet Product Grid & Size Matrix",
        file: "figma/cloths/Screenshot 2026-12-15 204818.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=37-372&t=yLpLxdPj3oX2ttR0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=37%3A372",
        tag: "AURA Clothing",
        tools: ["Figma", "Filter UI"],
        description:
          "Price slider, color dot selectors, XS–XXL size pills, and in-stock toggle paired with an 8-item product grid."
      },
      {
        id: "fg-aura-pdp-top",
        title: "AURA® — Forma Shell Jacket Product Detail",
        file: "figma/cloths/Screenshot 2026-12-15 204920.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=37-372&t=yLpLxdPj3oX2ttR0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=37%3A372",
        tag: "AURA Clothing",
        tools: ["Figma", "Product Detail UI"],
        description:
          "Conversion-focused PDP with gallery thumbnails, color & size selectors, low-stock indicator, and high-contrast Add to Bag CTA."
      },
      {
        id: "fg-aura-pdp-accordion",
        title: "AURA® — PDP Technical Details & Accordions",
        file: "figma/cloths/Screenshot 2026-12-15 204935.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=37-372&t=yLpLxdPj3oX2ttR0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=37%3A372",
        tag: "AURA Clothing",
        tools: ["Figma", "Interactive Components"],
        description:
          "Materials & construction accordion specs paired with field-tested waterproof seam close-ups."
      },
      {
        id: "fg-aura-pdp-cross",
        title: "AURA® — Buyer Stories & Cross-Sell Section",
        file: "figma/cloths/Screenshot 2026-12-15 204943.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=37-372&t=yLpLxdPj3oX2ttR0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=37%3A372",
        tag: "AURA Clothing",
        tools: ["Figma", "PDP Flow"],
        description:
          "PDP lower scroll combining customer outfit reviews with the 'Better together.' outfit completion grid."
      },
      {
        id: "fg-aura-states",
        title: "AURA® — UI States, Mega Menu, Search & Cart Drawer",
        file: "figma/cloths/Screenshot 2026-12-15 205131.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=37-372&t=yLpLxdPj3oX2ttR0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=37%3A372",
        tag: "AURA Clothing",
        tools: ["Figma", "Design Tokens", "UI States"],
        description:
          "Comprehensive interface states board: mega-menu, predictive search, slide-out bag drawer, color/typography tokens, hover quick-add, validation states, and mobile filters."
      },
      {
        id: "fg-nova-hero",
        title: "Nova E-Commerce — Storefront Hero & Department Strip",
        file: "figma/ecommerce/Screenshot 2026-12-15 212213.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=191-1098&t=CkYSCmoQZRQga39y-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=191%3A1098",
        tag: "Nova E-Commerce",
        tools: ["Figma", "Hero Design", "Prototyping"],
        description:
          "Clean multi-department navigation bar, visual category shortcuts (Phones, Laptops, Keyboards, Audio, Fashion), and violet hero stage."
      },
      {
        id: "fg-nova-deals",
        title: "Nova E-Commerce — Standout Deals & Promo Banners",
        file: "figma/ecommerce/Screenshot 2026-12-15 212219.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=191-1098&t=CkYSCmoQZRQga39y-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=191%3A1098",
        tag: "Nova E-Commerce",
        tools: ["Figma", "E-Commerce UI"],
        description:
          "Product cards with percentage-off badges, star ratings, INR pricing, and split promotional banners for desk tech and fashion."
      },
      {
        id: "fg-nova-favourites",
        title: "Nova E-Commerce — Everyday Favourites & Footer",
        file: "figma/ecommerce/Screenshot 2026-12-15 212232.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=191-1098&t=CkYSCmoQZRQga39y-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=191%3A1098",
        tag: "Nova E-Commerce",
        tools: ["Figma", "Component Library"],
        description:
          "Lower homepage shelf ('Little things. Big favourites.') paired with a soft-lavender discovery callout and structured footer."
      },
      {
        id: "fg-nova-electronics",
        title: "Nova E-Commerce — Electronics Department & Filters",
        file: "figma/ecommerce/Screenshot 2026-12-15 212240.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=191-1098&t=CkYSCmoQZRQga39y-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=191%3A1098",
        tag: "Nova E-Commerce",
        tools: ["Figma", "Category UX"],
        description:
          "Department listing view ('Good tech. Better everyday.') with left sidebar navigation and 3-column curated product cards."
      },
      {
        id: "fg-nova-pdp",
        title: "Nova E-Commerce — Nova Phone 15 Product Detail",
        file: "figma/ecommerce/Screenshot 2026-12-15 212251.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=191-1098&t=CkYSCmoQZRQga39y-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=191%3A1098",
        tag: "Nova E-Commerce",
        tools: ["Figma", "Product Detail UI"],
        description:
          "Smartphone PDP highlighting storage variant pill, AMOLED & battery specs, stock badge, and Add to bag / Buy now actions."
      },
      {
        id: "fg-nova-recommendations",
        title: "Nova E-Commerce — Related Products Shelf",
        file: "figma/ecommerce/Screenshot 2026-12-15 212256.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=191-1098&t=CkYSCmoQZRQga39y-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=191%3A1098",
        tag: "Nova E-Commerce",
        tools: ["Figma", "E-Commerce UX"],
        description:
          "Cross-sell recommendations ('A few more good finds') below the product detail view."
      },
      {
        id: "fg-nova-bag",
        title: "Nova E-Commerce — Shopping Bag & Order Summary",
        file: "figma/ecommerce/Screenshot 2026-12-15 212316.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=191-1098&t=CkYSCmoQZRQga39y-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=191%3A1098",
        tag: "Nova E-Commerce",
        tools: ["Figma", "Cart Flow"],
        description:
          "Clean shopping bag page with quantity stepper, free delivery indicator, and right-aligned Order summary card."
      },
      {
        id: "fg-nova-checkout",
        title: "Nova E-Commerce — Delivery & Checkout Flow",
        file: "figma/ecommerce/Screenshot 2026-12-15 212340.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=191-1098&t=CkYSCmoQZRQga39y-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=191%3A1098",
        tag: "Nova E-Commerce",
        tools: ["Figma", "Checkout UX"],
        description:
          "Two-column checkout interface organizing step 01 Delivery details and step 02 Payment method alongside the sticky order card."
      },
      {
        id: "fg-nova-confirmed",
        title: "Nova E-Commerce — Order Confirmation Screen",
        file: "figma/ecommerce/Screenshot 2026-12-15 212405.png",
        liveUrl:
          "https://www.figma.com/proto/Dy9J9d878v71Jn0dAjlQL6/Untitled?node-id=191-1098&t=CkYSCmoQZRQga39y-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=191%3A1098",
        tag: "Nova E-Commerce",
        tools: ["Figma", "Micro-Copy & Flow"],
        description:
          "Post-purchase confirmation screen ('Good finds, on their way.') with order ID, delivery timeline, and shipping address."
      }
    ]
  },

  {
    slug: "indesign",
    folder: "indesign",
    navLabel: "InDesign",
    title: "InDesign & Editorial Print",
    pageUrl: "indesign.html",
    bannerImage: "indesign/2/watermark-removed-967f5bd2-0902-4f29-9711-87387d66a5cd.webp",
    description:
      "Fashion magazine covers, multi-spread publication blueprints, luxury real-estate brochures, and editorial print layouts crafted in Adobe InDesign from the indesign folder.",
    items: [
      {
        id: "id-vogue-india-modern",
        title: "VOGUE India — Modern Elegance Editorial Spread",
        file: "indesign/2/watermark-removed-967f5bd2-0902-4f29-9711-87387d66a5cd.webp",
        tag: "Editorial Spread",
        tools: ["Adobe InDesign", "Typography", "Print Mockup"],
        description:
          "High-contrast luxury magazine mockup pairing a dark monochrome cover with a minimalist black-and-white feature spread."
      },
      {
        id: "id-elegant-cover",
        title: "ELEGANT Magazine — Fall/Winter Fashion Cover",
        file: "indesign/3/watermark-removed-44793c48-a5f1-4bbd-b776-ebc9dced7ad0.webp",
        tag: "Magazine Cover",
        tools: ["Adobe InDesign", "Adobe Illustrator", "Editorial Layout"],
        description:
          "High-fashion tailoring cover design featuring serif masthead layering, issue metadata, and asymmetrical grid typography."
      },
      {
        id: "id-dazed-cover",
        title: "DAZED Issue 186 — The Rebel Luxury Cover",
        file: "indesign/3/watermark-removed-6a59359f-8567-416c-888f-aeff0ee56a2e.webp",
        tag: "Magazine Cover",
        tools: ["Adobe InDesign", "Adobe Photoshop", "Typography"],
        description:
          "Chrome metallic masthead layered behind dynamic wide-angle editorial portraiture and crisp feature headlines."
      },
      {
        id: "id-vogue-styles-cover",
        title: "VOGUE STYLES Winter 2026 — The Rebel Icon",
        file: "indesign/3/watermark-removed-Gemini_Generated_Image_2eb8d6b23dbdeacf.png",
        tag: "Magazine Cover",
        tools: ["Adobe InDesign", "Editorial Design"],
        description:
          "Gold-foil & bold serif VOGUE STYLES cover layout balancing street-luxury photography with structured typographic hierarchy."
      },
      {
        id: "id-another-man-cover",
        title: "ANOTHER MAN Vol. 34 — The Art of Absence",
        file: "indesign/3/watermark-removed-87cf8891-161b-41b2-a7ef-3e1326f008dc.webp",
        tag: "Magazine Cover",
        tools: ["Adobe InDesign", "Monochrome Editorial"],
        description:
          "Avant-garde Autumn/Winter magazine cover pairing brushed silver display lettering with conceptual monochrome tailoring."
      },
      {
        id: "id-highsnobiety-cover",
        title: "HIGHSNOBIETY Issue 22 — Stepping Forward",
        file: "indesign/3/watermark-removed-e2fb1988-8efa-47b8-90b4-1e9605999ec1.webp",
        tag: "Magazine Cover",
        tools: ["Adobe InDesign", "Editorial Layout", "Streetwear"],
        description:
          "Luxury streetwear magazine cover built around low-angle footwear perspective and clean sans-serif column alignment."
      },
      {
        id: "id-vogue-styles-spreads",
        title: "VOGUE STYLES — Full 20-Spread Editorial Lookbook",
        file: "indesign/1/watermark-removed-8650d311-de9e-48b7-8042-8c72b708d235.webp",
        tag: "Multi-Spread Issue",
        tools: ["Adobe InDesign", "Publication Grid"],
        description:
          "Complete magazine grid system from cover and table of contents to feature spreads, lookbook grids, and editorial credits."
      },
      {
        id: "id-dazed-spreads",
        title: "DAZED Issue 186 — Complete Multi-Spread Issue",
        file: "indesign/1/watermark-removed-Gemini_Generated_Image_9d2c4bb0a83570e1.png",
        tag: "Multi-Spread Issue",
        tools: ["Adobe InDesign", "Publication Grid"],
        description:
          "End-to-end editorial publication blueprint showcasing editor's letter, contents, fashion features, accessories pages, and credits."
      },
      {
        id: "id-elegant-spreads",
        title: "ELEGANT Magazine — Complete Multi-Spread Issue",
        file: "indesign/1/watermark-removed-Gemini_Generated_Image_c35cfdc46394f4f7.png",
        tag: "Multi-Spread Issue",
        tools: ["Adobe InDesign", "Publication Grid"],
        description:
          "Full-issue editorial architecture demonstrating cohesive grid rhythm across interviews, movement studies, and tailoring reports."
      },
      {
        id: "id-vogue-india-new",
        title: "VOGUE India — The New Elegance Magazine Spread",
        file: "indesign/2/watermark-removed-e58e32f7-0f66-4396-a51e-f5d26628f401.webp",
        tag: "Editorial Spread",
        tools: ["Adobe InDesign", "Print Mockup"],
        description:
          "December issue print mockup presenting bold editorial cover typography alongside a clean monochrome couture spread."
      },
      {
        id: "id-lunara-residences",
        title: "Lunara Residences — Luxury Architecture Spread",
        file: "indesign/2/watermark-removed-bce1e378-658a-424d-8f66-f17a6d107979.webp",
        tag: "Editorial Spread",
        tools: ["Adobe InDesign", "Brand Collateral"],
        description:
          "Real-estate luxury brochure spread featuring geometric gold crest branding, twilight villa photography, and icon callouts."
      },
      {
        id: "id-miss-dior-spread",
        title: "Miss Dior Blooming Beauty — Magazine Spread",
        file: "indesign/2/watermark-removed-dda34170-5929-498b-8dbe-1cbe0501ba27.webp",
        tag: "Editorial Spread",
        tools: ["Adobe InDesign", "Luxury Print"],
        description:
          "Blush-toned editorial fragrance spread combining refined serif headlines with clean botanical product photography."
      },
      {
        id: "id-travel-horizons",
        title: "Travel Horizons — Dream Destinations Spread",
        file: "indesign/2/watermark-removed-3db81328-90cf-4ca5-a788-8527566be23a.webp",
        tag: "Editorial Spread",
        tools: ["Adobe InDesign", "Print Mockup"],
        description:
          "Open-book travel magazine spread pairing sweeping coastal curves in cobalt and amber with crisp multi-column destination copy."
      }
    ]
  }
];
