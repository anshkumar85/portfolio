# AK Bot — Floating AI Portfolio Assistant Setup

Your portfolio includes **AK Bot**, a zero-dependency floating assistant pinned to the bottom-right corner of every page (`bottom: 24px; right: 24px; z-index: 9999`).

## Files Added / Updated
- **`js/bot-widget.js`** — SVG bot avatar, cursor eye-tracking (smooth lerp), randomized blinking, mood reactions, proactive "Where did you find this portfolio?" bubble, instant Q&A engine, and built-in **Hire / Inquiry** form.
- **`css/styles.css`** — Minimalist obsidian-dark + electric-lime (`#d4ff3f`) styles, mobile responsiveness, and `prefers-reduced-motion` support.
- **`api/bot-inquiry.js`** — Serverless `POST /api/bot-inquiry` endpoint with honeypot spam trap, IP rate limiting, HTML escaping, and Resend / Formspree delivery to `gy190080@gmail.com`.
- **`.env.example`** — Environment variable template for configuring email delivery.

## Enable Email Notifications (`gy190080@gmail.com`)

### Default (Already Linked — Zero Backend Needed!)
Both **AK Bot** and [contact.html](contact.html) are now pre-wired to **`https://formsubmit.co/ajax/gy190080@gmail.com`** in [js/portfolio-data.js](js/portfolio-data.js).
1. Open the site over `http://` or `https://` (e.g., VS Code **Live Server**, GitHub Pages, Netlify, or Vercel — note that browsers block AJAX form requests on `file://`).
2. Submit one test message through **Hire / Inquiry**.
3. Check **`gy190080@gmail.com`** for a **one-time activation email** from FormSubmit and click **Activate Form**.
4. After that, every future message arrives automatically in `gy190080@gmail.com`!

*(Tip: When previewing locally via double-clicked `file://` HTML files, both forms automatically show one-click **Send via Gmail ↗** and **Mail App ↗** buttons pre-filled with the visitor's message.)*

### Option 1: Vercel + Resend (Recommended for Custom Domain)
1. Push this portfolio folder to GitHub and import it into [Vercel](https://vercel.com).
   - Vercel automatically serves `/api/bot-inquiry.js` at `https://<your-site>/api/bot-inquiry`.
2. Sign up at [Resend](https://resend.com) using **`gy190080@gmail.com`** (or verify that email) and create an API key.
3. In **Vercel → Project Settings → Environment Variables**, add:
   - `INQUIRY_TO_EMAIL` = `gy190080@gmail.com`
   - `RESEND_API_KEY` = `re_...` (your real key)
   - `RESEND_FROM_EMAIL` = `Portfolio Bot <onboarding@resend.dev>`
   - *(Optional)* `ALLOWED_ORIGIN` = `https://your-domain.com`
4. Redeploy. Test the **Hire / Inquiry** tab inside AK Bot — emails will arrive in `gy190080@gmail.com` with `Reply-To` set to the sender's email.

### Option 2: Zero-Backend Formspree (Works on GitHub Pages / Static Hosting)
If you host on GitHub Pages (which cannot run `/api/bot-inquiry.js`):
1. Create a free form at [Formspree](https://formspree.io) linked to **`gy190080@gmail.com`**.
2. Copy your form URL (`https://formspree.io/f/xxxxxxxx`).
3. In **`js/portfolio-data.js`**, add this inside `window.SITE_CONFIG`:
   ```js
   formspreeEndpoint: "https://formspree.io/f/xxxxxxxx",
   ```
   The widget automatically posts directly to Formspree with honeypot protection.

### Option 3: Custom Express / Nodemailer Backend
If you prefer Gmail SMTP via Nodemailer, create a route at `POST /api/bot-inquiry` with `nodemailer`:
- Check `req.body.website` (honeypot) and return `200 { ok: true }` silently if filled.
- Validate `name`, `email`, `message` and apply `express-rate-limit` (e.g., 5 requests / 10 min).
- Send mail to `process.env.INQUIRY_TO_EMAIL || "gy190080@gmail.com"` with `replyTo: email`.

### Local Preview Behavior
When opening HTML files directly via `file://` (without a server), AK Bot still handles eye tracking, blinking, greetings, and Q&A normally. Submitting the **Hire / Inquiry** form gracefully shows a **pre-filled `mailto:gy190080@gmail.com` fallback link** and a **Copy email** button.
