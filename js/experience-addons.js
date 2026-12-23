/* ==========================================================================
   ANSH KUMAR — LOADING SCREEN (PRELOADER) & LO-FI AMBIENT MUSIC PLAYER
   --------------------------------------------------------------------------
   - Zero external dependencies (pure Web Audio API lo-fi chord synth)
   - Supports optional custom MP3 via `window.SITE_CONFIG.backgroundMusicUrl`
   - Preloader shows once per session so page navigation stays instant
   - Floating Lo-Fi pill sits bottom-left (opposite AK Bot on bottom-right)
   - Respects prefers-reduced-motion & full keyboard accessibility
   ========================================================================== */

(function () {
  "use strict";

  const REDUCED_MOTION =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const PRELOADER_KEY = "ak_preloader_seen";
  const MUSIC_ON_KEY = "ak_lofi_enabled";
  const MUSIC_VOL_KEY = "ak_lofi_volume";
  const SFX_ON_KEY = "ak_sfx_enabled";

  function safeGet(key) {
    try {
      return window.sessionStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeSet(key, val) {
    try {
      window.sessionStorage.setItem(key, val);
    } catch {
      // Ignore storage errors
    }
  }

  /* ------------------------------------------------------------------------
     1. CINEMATIC PORTFOLIO PRELOADER (ONCE PER SESSION)
     ------------------------------------------------------------------------ */
  function initPreloader() {
    if (REDUCED_MOTION || safeGet(PRELOADER_KEY)) return;
    if (document.getElementById("akPreloader")) return;

    safeSet(PRELOADER_KEY, "1");

    const loader = document.createElement("div");
    loader.id = "akPreloader";
    loader.className = "ak-preloader";
    loader.setAttribute("role", "status");
    loader.setAttribute("aria-label", "Loading portfolio");
    loader.innerHTML = `
      <div class="ak-preloader-inner">
        <div class="ak-preloader-mark">AK<span class="ak-preloader-dot">.</span></div>
        <div class="ak-preloader-label">Ansh Kumar &mdash; Visual Portfolio</div>
        <div class="ak-preloader-track" aria-hidden="true">
          <div class="ak-preloader-fill" id="akPreloaderFill"></div>
        </div>
        <div class="ak-preloader-pct" id="akPreloaderPct">0%</div>
      </div>
    `;

    document.body.appendChild(loader);
    document.body.classList.add("ak-is-loading");

    const fill = loader.querySelector("#akPreloaderFill");
    const pct = loader.querySelector("#akPreloaderPct");

    let progress = 0;
    const startTime = performance.now();
    const minDuration = 820;

    function tick(now) {
      const elapsed = now - startTime;
      const target = Math.min(elapsed / minDuration, 1);
      // Ease-out cubic progression
      const eased = 1 - Math.pow(1 - target, 3);
      progress = Math.round(eased * 100);

      if (fill) fill.style.width = `${progress}%`;
      if (pct) pct.textContent = `${progress}%`;

      if (target < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          loader.classList.add("is-done");
          document.body.classList.remove("ak-is-loading");
          setTimeout(() => loader.remove(), 520);
        }, 120);
      }
    }

    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     2. BUILT-IN LO-FI AMBIENT SYNTH (WEB AUDIO API) + OPTIONAL MP3 SUPPORT
     ------------------------------------------------------------------------ */
  function createLofiSynth() {
    let ctx = null;
    let masterGain = null;
    let loopTimer = null;
    let noiseNode = null;
    let isPlaying = false;
    let chordIndex = 0;
    let volume = 0.28;

    // Warm nostalgic Lo-Fi chord progression: Fmaj7 -> Em7 -> Dm7 -> Cmaj7
    const chords = [
      [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
      [164.81, 196.0, 246.94, 293.66, 392.0], // Em7
      [146.83, 220.0, 261.63, 329.63, 349.23], // Dm9
      [130.81, 196.0, 246.94, 293.66, 329.63] // Cmaj9
    ];

    function ensureContext() {
      if (ctx) return ctx;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;
      masterGain.connect(ctx.destination);
      return ctx;
    }

    function startVinylHiss() {
      if (!ctx || noiseNode) return;
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        // Gentle warm hiss + rare soft vinyl dust pops
        const crackle = Math.random() > 0.9985 ? (Math.random() - 0.5) * 0.45 : 0;
        data[i] = (Math.random() - 0.5) * 0.035 + crackle;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 1800;
      bp.Q.value = 0.7;

      const hissGain = ctx.createGain();
      hissGain.gain.value = 0.14;

      source.connect(bp);
      bp.connect(hissGain);
      hissGain.connect(masterGain);
      source.start();
      noiseNode = source;
    }

    function playChord(freqs) {
      if (!ctx || !masterGain || !isPlaying) return;
      const now = ctx.currentTime;
      const chordLen = 3.9;

      // Soft analog low-pass filter
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(760, now);
      filter.frequency.linearRampToValueAtTime(1120, now + 1.2);
      filter.frequency.linearRampToValueAtTime(640, now + chordLen);
      filter.connect(masterGain);

      // Gentle delay echo for dreamy space
      const delay = ctx.createDelay(1.0);
      delay.delayTime.value = 0.34;
      const feedback = ctx.createGain();
      feedback.gain.value = 0.24;
      filter.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(masterGain);

      freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const noteGain = ctx.createGain();

        // Warm triangle + slight organic pitch detune
        osc.type = i === 0 ? "sine" : "triangle";
        osc.frequency.value = freq;
        osc.detune.value = (Math.random() - 0.5) * 8;

        const peak = i === 0 ? 0.16 : 0.075;
        const offset = i * 0.06; // subtle strum
        noteGain.gain.setValueAtTime(0.0001, now + offset);
        noteGain.gain.exponentialRampToValueAtTime(peak, now + offset + 0.55);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + offset + chordLen);

        osc.connect(noteGain);
        noteGain.connect(filter);
        osc.start(now + offset);
        osc.stop(now + offset + chordLen + 0.1);
      });
    }

    function setVolume(v) {
      volume = Math.max(0, Math.min(1, Number(v)));
      if (ctx && masterGain && isPlaying) {
        masterGain.gain.setTargetAtTime(Math.max(0.0001, volume), ctx.currentTime, 0.08);
      }
    }

    async function start() {
      const c = ensureContext();
      if (!c) return false;
      if (c.state === "suspended") {
        try {
          await c.resume();
        } catch {
          return false;
        }
      }
      isPlaying = true;
      masterGain.gain.cancelScheduledValues(c.currentTime);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), c.currentTime);
      masterGain.gain.linearRampToValueAtTime(Math.max(0.0001, volume), c.currentTime + 0.35);

      startVinylHiss();
      clearInterval(loopTimer);
      playChord(chords[chordIndex % chords.length]);
      chordIndex += 1;
      loopTimer = setInterval(() => {
        if (!isPlaying) return;
        playChord(chords[chordIndex % chords.length]);
        chordIndex += 1;
      }, 3600);
      return true;
    }

    function stop() {
      isPlaying = false;
      clearInterval(loopTimer);
      loopTimer = null;
      if (ctx && masterGain) {
        masterGain.gain.cancelScheduledValues(ctx.currentTime);
        masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.12);
      }
    }

    return { start, stop, setVolume, getIsPlaying: () => isPlaying };
  }

  function initMusicPlayer() {
    if (document.getElementById("akMusicPlayer")) return;

    const cfg = window.SITE_CONFIG || {};
    const customUrl = (cfg.backgroundMusicUrl || "").trim();
    const savedVol = Number(safeGet(MUSIC_VOL_KEY));
    const initialVol = Number.isFinite(savedVol) && savedVol >= 0 && savedVol <= 1 ? savedVol : 0.3;

    let audioEl = null;
    let synth = null;
    let playing = false;

    if (customUrl) {
      audioEl = new Audio(customUrl);
      audioEl.loop = true;
      audioEl.preload = "none";
      audioEl.volume = initialVol;
    } else {
      synth = createLofiSynth();
      synth.setVolume(initialVol);
    }

    const player = document.createElement("div");
    player.id = "akMusicPlayer";
    player.className = "ak-music-pill";
    player.setAttribute("role", "region");
    player.setAttribute("aria-label", "Background lo-fi music player");
    player.innerHTML = `
      <button
        type="button"
        class="ak-music-toggle"
        id="akMusicToggle"
        aria-pressed="false"
        aria-label="Play ambient lo-fi music"
        title="Play / Pause Lo-Fi Music"
      >
        <span class="ak-music-icon ak-music-icon--play" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
            <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z" />
          </svg>
        </span>
        <span class="ak-music-icon ak-music-icon--pause" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
            <rect x="6" y="5" width="4.5" height="14" rx="1.2" />
            <rect x="13.5" y="5" width="4.5" height="14" rx="1.2" />
          </svg>
        </span>
      </button>

      <div class="ak-music-eq" aria-hidden="true">
        <span></span><span></span><span></span><span></span>
      </div>

      <div class="ak-music-meta">
        <div class="ak-music-title">Lo-Fi Chill</div>
        <div class="ak-music-sub" id="akMusicSub">${customUrl ? "Custom Track" : "Ambient Synth"}</div>
      </div>

      <label class="ak-music-vol-wrap" aria-label="Music volume">
        <input
          type="range"
          id="akMusicVolume"
          class="ak-music-vol"
          min="0"
          max="1"
          step="0.05"
          value="${initialVol}"
        />
      </label>

      <button
        type="button"
        class="ak-sfx-toggle is-active"
        id="akSfxToggle"
        aria-pressed="true"
        aria-label="Mute button hover and click sounds"
        title="UI Hover &amp; Click Sounds"
      >
        <svg class="ak-sfx-on" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
        <svg class="ak-sfx-off" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      </button>
    `;

    document.body.appendChild(player);

    const toggleBtn = player.querySelector("#akMusicToggle");
    const subLabel = player.querySelector("#akMusicSub");
    const volSlider = player.querySelector("#akMusicVolume");

    function updateUi(active) {
      playing = active;
      player.classList.toggle("is-playing", active);
      toggleBtn.setAttribute("aria-pressed", String(active));
      toggleBtn.setAttribute(
        "aria-label",
        active ? "Pause ambient lo-fi music" : "Play ambient lo-fi music"
      );
      if (subLabel) {
        subLabel.textContent = active ? "Playing" : customUrl ? "Paused" : "Ambient Synth";
      }
    }

    async function setPlayState(shouldPlay) {
      if (shouldPlay) {
        if (audioEl) {
          try {
            await audioEl.play();
            updateUi(true);
            safeSet(MUSIC_ON_KEY, "1");
          } catch {
            updateUi(false);
          }
        } else if (synth) {
          const ok = await synth.start();
          updateUi(ok);
          if (ok) safeSet(MUSIC_ON_KEY, "1");
        }
      } else {
        if (audioEl) audioEl.pause();
        if (synth) synth.stop();
        updateUi(false);
        safeSet(MUSIC_ON_KEY, "0");
      }
    }

    toggleBtn.addEventListener("click", () => setPlayState(!playing));

    volSlider.addEventListener("input", () => {
      const v = Number(volSlider.value);
      safeSet(MUSIC_VOL_KEY, String(v));
      if (audioEl) audioEl.volume = v;
      if (synth) synth.setVolume(v);
    });

    // Resume gracefully on first gesture if the visitor enabled music on an earlier page
    if (safeGet(MUSIC_ON_KEY) === "1") {
      const resumeOnce = () => {
        document.removeEventListener("pointerdown", resumeOnce);
        document.removeEventListener("keydown", resumeOnce);
        if (!playing && safeGet(MUSIC_ON_KEY) === "1") {
          setPlayState(true);
        }
      };
      document.addEventListener("pointerdown", resumeOnce, { once: true });
      document.addEventListener("keydown", resumeOnce, { once: true });
    }
  }

  /* ------------------------------------------------------------------------
     3. SUBTLE UI HOVER & CLICK SOUND EFFECTS (WEB AUDIO API)
     ------------------------------------------------------------------------ */
  function initUiSfx() {
    if (REDUCED_MOTION) return;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    let ctx = null;
    let puffBuffer = null;
    let enabled = safeGet(SFX_ON_KEY) !== "0"; // ON by default
    let lastHoverEl = null;
    let lastHoverAt = 0;

    const INTERACTIVE_SELECTOR = [
      "a",
      "button",
      ".btn",
      ".filter-pill",
      ".project-card",
      ".category-card",
      ".prototype-card",
      ".hero-tool-badge",
      ".ak-bot-chip",
      ".ak-bot-tab",
      ".ak-bot-launcher",
      ".ak-bot-send",
      ".ak-bot-submit"
    ].join(", ");

    function getCtx() {
      if (!ctx) {
        try {
          ctx = new AudioCtx();
        } catch {
          return null;
        }
      }
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function getPuffBuffer(c) {
      if (puffBuffer) return puffBuffer;
      const len = Math.floor(c.sampleRate * 0.08);
      const buf = c.createBuffer(1, len, c.sampleRate);
      const data = buf.getChannelData(0);
      // Pre-smooth white noise slightly for a warmer, rounder organic air puff
      let prev = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        prev = prev * 0.68 + white * 0.32;
        data[i] = prev;
      }
      puffBuffer = buf;
      return puffBuffer;
    }

    function playWarmBody(freqStart, freqEnd, durationSec, peakGain, cutoffHz, attackSec) {
      if (!enabled) return;
      const c = getCtx();
      if (!c || c.state !== "running") return;

      const now = c.currentTime;
      const osc = c.createOscillator();
      const gain = c.createGain();
      const filter = c.createBiquadFilter();

      // Pure sine keeps harmonics soft and rounded with zero sharp edge
      osc.type = "sine";
      osc.frequency.setValueAtTime(freqStart, now);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(38, freqEnd), now + durationSec);
      }

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(cutoffHz || 440, now);
      filter.Q.setValueAtTime(0.65, now);

      const atk = attackSec || 0.014;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peakGain, now + atk);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);

      osc.start(now);
      osc.stop(now + durationSec + 0.025);
    }

    function playLowPuff(durationSec, peakGain, cutoffHz) {
      if (!enabled) return;
      const c = getCtx();
      if (!c || c.state !== "running") return;

      const now = c.currentTime;
      const src = c.createBufferSource();
      src.buffer = getPuffBuffer(c);

      const filter = c.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(cutoffHz || 300, now);
      filter.Q.setValueAtTime(0.5, now);

      const gain = c.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);

      src.start(now);
      src.stop(now + durationSec + 0.015);
    }

    function playHoverSound() {
      // Ultra-soft, muted low-mid touch (no high-frequency chirp)
      const jitter = 0.97 + Math.random() * 0.06;
      playWarmBody(235 * jitter, 285 * jitter, 0.056, 0.018, 420, 0.016);
    }

    function playClickSound(isSoft) {
      // Subtle organic pitch drift so repeated clicks never sound mechanical
      const jitter = 0.96 + Math.random() * 0.08;
      if (isSoft) {
        // Gentle muted tap for chips, tabs & pills
        playWarmBody(250 * jitter, 118 * jitter, 0.072, 0.062, 420, 0.012);
        playLowPuff(0.036, 0.013, 300);
      } else {
        // Warm, rounded organic thud + low-frequency puff for primary clicks
        playWarmBody(195 * jitter, 76 * jitter, 0.095, 0.098, 360, 0.013);
        playLowPuff(0.048, 0.024, 280);
      }
    }

    // Unlock AudioContext silently on the very first user gesture
    function unlockAudio() {
      getCtx();
      document.removeEventListener("pointerdown", unlockAudio);
      document.removeEventListener("keydown", unlockAudio);
    }
    document.addEventListener("pointerdown", unlockAudio, { passive: true });
    document.addEventListener("keydown", unlockAudio, { passive: true });

    // Wire SFX mute toggle button in the bottom-left pill
    const sfxBtn = document.getElementById("akSfxToggle");
    function syncSfxBtn() {
      if (!sfxBtn) return;
      sfxBtn.classList.toggle("is-active", enabled);
      sfxBtn.setAttribute("aria-pressed", String(enabled));
      sfxBtn.setAttribute(
        "aria-label",
        enabled ? "Mute button hover and click sounds" : "Enable button hover and click sounds"
      );
    }
    syncSfxBtn();

    if (sfxBtn) {
      sfxBtn.addEventListener("click", () => {
        enabled = !enabled;
        safeSet(SFX_ON_KEY, enabled ? "1" : "0");
        syncSfxBtn();
        if (enabled) {
          getCtx();
          setTimeout(() => playClickSound(true), 10);
        }
      });
    }

    // Delegated hover sound (throttled + deduplicated per element)
    document.addEventListener(
      "pointerover",
      (e) => {
        if (!enabled || e.pointerType === "touch") return;
        const target = e.target.closest ? e.target.closest(INTERACTIVE_SELECTOR) : null;
        if (!target || target === lastHoverEl) return;
        lastHoverEl = target;

        const now = performance.now();
        if (now - lastHoverAt < 58) return;
        lastHoverAt = now;
        playHoverSound();
      },
      { passive: true }
    );

    document.addEventListener(
      "pointerout",
      (e) => {
        if (!lastHoverEl) return;
        const next = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest(INTERACTIVE_SELECTOR) : null;
        if (next !== lastHoverEl) {
          lastHoverEl = null;
        }
      },
      { passive: true }
    );

    // Delegated click sound on buttons, links, chips & cards
    document.addEventListener(
      "pointerdown",
      (e) => {
        if (!enabled) return;
        const target = e.target.closest ? e.target.closest(INTERACTIVE_SELECTOR) : null;
        if (!target || target.id === "akSfxToggle") return;

        getCtx();
        const isChipOrTab = target.matches(".filter-pill, .ak-bot-chip, .ak-bot-tab, .hero-tool-badge");
        playClickSound(isChipOrTab);
      },
      { passive: true }
    );
  }

  function bootstrap() {
    initPreloader();
    initMusicPlayer();
    initUiSfx();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
