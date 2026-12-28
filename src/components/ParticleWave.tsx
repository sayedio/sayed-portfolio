"use client";

import { useEffect, useRef } from "react";

type DriftParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  tone: 0 | 1 | 2;
};

type RGB = [number, number, number];

/**
 * Read a CSS custom property from <html> and parse it as an [r, g, b]
 * triple so the wave re-tints instantly when the theme changes.
 */
function readThemeColor(varName: string): RGB {
  if (typeof document === "undefined") return [135, 185, 235];
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
  if (!raw.startsWith("#")) return [135, 185, 235];
  const hex = raw.slice(1);
  if (hex.length === 3) {
    return [
      parseInt(hex[0] + hex[0], 16),
      parseInt(hex[1] + hex[1], 16),
      parseInt(hex[2] + hex[2], 16),
    ];
  }
  return [
    parseInt(hex.slice(0, 2), 16),
    parseInt(hex.slice(2, 4), 16),
    parseInt(hex.slice(4, 6), 16),
  ];
}

const rgba = (rgb: RGB, alpha: number) =>
  `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha})`;

const COLS = 90;
const ROWS = 26;
const DEPTH = 260;
const AMPLITUDE = 52;
const SPEED = 0.00085;
const FREQ_X = 2.1;
const FREQ_Z = 1.2;
const WAVE_OFFSET = 14;
const FOV = 420;
const DRIFT_COUNT = 110;
/** Frame budget used to normalise per-frame motion to 60fps units. */
const FRAME_MS = 1000 / 60;

/*
 * Everything that depends only on the column/row index is computed once.
 * Per frame we only evaluate two sines and one cosine per grid point and
 * project each point a single time, then reuse it for rows, columns and
 * node dots.
 */
const xNorms = new Float32Array(COLS);
const shapes = new Float32Array(COLS);
const mediumShapes = new Float32Array(COLS);
const leftW = new Float32Array(COLS);
const rightW = new Float32Array(COLS);
const gaps = new Float32Array(COLS);
for (let c = 0; c < COLS; c++) {
  const xNorm = c / (COLS - 1) - 0.5;
  xNorms[c] = xNorm;
  const taper = Math.pow(1 - Math.abs(xNorm), 5);
  const collision = 1 + 1.6 * Math.exp(-xNorm * xNorm * 24);
  shapes[c] = taper * collision;
  const medTaper = Math.pow(1 - Math.abs(xNorm), 2.2);
  const medSwell = 1 + 0.42 * Math.exp(-xNorm * xNorm * 9);
  mediumShapes[c] = medTaper * medSwell;
  leftW[c] = 0.5 * (1 - Math.tanh((xNorm + 0.02) * 5));
  rightW[c] = 0.5 * (1 + Math.tanh((xNorm - 0.02) * 5));
  gaps[c] = Math.pow(1 - Math.abs(xNorm) * 2, 3);
}
const zNorms = new Float32Array(ROWS);
const rowScale = new Float32Array(ROWS);
const rowGlow = new Float32Array(ROWS);
for (let r = 0; r < ROWS; r++) {
  const zNorm = r / (ROWS - 1);
  zNorms[r] = zNorm;
  rowScale[r] = FOV / (FOV + zNorm * DEPTH);
  rowGlow[r] = 0.3 + 0.7 * (1 - zNorm);
}

