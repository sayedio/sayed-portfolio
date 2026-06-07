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
};

type RGB = [number, number, number];

/**
 * Read a CSS custom property from <html> and parse it as an [r, g, b]
 * triple. We use this at the start of each frame to pick up the active
 * theme's primary/secondary colors so the wave re-tints instantly when
 * the user switches themes in the dashboard (no full reload needed).
 *
 * The CSS values are authored in `themes.css` as 6-digit hex like
 * `#bd9dff`; 3-digit shorthand is supported for resilience.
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

export default function ParticleWave() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let visible = true;

    const dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1));

    const config = {
      cols: 90,
      rows: 26,
      depth: 260,
      amplitude: 52,
      speed: 0.00085,
      freqX: 2.1,
      freqZ: 1.2,
      waveOffset: 14,
    };

    const driftParticles: DriftParticle[] = [];
    const driftCount = 120;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedDrift = () => {
      driftParticles.length = 0;
      for (let i = 0; i < driftCount; i++) {
        const edge = Math.random() < 0.5 ? 0 : width;
        driftParticles.push({
          x: edge,
          y: height * 0.4 + Math.random() * height * 0.2,
          vx: (edge === 0 ? 1 : -1) * (0.2 + Math.random() * 0.4),
          vy: -0.1 + Math.random() * 0.2,
          life: Math.random() * 200,
          maxLife: 240 + Math.random() * 120,
          size: 0.6 + Math.random() * 1.4,
        });
      }
    };

    const drawDrift = (primary: RGB) => {
      const edgeDetectDistance = Math.max(80, width * 0.1); // Responsive to viewport width
      for (const p of driftParticles) {
        p.x += p.vx;
        p.y += p.vy;
        p.life += 1;
        if (p.life > p.maxLife || p.x < -40 || p.x > width + 40) {
          p.x = Math.random() < 0.5 ? -20 : width + 20;
          p.y = height * 0.4 + Math.random() * height * 0.2;
          p.vx = (p.x < 0 ? 1 : -1) * (0.2 + Math.random() * 0.4);
          p.vy = -0.1 + Math.random() * 0.2;
          p.life = 0;
          p.maxLife = 240 + Math.random() * 120;
          p.size = 0.9 + Math.random() * 1.8;
        }
        const alpha = 1 - p.life / p.maxLife;
        const edgeBoost =
          1 +
          Math.max(0, 1 - Math.min(p.x, width - p.x) / edgeDetectDistance) *
            0.7;
        ctx.fillStyle = rgba(primary, 0.5 * alpha * edgeBoost);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 1.15, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const project = (x: number, y: number, z: number) => {
      const fov = 420;
      const scale = fov / (fov + z);
      return {
        x: width / 2 + x * scale,
        y: height / 2 + y * scale,
        scale,
      };
    };

    const drawMesh = (
      time: number,
      phaseOffset: number,
      primary: RGB,
      secondary: RGB,
    ) => {
      /* Lines and nodes use the theme's primary/secondary. We dim them
         by ~50–70% so the wave reads as a subtle background, not a
         foreground element. The node uses the primary at low alpha so
         it blends with the line tint. */
      const linePrimary = rgba(primary, 0.28);
      const lineSecondary = rgba(secondary, 0.22);
      const nodeRgb: RGB = primary;

      const { cols, rows, depth, amplitude, freqX, freqZ, waveOffset } = config;
      const xSpan = width * 0.72;
      const zSpan = depth;
      const sideSign = phaseOffset === 0 ? -1 : 1;

      const collisionBoost = (xNorm: number) =>
        1 + 1.6 * Math.exp(-xNorm * xNorm * 24);

      const taper = (xNorm: number) => Math.pow(1 - Math.abs(xNorm), 5);

      const leftWeight = (xNorm: number) =>
        0.5 * (1 - Math.tanh((xNorm + 0.02) * 5));

      const rightWeight = (xNorm: number) =>
        0.5 * (1 + Math.tanh((xNorm - 0.02) * 5));

      // Gap between the two waves:
      // - Exactly 0 at the outer edges (|xNorm| = 0.5) → waves overlap perfectly
      // - Smoothly grows toward the center (xNorm = 0) → full waveOffset separation
      // Uses a power curve that is truly zero at |xNorm|=0.5
      const gapRamp = (xNorm: number): number => {
        const absX = Math.abs(xNorm); // 0 = center, 0.5 = edge
        // invert: 0 at edge → 1 at center
        const fromCenter = absX * 2; // 1 at edge, 0 at center
        // power curve: 0 at edge, grows steeply only near center
        // exponent 3 keeps edges truly flat and opens gap sharply near center
        return Math.pow(1 - fromCenter, 3);
      };

      const waveY = (xNorm: number, zNorm: number) => {
        const gap = waveOffset * gapRamp(xNorm) * sideSign;

        const waveLeft = Math.sin(
          -xNorm * Math.PI * 2 * freqX + time + zNorm * freqZ + phaseOffset,
        );
        const waveRight = Math.sin(
          xNorm * Math.PI * 2 * freqX + time + zNorm * freqZ + phaseOffset,
        );
        const blend =
          waveLeft * leftWeight(xNorm) + waveRight * rightWeight(xNorm);
        const ripple = Math.cos(zNorm * Math.PI * 1.6 - time * 0.7);
        const shape = taper(xNorm) * collisionBoost(xNorm);
        return blend * amplitude * shape + ripple * 8 * shape + gap;
      };

      // Horizontal rows
      ctx.beginPath();
      for (let r = 0; r < rows; r++) {
        const zNorm = r / (rows - 1);
        const z = zNorm * zSpan;
        let first = true;
        for (let c = 0; c < cols; c++) {
          const xNorm = c / (cols - 1) - 0.5;
          const x = xNorm * xSpan;
          const y = waveY(xNorm, zNorm);
          const p = project(x, y, z);
          if (first) {
            ctx.moveTo(p.x, p.y);
            first = false;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
      }
      ctx.strokeStyle = linePrimary;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Vertical columns
      for (let c = 0; c < cols; c += 2) {
        ctx.beginPath();
        let first = true;
        for (let r = 0; r < rows; r++) {
          const zNorm = r / (rows - 1);
          const z = zNorm * zSpan;
          const xNorm = c / (cols - 1) - 0.5;
          const x = xNorm * xSpan;
          const y = waveY(xNorm, zNorm);
          const p = project(x, y, z);
          if (first) {
            ctx.moveTo(p.x, p.y);
            first = false;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.strokeStyle = lineSecondary;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Node dots
      for (let r = 0; r < rows; r += 2) {
        for (let c = 0; c < cols; c += 2) {
          const zNorm = r / (rows - 1);
          const z = zNorm * zSpan;
          const xNorm = c / (cols - 1) - 0.5;
          const x = xNorm * xSpan;
          const y = waveY(xNorm, zNorm);
          const p = project(x, y, z);
          const glow = 0.3 + 0.7 * (1 - zNorm);
          ctx.fillStyle = rgba(nodeRgb, 0.16 * glow);
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.4 * p.scale, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const render = (time: number) => {
      /* Skip when scrolled off-screen — single biggest perf win on the
         home page since the canvas was previously burning 4,680+ line
         strokes per frame even after the hero was out of view. */
      if (!visible) {
        animationId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      /* All 8 themes are dark-based, so we always render in dark mode:
         transparent canvas (no opaque fill that would mask the hero's
         bg-[var(--color-surface)]) and "lighter" composite for the
         additive light-on-dark particle look. */
      ctx.globalCompositeOperation = "lighter";

      /* Re-read the active theme's accent colors every frame so the
         wave re-tints instantly when the user switches themes in the
         dashboard (no reload needed). */
      const primary = readThemeColor("--color-primary");
      const secondary = readThemeColor("--color-secondary");

      drawMesh(time * config.speed, 0, primary, secondary);
      drawMesh(time * config.speed, Math.PI, primary, secondary);

      if (width > 768) {
        drawDrift(primary);
      }

      ctx.globalCompositeOperation = "source-over";

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(render);
      } else {
        animationId = 0;
      }
    };

    resize();
    seedDrift();
    render(0);

    window.addEventListener("resize", resize);

    if (!prefersReducedMotion) {
      animationId = requestAnimationFrame(render);
    }

    /* Pause the render loop whenever the canvas scrolls out of view.
       On re-entry we kick off a fresh RAF so the wave continues from
       its current `time` cursor (no jump). */
    const observer = new IntersectionObserver(
      (entries) => {
        const wasVisible = visible;
        visible = entries[0].isIntersecting;
        if (visible && !wasVisible && !prefersReducedMotion) {
          animationId = requestAnimationFrame(render);
        }
      },
      { threshold: 0 },
    );
    observer.observe(canvas);

    return () => {
      window.removeEventListener("resize", resize);
      observer.disconnect();
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full pointer-events-none"
      style={{ willChange: "transform" }}
    />
  );
}
