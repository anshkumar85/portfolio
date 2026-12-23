/* ==========================================================================
   POST /api/bot-inquiry
   --------------------------------------------------------------------------
   Serverless handler (Vercel / Node 18+) for the AK Bot Hire / Inquiry form.
   Delivers inquiry notifications to `INQUIRY_TO_EMAIL` (default:
   gy190080@gmail.com) using Resend API (recommended) or Formspree proxy.

   Features:
   - Honeypot spam protection (`website` field)
   - Per-IP sliding-window rate limiting (in-memory; resets on cold start)
   - Field validation, length caps, and HTML escaping
   - Zero external npm dependencies (uses native `fetch`)
   ========================================================================== */

const DEFAULT_TO_EMAIL = "gy190080@gmail.com";
const DEFAULT_FROM_EMAIL = "Portfolio Bot <onboarding@resend.dev>";

const RATE_LIMIT_MAX = Number(process.env.RATE_LIMIT_MAX || 5);
const RATE_LIMIT_WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS || 10 * 60 * 1000);

// Note: Serverless instances keep memory only while warm. For multi-region
// production scale, swap this Map for Upstash Redis / Vercel KV.
const rateBuckets = new Map();

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(req) {
  const fwd = req.headers && req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.trim()) {
    return fwd.split(",")[0].trim();
  }
  return (req.socket && req.socket.remoteAddress) || "unknown";
}

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateBuckets.get(ip);

  if (!entry || now - entry.windowStart >= RATE_LIMIT_WINDOW_MS) {
    rateBuckets.set(ip, { windowStart: now, count: 1 });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    const retryAfterSec = Math.max(
      1,
      Math.ceil((RATE_LIMIT_WINDOW_MS - (now - entry.windowStart)) / 1000)
    );
    return { allowed: false, retryAfterSec };
  }

  entry.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function setCorsHeaders(req, res) {
  const allowedOrigin = process.env.ALLOWED_ORIGIN;
  const origin = req.headers && req.headers.origin;
  if (allowedOrigin) {
    res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
  } else if (origin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept");
  res.setHeader("Vary", "Origin");
}

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === "object") return req.body;
  try {
    return JSON.parse(req.body);
  } catch {
    return null;
  }
}

module.exports = async function handler(req, res) {
  setCorsHeaders(req, res);

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ error: "Method not allowed." });
  }

  // Rate limit check
  const clientIp = getClientIp(req);
  const rl = checkRateLimit(clientIp);
  if (!rl.allowed) {
    res.setHeader("Retry-After", String(rl.retryAfterSec));
    return res.status(429).json({
      error: `Too many requests. Please wait ${rl.retryAfterSec}s before trying again.`
    });
  }

  const body = parseBody(req);
  if (!body) {
    return res.status(400).json({ error: "Invalid JSON payload." });
  }

  // Honeypot spam trap — silently pretend success to bots
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return res.status(200).json({ ok: true });
  }

  const name = String(body.name || "").trim().slice(0, 100);
  const email = String(body.email || "").trim().slice(0, 160);
  const projectType = String(body.projectType || "Portfolio Inquiry").trim().slice(0, 120);
  const source = String(body.source || "Not specified").trim().slice(0, 100);
  const message = String(body.message || "").trim().slice(0, 2000);
  const pageUrl = String(body.pageUrl || "").trim().slice(0, 300);

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required." });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Please provide a valid email address." });
  }

  const toEmail = process.env.INQUIRY_TO_EMAIL || DEFAULT_TO_EMAIL;
  const fromEmail = process.env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL;
  const resendApiKey = process.env.RESEND_API_KEY;
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;

  const subject = `[Portfolio Bot] ${projectType} — from ${name}`;
  const submittedAt = new Date().toISOString();

  const textBody = [
    `New inquiry from AK Bot on your portfolio website`,
    ``,
    `Name: ${name}`,
    `Email: ${email}`,
    `Project Type / Role: ${projectType}`,
    `Found via: ${source}`,
    `Page: ${pageUrl || "N/A"}`,
    `Submitted: ${submittedAt}`,
    ``,
    `Message:`,
    message
  ].join("\n");

  const htmlBody = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:560px;background:#0e0e13;color:#f5f4f0;padding:24px;border-radius:14px;border:1px solid #2b2b36;">
      <p style="font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#d4ff3f;margin:0 0 8px;">New Portfolio Bot Inquiry</p>
      <h2 style="margin:0 0 18px;font-size:20px;color:#ffffff;">${escapeHtml(projectType)}</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:16px;">
        <tr><td style="padding:6px 0;color:#9f9da8;width:130px;">Name</td><td style="padding:6px 0;color:#f5f4f0;font-weight:600;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding:6px 0;color:#9f9da8;">Reply-To Email</td><td style="padding:6px 0;"><a href="mailto:${escapeHtml(email)}" style="color:#d4ff3f;">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding:6px 0;color:#9f9da8;">Found via</td><td style="padding:6px 0;color:#f5f4f0;">${escapeHtml(source)}</td></tr>
        <tr><td style="padding:6px 0;color:#9f9da8;">Page</td><td style="padding:6px 0;color:#a8a69f;word-break:break-all;">${escapeHtml(pageUrl || "N/A")}</td></tr>
        <tr><td style="padding:6px 0;color:#9f9da8;">Submitted</td><td style="padding:6px 0;color:#a8a69f;">${escapeHtml(submittedAt)}</td></tr>
      </table>
      <div style="padding:14px;background:#16161f;border-radius:10px;border:1px solid #2b2b36;">
        <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#a8a69f;">Message</p>
        <p style="margin:0;white-space:pre-wrap;line-height:1.55;color:#f5f4f0;">${escapeHtml(message)}</p>
      </div>
    </div>
  `;

  try {
    // Option A: Resend API (recommended)
    if (resendApiKey) {
      const resp = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject,
          text: textBody,
          html: htmlBody
        })
      });

      if (!resp.ok) {
        const errText = await resp.text().catch(() => "");
        console.error("Resend error:", resp.status, errText);
        return res.status(502).json({
          error: "Email delivery service returned an error. Please email directly."
        });
      }

      return res.status(200).json({ ok: true, provider: "resend" });
    }

    // Option B: Formspree Proxy
    if (formspreeEndpoint) {
      const resp = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          _subject: subject,
          _replyto: email,
          name,
          email,
          projectType,
          source,
          message,
          pageUrl
        })
      });

      if (!resp.ok) {
        const errText = await resp.text().catch(() => "");
        console.error("Formspree error:", resp.status, errText);
        return res.status(502).json({
          error: "Formspree delivery returned an error. Please email directly."
        });
      }

      return res.status(200).json({ ok: true, provider: "formspree" });
    }

    return res.status(500).json({
      error: "Email service is not configured yet. Please use the direct email link below."
    });
  } catch (err) {
    console.error("bot-inquiry handler failed:", err);
    return res.status(500).json({
      error: "Unexpected error while sending your inquiry. Please email directly."
    });
  }
};
