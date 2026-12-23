# ANSH KUMAR — Design Portfolio

A dark, high-contrast, multi-page portfolio website built with plain HTML, CSS, and JavaScript using your real project folders (`photoshope/`, `illustrator/`, and `red magic/`).

---

## Folder Structure

```text
portfoliyo all work/
├── index.html              # Home page (Hero, Featured Work, Category Cards, About teaser, Contact)
├── photoshope.html         # Photoshop & Key Visuals masonry gallery + Lightbox
├── illustrator.html        # Illustrator & Brand Systems masonry gallery + Lightbox
├── red-magic.html          # REDMAGIC Web & UI/UX gallery + Live Prototype launchers
├── figma.html              # Figma UI/UX Prototypes (AURA Clothing & Nova E-Commerce)
├── indesign.html           # InDesign & Editorial Print gallery (13 magazine covers & spreads)
├── category.html           # Universal fallback page for any future folder (?cat=slug)
├── about.html              # Portrait placeholder, Bio, Skills, Tools & Experience
├── contact.html            # Email, Behance/LinkedIn links & Project Brief form
├── scan-portfolio.ps1      # PowerShell helper to auto-register new category folders
├── css/
│   └── styles.css          # Dark obsidian theme (#08080a) + Electric Lime accent (#d4ff3f)
├── js/
│   ├── portfolio-data.js   # Your bio, links, categories & project descriptions (EDIT HERE)
│   └── app.js              # Auto-generated navbar, animations, parallax, filters & lightbox
├── illustrator/            # Original Illustrator artwork folder (preserved)
├── photoshope/             # Original Photoshop artwork folder (preserved)
├── red magic/              # Original REDMAGIC HTML/CSS/JS UI-UX project (preserved)
├── figma/                  # Original Figma UI/UX screenshots (cloths & ecommerce)
└── indesign/               # Original InDesign magazine covers & spreads (13 files)
```

---

## How to Edit Your Text, Bio, Links & Project Descriptions

1. Open **`js/portfolio-data.js`** in any text editor (VS Code or Notepad).
2. Under `window.SITE_CONFIG`, edit:
   - `name`, `role`, `heroHeadlineTop`, `heroHeadlineAccent`, `heroTagline`
   - `shortBio` and `extendedBio`
   - `email` and `socials` (Behance, LinkedIn, or uncomment Instagram)
   - `skills`, `tools`, `experience`, and `featuredRefs` (which 6 pieces appear on Home)
3. Under `window.CATEGORIES`, edit any project's `title`, `tag`, `tools`, or `description`.
4. To add your own headshot on `about.html` and `index.html`, place your photo (e.g. `portrait.jpg`) in the root folder and replace the `<div class="portrait-placeholder">...</div>` block with `<img src="portrait.jpg" alt="Ansh Kumar" style="border-radius:var(--radius-lg);aspect-ratio:4/5;object-fit:cover;">`.
5. To change the accent color (`#d4ff3f`), edit `--accent` at the top of `css/styles.css`.

---

## How to Add New Work or a New Category Folder

### Adding a brand-new category folder (e.g. `Logos/`):
1. Create a new folder (for example `Logos/`) and put your `.png` / `.jpg` / `.webp` files inside.
2. Run the included scanner script in PowerShell from this folder:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\scan-portfolio.ps1
   ```
3. The script creates `logos.html` and adds the new folder to `js/portfolio-data.js`. Because the sticky navigation bar and Home category cards are auto-generated from `window.CATEGORIES`, your new folder appears in the menu automatically!

### Adding new images to an existing folder:
1. Drop your exported `.png` / `.jpg` / `.webp` file into `photoshope/` or `illustrator/`.
2. Add an entry in `js/portfolio-data.js` inside that category's `items` array with its `title`, `file`, `tag`, `tools`, and `description`.

> **Note:** Always export `.psd` or `.ai` source files as `.png`, `.jpg`, or `.webp` before adding them so browsers can display them directly.

---

## How to Put Your Site Online (Free)

### Option 1: Netlify Drop (Fastest — 30 seconds)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the entire `portfoliyo all work` folder onto the page.
3. Netlify publishes your site immediately with a free HTTPS URL (you can also connect a custom domain later).
   - *Optional:* To receive contact form submissions directly in Netlify without opening an email app, add `data-netlify="true"` to `<form class="contact-form">` in `contact.html`.

### Option 2: GitHub Pages
1. Create a new repository on GitHub (e.g. `ansh-portfolio`).
2. Upload all files and folders from `portfoliyo all work` (keeping `index.html` at the repository root).
3. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `/root`)**.
4. Wait ~1 minute and your portfolio will be live at `https://<your-username>.github.io/ansh-portfolio/`.

---

## Floating AI Portfolio Bot (`AK Bot`)

See **[BOT_SETUP.md](BOT_SETUP.md)** and **[.env.example](.env.example)** to configure email delivery (`gy190080@gmail.com`) via **Resend**, **Formspree**, or **Nodemailer** for `/api/bot-inquiry`.
