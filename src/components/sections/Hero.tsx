"use client";

// The icon registry in this file is a module-level Map. The looked-up
// component reference is stable across renders, but the React 19
// static-components rule cannot statically verify this and therefore flags
// any function that returns a component during render. The pattern below is
// the established convention for icon libraries.

import { useMemo } from "react";
import ParticleWave from "@/components/ParticleWave";
import { getIcon } from "@/lib/icon-registry";
import type { HeroCTA, HeroData } from "@/types";
import "./Hero.css";

export default function Hero({ data }: { data: HeroData }) {
  return (
    <section
      className="hero-section sticky top-0 min-h-screen flex flex-col justify-center items-center px-4 sm:px-8 lg:px-24 overflow-hidden bg-[var(--color-surface)] z-0 w-full"
      id="home">
      <div className="absolute inset-0 overflow-hidden z-0" aria-hidden>
        <div className="hero-mobile-grid" />
        <div className="hero-mobile-rings" />
        <div className="hero-mobile-orbs" />
        <ParticleWave />
        <div className="hero-ambient" />
        <div className="hero-scrim" />
        <div className="hero-vignette" />
      </div>

      <div className="hero-content relative z-10 flex flex-col items-center text-center max-w-[1100px] mx-auto px-4 w-full">
        <h1 className="hero-title">
          <span className="hero-title-name hero-reveal" style={{ "--d": "80ms" } as React.CSSProperties}>
            {data.headline}
          </span>
          <span className="hero-title-role hero-reveal" style={{ "--d": "160ms" } as React.CSSProperties}>
            <span className="hero-gradient-text">{data.highlight}</span>
          </span>
        </h1>

        <div className="hero-horizon" data-wave-anchor aria-hidden>
          <span className="hero-mobile-divider" />
        </div>

        <p className="hero-desc hero-reveal" style={{ "--d": "260ms" } as React.CSSProperties}>
          {data.description}
        </p>

        <div className="hero-btns hero-reveal" style={{ "--d": "360ms" } as React.CSSProperties}>
          {data.ctas.map((cta) => (
            <HeroButton key={cta.id} cta={cta} />
          ))}
        </div>
      </div>

      <div className="hero-mobile-scroll hero-reveal" style={{ "--d": "460ms" } as React.CSSProperties} aria-hidden>
        <span className="hero-mobile-scroll-label">Scroll</span>
        <span className="hero-mobile-scroll-track">
          <span className="hero-mobile-scroll-dot" />
        </span>
      </div>
    </section>
  );
}

function HeroButton({ cta }: { cta: HeroCTA }) {
  const Icon = useMemo(() => getIcon(cta.icon), [cta.icon]);
  const className = cta.variant === "primary" ? "btn-gh" : "btn-li";

  return (
    <a
      href={cta.url}
      {...(cta.external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={className}>
      {Icon && <Icon />}
      {cta.label}
    </a>
  );
}
