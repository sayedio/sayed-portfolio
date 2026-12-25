"use client";

import { useRef, useState } from "react";

/**
 * Desktop-only interactive "let's collab" button with liquid black web strands
 * that stretch toward the cursor on hover without running any idle animation loop.
 */
export default function LetsCollabWebButton() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    // Clamp pull distance so strands stay sleek and responsive
    const dx = Math.max(-72, Math.min(72, e.clientX - cx));
    const dy = Math.max(-52, Math.min(52, e.clientY - cy));
    setCursor({ x: dx, y: dy, active: true });
  };

  const handleMouseLeave = () => {
    setCursor({ x: 0, y: 0, active: false });
  };

  const handleClick = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Anchor points along the pill perimeter (SVG viewBox 240x130, pill centered at 120,65)
  const tx = 120 + cursor.x;
  const ty = 65 + cursor.y;
  const shiftX = cursor.active ? cursor.x * 0.08 : 0;
  const shiftY = cursor.active ? cursor.y * 0.08 : 0;

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="hidden lg:flex items-center justify-center relative select-none"
      style={{ width: 240, height: 110 }}
    >
      <svg
        width="240"
        height="110"
        viewBox="0 0 240 130"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
      >
        <defs>
          <filter id="web-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
        <g
          filter="url(#web-goo)"
          style={{
            opacity: cursor.active ? 1 : 0,
            transition: "opacity 160ms ease",
          }}
        >
          <path
            d={`M 74 44 Q ${(74 + tx) / 2} ${(44 + ty) / 2 - 8} ${tx} ${ty}`}
            stroke="#05070c"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M 120 42 Q ${(120 + tx) / 2 + 4} ${(42 + ty) / 2} ${tx} ${ty}`}
            stroke="#05070c"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M 166 44 Q ${(166 + tx) / 2} ${(44 + ty) / 2 + 8} ${tx} ${ty}`}
            stroke="#05070c"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M 166 86 Q ${(166 + tx) / 2} ${(86 + ty) / 2 + 6} ${tx} ${ty}`}
            stroke="#05070c"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M 74 86 Q ${(74 + tx) / 2} ${(86 + ty) / 2 + 6} ${tx} ${ty}`}
            stroke="#05070c"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx={tx} cy={ty} r="5.5" fill="#05070c" />
        </g>
      </svg>

      <button
        type="button"
        onClick={handleClick}
        style={{
          transform: `translate3d(${shiftX}px, ${shiftY}px, 0) scale(${cursor.active ? 1.03 : 1})`,
          transition: cursor.active
            ? "transform 90ms ease-out"
            : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
          boxShadow:
            "0 12px 30px rgba(0,0,0,0.65), inset 0 1px 1px rgba(255,255,255,0.22), inset 0 -4px 10px rgba(0,0,0,0.8)",
        }}
        className="relative z-10 px-7 py-2.5 rounded-full bg-gradient-to-b from-[#1e222b] via-[#090b10] to-[#020305] border border-white/15 text-white font-headline text-sm font-bold tracking-wide cursor-pointer"
      >
        let&apos;s collab
      </button>
    </div>
  );
}
