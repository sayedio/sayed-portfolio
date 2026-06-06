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

    const drawDrift = (isDark: boolean) => {
      const driftColor = isDark ? "rgba(135,185,235" : "rgba(60,80,180";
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
          p.size = isDark
            ? 0.9 + Math.random() * 1.8
            : 0.6 + Math.random() * 1.4;
        }
        const alpha = 1 - p.life / p.maxLife;
        const edgeBoost =
          1 +
          Math.max(0, 1 - Math.min(p.x, width - p.x) / edgeDetectDistance) *
            0.7;
        ctx.fillStyle = `${driftColor},${(isDark ? 0.5 : 0.35) * alpha * edgeBoost})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (isDark ? 1.15 : 1), 0, Math.PI * 2);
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

    const drawMesh = (time: number, phaseOffset: number, isDark: boolean) => {
      const linePrimary = isDark
        ? "rgba(65,100,140,0.3)"
        : "rgba(50,70,160,0.4)";
      const lineSecondary = isDark
        ? "rgba(95,145,190,0.24)"
        : "rgba(70,90,180,0.3)";
      const nodeColor = isDark ? "rgba(105,155,205" : "rgba(60,80,170";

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
          ctx.fillStyle = `${nodeColor},${0.16 * glow})`;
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
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");
      const bgColor = isDark ? "rgba(0, 0, 0, 1)" : "rgba(255, 255, 255, 1)";
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = isDark ? "lighter" : "darken";

      drawMesh(time * config.speed, 0, isDark);
      drawMesh(time * config.speed, Math.PI, isDark);

      if (width > 768) {
        drawDrift(isDark);
      }

      ctx.globalCompositeOperation = "source-over";

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(render);
      }
    };

    resize();
    seedDrift();
    render(0);

    window.addEventListener("resize", resize);

    if (!prefersReducedMotion) {
      animationId = requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full pointer-events-none"
    />
  );
}
