"use client";

 
// The icon registry in this file is a module-level Map. The looked-up
// component reference is stable across renders, but the React 19
// static-components rule cannot statically verify this and therefore flags
// any function that returns a component during render. The pattern below is
// the established convention for icon libraries.

import { useMemo } from "react";
import ParticleWave from "@/components/ParticleWave";
import { getIcon } from "@/lib/icon-registry";
import { getHero } from "@/lib/data";
import type { HeroCTA } from "@/types";
import "./Hero.css";

export default function Hero() {
  const data = getHero();

  return (
    <section
      className="sticky top-0 min-h-screen flex flex-col justify-center items-center px-4 sm:px-8 lg:px-24 overflow-hidden bg-[var(--color-surface)] z-0 w-full"
      id="home"
    >
      <div className="absolute inset-0 overflow-hidden z-0">
        <ParticleWave />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[clamp(300px,70vw,800px)] h-[clamp(300px,70vw,800px)] bg-[var(--color-primary)]/5 rounded-full blur-[150px]"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-[1024px] mx-auto px-4 w-full">
        <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-4 sm:mb-6">
          <span className="block">{data.headline}</span>
          <span className="block mt-1 hero-gradient-text">
            {data.highlight}
          </span>
        </h1>

        <p className="font-body text-[var(--color-on-surface-variant)] text-sm sm:text-base md:text-lg max-w-md sm:max-w-lg leading-relaxed mb-8 sm:mb-10">
          {data.description}
        </p>

        <div className="hero-btns" data-reveal>
          {data.ctas.map((cta) => (
            <HeroButton key={cta.id} cta={cta} />
          ))}
        </div>
      </div>
    </section>
  );
}

function HeroButton({ cta }: { cta: HeroCTA }) {
  const Icon = useMemo(() => getIcon(cta.icon), [cta.icon]);
  const className =
    cta.variant === "primary" ? "btn-gh" : "btn-li";

  return (
    <a
      href={cta.url}
      {...(cta.external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={className}
    >
      {Icon && <Icon />}
      {cta.label}
    </a>
  );
}