export default function ParticleWave() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let inView = true;
    let pageVisible = !document.hidden;
    let lastTime = 0;

    const dpr = Math.min(1.75, Math.max(1, window.devicePixelRatio || 1));

    const px = new Float32Array(COLS * ROWS);
    const py = new Float32Array(COLS * ROWS);
    const driftParticles: DriftParticle[] = [];
    /* Optional horizon anchor: an element marked `data-wave-anchor` inside
       the same section. The wave's centre line is aligned to its vertical
       midpoint so it never strikes through the copy. */
    const anchorEl =
      canvas.closest("section")?.querySelector<HTMLElement>("[data-wave-anchor]") ?? null;
    let horizon = 0;

    const measureHorizon = () => {
      if (!anchorEl) {
        horizon = height / 2;
        return;
      }
      const a = anchorEl.getBoundingClientRect();
      const c = canvas.getBoundingClientRect();
      horizon = a.top + a.height / 2 - c.top;
    };

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measureHorizon();
    };

    const respawn = (p: DriftParticle, initial: boolean, index?: number) => {
      const fromLeft = Math.random() < 0.5;
      const isMobile = width < 768;
      p.x = initial ? (fromLeft ? 0 : width) : fromLeft ? -20 : width + 20;
      const band = isMobile ? height * 0.34 : height * 0.2;
      p.y = horizon - band / 2 + Math.random() * band;
      const speed = 0.2 + Math.random() * 0.62;
      p.vx = (fromLeft ? 1 : -1) * speed;
      p.vy = (-0.1 + Math.random() * 0.2) * (0.5 + speed);
      p.life = initial ? Math.random() * 200 : 0;
      p.maxLife = 240 + Math.random() * 120;
      /* Skewed so most bubbles are small, a handful are noticeably large. */
      p.size = 0.5 + Math.pow(Math.random(), 2.3) * 4.3;
      /* Mix primary and secondary naturally on both sides (1-2 primary, 1-2 secondary). */
      const r = index !== undefined ? (index % 5) / 5 : Math.random();
      p.tone = r < 0.44 ? 0 : r < 0.88 ? 1 : 2;
    };

    const seedDrift = () => {
      driftParticles.length = 0;
      for (let i = 0; i < DRIFT_COUNT; i++) {
        const p: DriftParticle = {
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          life: 0,
          maxLife: 1,
          size: 1,
          tone: 0,
        };
        respawn(p, true, i);
        driftParticles.push(p);
      }
    };

    const drawDrift = (primary: RGB, secondary: RGB, mid: RGB, step: number) => {
      const isMobile = width < 768;
      const edgeDistance = Math.max(80, width * (isMobile ? 0.14 : 0.1));
      const baseAlpha = isMobile ? 0.62 : 0.5;
      for (const p of driftParticles) {
        p.x += p.vx * step;
        p.y += p.vy * step;
        p.life += step;
        if (p.life > p.maxLife || p.x < -40 || p.x > width + 40) {
          respawn(p, false);
        }
        const fade = 1 - p.life / p.maxLife;
        const edgeBoost =
          1 + Math.max(0, 1 - Math.min(p.x, width - p.x) / edgeDistance) * 0.7;
        /* Larger bubbles are softer so they read as depth, not blobs. */
        const sizeSoftness = p.size > 1.6 ? 1 - Math.min(0.5, (p.size - 1.6) * 0.14) : 1;
        const color = p.tone === 0 ? primary : p.tone === 1 ? secondary : mid;
        ctx.fillStyle = rgba(color, 1);
        ctx.globalAlpha = Math.min(1, baseAlpha * fade * edgeBoost * sizeSoftness);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 1.15, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const drawMesh = (
      time: number,
      phaseOffset: number,
      linePrimary: string | CanvasGradient,
      lineSecondary: string | CanvasGradient,
      primary: RGB,
      secondary: RGB,
    ) => {
      const sideSign = phaseOffset === 0 ? -1 : 1;
      const isLarge = width >= 1024;
      const shapeArr = isLarge ? shapes : mediumShapes;
      const xSpan = isLarge ? width * 0.72 : width * 0.92;
      const freqX = isLarge ? FREQ_X : FREQ_X * 0.82;
      const amp = isLarge ? AMPLITUDE : AMPLITUDE * 0.56;
      const waveOffset = isLarge ? WAVE_OFFSET : WAVE_OFFSET * 0.65;
      const rippleScale = isLarge ? 8 : 5;
      const cx = width / 2;
      const cy = horizon;

      for (let r = 0; r < ROWS; r++) {
        const zNorm = zNorms[r];
        const scale = rowScale[r];
        const zPhase = time + zNorm * FREQ_Z + phaseOffset;
        const ripple = Math.cos(zNorm * Math.PI * 1.6 - time * 0.7) * rippleScale;
        const base = r * COLS;
        for (let c = 0; c < COLS; c++) {
          const xNorm = xNorms[c];
          const k = xNorm * Math.PI * 2 * freqX;
          const blend =
            Math.sin(-k + zPhase) * leftW[c] + Math.sin(k + zPhase) * rightW[c];
          const shape = shapeArr[c];
          const y =
            blend * amp * shape +
            ripple * shape +
            waveOffset * gaps[c] * sideSign;
          px[base + c] = cx + xNorm * xSpan * scale;
          py[base + c] = cy + y * scale;
        }
      }

      ctx.beginPath();
      for (let r = 0; r < ROWS; r++) {
        const base = r * COLS;
        ctx.moveTo(px[base], py[base]);
        for (let c = 1; c < COLS; c++) ctx.lineTo(px[base + c], py[base + c]);
      }
      ctx.strokeStyle = linePrimary;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      for (let c = 0; c < COLS; c += 2) {
        ctx.moveTo(px[c], py[c]);
        for (let r = 1; r < ROWS; r++) ctx.lineTo(px[r * COLS + c], py[r * COLS + c]);
      }
      ctx.strokeStyle = lineSecondary;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      for (let r = 0; r < ROWS; r += 2) {
        ctx.fillStyle = rgba(r % 4 === 0 ? primary : secondary, 1);
        ctx.globalAlpha = Math.min(1, 0.2 * rowGlow[r] * waveOpacity);
        const size = 2.4 * rowScale[r];
        const half = size / 2;
        const base = r * COLS;
        for (let c = 0; c < COLS; c += 2) {
          ctx.fillRect(px[base + c] - half, py[base + c] - half, size, size);
        }
      }
      ctx.globalAlpha = 1;
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const readWaveOpacity = (): number => {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue("--wave-opacity")
        .trim();
      const parsed = Number.parseFloat(raw);
      if (Number.isNaN(parsed)) return 1.5;
      return Math.max(0.05, Math.min(2.5, parsed));
    };

    const readOptionalThemeColor = (varName: string): RGB | null => {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue(varName)
        .trim();
      if (!raw.startsWith("#")) return null;
      return readThemeColor(varName);
    };

    const mixRgb = (a: RGB, b: RGB, t: number): RGB => [
      Math.round(a[0] + (b[0] - a[0]) * t),
      Math.round(a[1] + (b[1] - a[1]) * t),
      Math.round(a[2] + (b[2] - a[2]) * t),
    ];

    const buildWaveStyles = () => {
      const wp = readOptionalThemeColor("--wave-primary") ?? readThemeColor("--color-primary");
      const ws = readOptionalThemeColor("--wave-secondary") ?? readThemeColor("--color-secondary");
      const p70 = mixRgb(wp, ws, 0.3);
      const mid = mixRgb(wp, ws, 0.5);
      const s70 = mixRgb(wp, ws, 0.7);
      const a1 = Math.min(1, 0.34 * waveOpacity);
      const a2 = Math.min(1, 0.27 * waveOpacity);
      const x0 = width * 0.1;
      const x1 = Math.max(x0 + 1, width * 0.9);

      const gradPrimary = ctx.createLinearGradient(x0, 0, x1, 0);
      gradPrimary.addColorStop(0, rgba(wp, a1));
      gradPrimary.addColorStop(0.25, rgba(s70, a1));
      gradPrimary.addColorStop(0.5, rgba(mid, a1));
      gradPrimary.addColorStop(0.75, rgba(p70, a1));
      gradPrimary.addColorStop(1, rgba(ws, a1));

      const gradSecondary = ctx.createLinearGradient(x0, 0, x1, 0);
      gradSecondary.addColorStop(0, rgba(ws, a2));
      gradSecondary.addColorStop(0.25, rgba(p70, a2));
      gradSecondary.addColorStop(0.5, rgba(mid, a2));
      gradSecondary.addColorStop(0.75, rgba(s70, a2));
      gradSecondary.addColorStop(1, rgba(wp, a2));

      return { wp, ws, mid, gradPrimary, gradSecondary };
    };

    let waveOpacity = readWaveOpacity();
    let waveStyles = buildWaveStyles();
    const themeObserver = new MutationObserver(() => {
      waveOpacity = readWaveOpacity();
      waveStyles = buildWaveStyles();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });

    const draw = (time: number, step: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      if (width >= 768) {
        const t = time * SPEED;
        drawMesh(t, 0, waveStyles.gradPrimary, waveStyles.gradSecondary, waveStyles.wp, waveStyles.ws);
        drawMesh(t, Math.PI, waveStyles.gradPrimary, waveStyles.gradSecondary, waveStyles.wp, waveStyles.ws);
      }
      drawDrift(waveStyles.wp, waveStyles.ws, waveStyles.mid, step);
      ctx.globalCompositeOperation = "source-over";
    };

    const shouldRun = () => inView && pageVisible && !prefersReducedMotion;

    const render = (time: number) => {
      if (!shouldRun()) {
        animationId = 0;
        lastTime = 0;
        return;
      }
      const step = lastTime ? Math.min(3, (time - lastTime) / FRAME_MS) : 1;
      lastTime = time;
      draw(time, step);
      animationId = requestAnimationFrame(render);
    };

    const start = () => {
      if (!animationId && shouldRun()) {
        animationId = requestAnimationFrame(render);
      }
    };

    /* The hero is `position: sticky`, so it stays "intersecting" while the
       rest of the page slides over it. Track how far the page has scrolled
       instead and pause once the hero is fully covered. */
    const onScroll = () => {
      const next = window.scrollY < height + 40;
      if (next === inView) return;
      inView = next;
      if (inView) start();
    };

    const onVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible) start();
    };

    let resizeFrame = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        resize();
        waveStyles = buildWaveStyles();
        onScroll();
        if (!animationId) draw(performance.now(), 0);
      });
    };

    resize();
    waveStyles = buildWaveStyles();
    seedDrift();
    inView = window.scrollY < height + 40;
    draw(performance.now(), 0);
    start();

    /* Copy can reflow after web fonts load or the viewport changes; keep the
       horizon locked to the anchor without touching the canvas size. */
    const anchorObserver = anchorEl
      ? new ResizeObserver(() => measureHorizon())
      : null;
    if (anchorEl?.parentElement) anchorObserver?.observe(anchorEl.parentElement);
    document.fonts?.ready.then(() => measureHorizon()).catch(() => {});

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      anchorObserver?.disconnect();
      themeObserver.disconnect();
      cancelAnimationFrame(resizeFrame);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero-wave-canvas absolute inset-0 h-full w-full pointer-events-none"
      aria-hidden
    />
  );
}
