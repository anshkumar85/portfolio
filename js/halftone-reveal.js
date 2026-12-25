/* ==========================================================================
   HALFTONE REVEAL PORTRAIT EFFECT
   --------------------------------------------------------------------------
   - Inspired by editorial monochrome halftone dot-matrix reveal spotlights
   - Live HTML5 Canvas luminance halftone engine on http(s)://
   - Automatic zero-CORS CSS dot-matrix + mask spotlight fallback on file://
   - Smooth cursor / touch tracking that rests gracefully on the portrait face
   - Respects prefers-reduced-motion
   ========================================================================== */

(function () {
  "use strict";

  const REDUCED_MOTION =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initHalftoneFrame(frame) {
    if (frame.dataset.halftoneReady === "1") return;
    const img = frame.querySelector("img");
    if (!img) return;
    frame.dataset.halftoneReady = "1";

    frame.classList.add("ht-frame");

    // Default focal point rests cleanly over Ansh's face in the portrait
    const restX = 0.27;
    const restY = 0.31;

    let targetX = restX;
    let targetY = restY;
    let currX = restX;
    let currY = restY;
    let targetR = 0.24;
    let currR = 0.24;
    let isHovered = false;
    let rafId = null;

    // Color photo layer (masked by radial spotlight)
    const colorImg = img.cloneNode(true);
    colorImg.className = "ht-color-img";
    colorImg.setAttribute("aria-hidden", "true");

    // Base monochrome halftone layer (fallback CSS engine; hidden if canvas succeeds)
    const monoLayer = document.createElement("div");
    monoLayer.className = "ht-mono-layer";
    monoLayer.setAttribute("aria-hidden", "true");

    const monoImg = img.cloneNode(true);
    monoImg.className = "ht-mono-img";
    monoLayer.appendChild(monoImg);

    const dotOverlay = document.createElement("div");
    dotOverlay.className = "ht-dot-screen";
    monoLayer.appendChild(dotOverlay);

    // Live Canvas halftone layer (sharp dot-matrix driven by real luminance)
    const canvas = document.createElement("canvas");
    canvas.className = "ht-canvas";
    canvas.setAttribute("aria-hidden", "true");

    // Subtle hint pill
    const hint = document.createElement("span");
    hint.className = "ht-hint";
    hint.setAttribute("aria-hidden", "true");
    hint.textContent = "Move cursor to reveal";

    // Hide original base img visually while preserving alt semantics & layout
    img.classList.add("ht-base-semantic");

    frame.appendChild(monoLayer);
    frame.appendChild(canvas);
    frame.appendChild(colorImg);
    frame.appendChild(hint);

    // Try building true luminance halftone dot-matrix canvas
    let useCanvas = false;
    let cachedDots = null;
    let canvasW = 0;
    let canvasH = 0;

    function buildHalftoneDots() {
      const rect = frame.getBoundingClientRect();
      const w = Math.max(200, Math.round(rect.width));
      const h = Math.max(250, Math.round(rect.height));
      if (!img.complete || img.naturalWidth === 0) return false;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvasW = w;
      canvasH = h;

      // Sample image with object-fit: cover + object-position: center 20%
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const offCtx = off.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return false;

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const boxRatio = w / h;
      let drawW = w;
      let drawH = h;
      let offsetX = 0;
      let offsetY = 0;

      if (imgRatio > boxRatio) {
        drawW = h * imgRatio;
        offsetX = (w - drawW) * 0.5;
      } else {
        drawH = w / imgRatio;
        offsetY = (h - drawH) * 0.2;
      }

      let pixels;
      try {
        offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
        pixels = offCtx.getImageData(0, 0, w, h).data;
      } catch {
        // file:// tainted canvas -> gracefully keep crisp CSS halftone fallback
        return false;
      }

      const spacing = w < 380 ? 6.5 : 7.5;
      const dots = [];
      const rowStep = spacing * 0.88;
      let rowIndex = 0;

      for (let y = spacing * 0.5; y < h; y += rowStep) {
        const xShift = (rowIndex % 2) * (spacing * 0.5);
        for (let x = xShift; x < w + spacing * 0.5; x += spacing) {
          const px = Math.max(0, Math.min(w - 1, Math.round(x)));
          const py = Math.max(0, Math.min(h - 1, Math.round(y)));
          const idx = (py * w + px) * 4;
          // Perceived luminance 0..1 with editorial high-contrast curve
          let lum = (pixels[idx] * 0.299 + pixels[idx + 1] * 0.587 + pixels[idx + 2] * 0.114) / 255;
          lum = Math.max(0, Math.min(1, (lum - 0.16) * 1.38));
          const maxR = spacing * 0.52;
          const r = Math.pow(lum, 1.08) * maxR;
          if (r > 0.45) {
            dots.push({ x, y, r, lum });
          }
        }
        rowIndex += 1;
      }

      cachedDots = { dots, dpr, spacing };
      useCanvas = true;
      frame.classList.add("ht-canvas-active");
      drawCanvasFrame();
      return true;
    }

    function drawCanvasFrame() {
      if (!useCanvas || !cachedDots) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const { dots, dpr } = cachedDots;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#070709";
      ctx.fillRect(0, 0, canvasW, canvasH);

      const spotX = currX * canvasW;
      const spotY = currY * canvasH;
      const spotR = currR * Math.min(canvasW, canvasH);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dist = Math.hypot(d.x - spotX, d.y - spotY);

        // Inside full-color reveal center: shrink halftone dots smoothly away
        if (dist < spotR * 0.72) continue;

        // Soft halftone dot transition band right around the spotlight edge
        let edgeScale = 1;
        if (dist < spotR * 1.18) {
          edgeScale = (dist - spotR * 0.72) / (spotR * 0.46);
        }

        const r = d.r * (0.65 + edgeScale * 0.35);
        if (r < 0.38) continue;

        // Pure crisp monochrome white/silver halftone dots (slight cool tint on brightest highlights)
        const alpha = Math.min(0.95, 0.28 + d.lum * 0.72) * (0.4 + edgeScale * 0.6);
        ctx.fillStyle = `rgba(244, 245, 242, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function applySpotlightMask() {
      const px = (currX * 100).toFixed(2);
      const py = (currY * 100).toFixed(2);
      const rPct = (currR * 100).toFixed(2);
      frame.style.setProperty("--ht-x", `${px}%`);
      frame.style.setProperty("--ht-y", `${py}%`);
      frame.style.setProperty("--ht-r", `${rPct}%`);
      if (useCanvas) drawCanvasFrame();
    }

    function tick() {
      const ease = isHovered ? 0.16 : 0.08;
      currX += (targetX - currX) * ease;
      currY += (targetY - currY) * ease;
      currR += (targetR - currR) * ease;

      applySpotlightMask();

      if (
        Math.abs(targetX - currX) > 0.001 ||
        Math.abs(targetY - currY) > 0.001 ||
        Math.abs(targetR - currR) > 0.001
      ) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function wake() {
      if (REDUCED_MOTION) {
        currX = targetX;
        currY = targetY;
        currR = targetR;
        applySpotlightMask();
        return;
      }
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function updateFromPointer(clientX, clientY) {
      const rect = frame.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      targetY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      targetR = 0.34;
      wake();
    }

    frame.addEventListener("pointerenter", () => {
      isHovered = true;
      frame.classList.add("is-hovered");
      targetR = 0.34;
      wake();
    });

    frame.addEventListener(
      "pointermove",
      (e) => {
        isHovered = true;
        frame.classList.add("is-hovered");
        updateFromPointer(e.clientX, e.clientY);
      },
      { passive: true }
    );

    frame.addEventListener("pointerleave", () => {
      isHovered = false;
      frame.classList.remove("is-hovered");
      targetX = restX;
      targetY = restY;
      targetR = 0.24;
      wake();
    });

    // Build halftone once image is loaded & rebuild smoothly on resize
    const start = () => {
      buildHalftoneDots();
      applySpotlightMask();
    };

    if (img.complete && img.naturalWidth > 0) {
      start();
    } else {
      img.addEventListener("load", start, { once: true });
    }

    let resizeTimer = null;
    window.addEventListener(
      "resize",
      () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          buildHalftoneDots();
          applySpotlightMask();
        }, 160);
      },
      { passive: true }
    );
  }

  function initAll() {
    document.querySelectorAll(".portrait-frame").forEach(initHalftoneFrame);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})();
