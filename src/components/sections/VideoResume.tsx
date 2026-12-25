"use client";

import { useEffect, useState } from "react";
import { FiPause, FiPlay, FiRotateCcw } from "react-icons/fi";
import SectionHeader from "@/components/ui/SectionHeader";
import type { VideoResumeData } from "@/types";

const SLIDES = [
  {
    durationSec: 18,
    tag: "01 · DESIGNATION",
    headline: "Sayed Sheikh",
    sub: "Full-Stack Developer & AI/ML Enthusiast · Dhaka, Bangladesh",
    detail:
      "BSc in Computer Science & Engineering at Daffodil International University (DIU). Building fast, practical products with Next.js, TypeScript, Node.js, and PostgreSQL.",
  },
  {
    durationSec: 28,
    tag: "02 · MY JOURNEY (2025 - PRESENT)",
    headline: "From First Code to Shipping Full-Stack Apps",
    sub: "Started coding in 2025 · Best Student Black Belt (Programming Hero Batch 11)",
    detail:
      "Interned at DIU CSE TECH Lab, worked as a Web Developer (Feb 2026 - Sep 2026), and now build as a Junior Web Developer (Oct 2026 - Present) shipping Spectra, AinPath, Crux, and ArcLane.",
  },
  {
    durationSec: 24,
    tag: "03 · LEARNED & NEXT",
    headline: "Clean Systems, Databases & Applied ML",
    sub: "React · Next.js · Express · Neon PostgreSQL · MongoDB · Docker",
    detail:
      "Learned end-to-end architecture, role-based auth, Stripe billing, OCR/PDF pipelines, and UI craft. Next, I am going deeper into distributed backends, system design, and applied machine learning.",
  },
];

const TOTAL_SEC = SLIDES.reduce((acc, s) => acc + s.durationSec, 0);

export default function VideoResume({ data }: { data?: VideoResumeData }) {
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 0.25 >= TOTAL_SEC) {
          setPlaying(false);
          return TOTAL_SEC;
        }
        return prev + 0.25;
      });
    }, 250);
    return () => window.clearInterval(id);
  }, [playing]);

  let acc = 0;
  let activeIndex = 0;
  for (let i = 0; i < SLIDES.length; i++) {
    acc += SLIDES[i].durationSec;
    if (elapsed <= acc) {
      activeIndex = i;
      break;
    }
    activeIndex = SLIDES.length - 1;
  }

  const slide = SLIDES[activeIndex];
  const progressPct = Math.min(100, (elapsed / TOTAL_SEC) * 100);
  const formatTime = (sec: number) => {
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${String(rem).padStart(2, "0")}`;
  };

  const togglePlay = () => {
    if (elapsed >= TOTAL_SEC) setElapsed(0);
    setPlaying((p) => !p);
  };

  const restart = () => {
    setElapsed(0);
    setPlaying(true);
  };

  return (
    <section className="flex flex-col py-8 sm:py-12" id="video-resume">
      <SectionHeader pill={data?.pill ?? "Video Resume"}>
        <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--color-on-surface)]">
          {data?.heading ?? "2-Minute Intro"}
        </h2>
      </SectionHeader>

      <div className="max-w-[1024px] w-full mx-auto px-10 sm:px-12 md:px-14">
        <div className="w-full rounded-2xl border border-[var(--color-outline-variant)]/50 bg-[#050811] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          {data?.embedUrl ? (
            <div className="relative w-full aspect-video bg-black">
              <iframe
                src={data.embedUrl}
                title="Sayed Sheikh Video Resume"
                className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="relative w-full aspect-video flex flex-col justify-between p-6 sm:p-10 md:p-14 bg-gradient-to-br from-[#0a0e1a] via-[#060913] to-[#04070e]">
              <div className="flex items-center justify-between gap-4">
                <span className="px-3 py-1 rounded-full border border-[var(--color-primary)]/40 bg-[var(--color-primary)]/10 text-[11px] font-mono tracking-widest text-[var(--color-primary)]">
                  {slide.tag}
                </span>
                <span className="text-xs font-mono text-[var(--color-on-surface-variant)]">
                  {formatTime(elapsed)} / {formatTime(TOTAL_SEC)}
                </span>
              </div>

              <div className="my-auto py-4 max-w-3xl">
                <h3 className="font-headline text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-3">
                  {slide.headline}
                </h3>
                <p className="text-sm sm:text-base font-medium text-[var(--color-secondary)] mb-3">
                  {slide.sub}
                </p>
                <p className="text-xs sm:text-sm md:text-base text-[var(--color-on-surface-variant)] leading-relaxed">
                  {slide.detail}
                </p>
              </div>

              <div className="space-y-3">
                <div
                  className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden cursor-pointer"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                    setElapsed(ratio * TOTAL_SEC);
                  }}
                >
                  <div
                    className="h-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] transition-[width] duration-200"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={togglePlay}
                      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] text-[#050811] text-xs font-bold cursor-pointer hover:opacity-95"
                    >
                      {playing ? <FiPause /> : <FiPlay />}
                      <span>{playing ? "Pause" : elapsed > 0 && elapsed < TOTAL_SEC ? "Resume" : "Play Intro"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={restart}
                      aria-label="Restart intro"
                      className="p-2 rounded-full border border-white/15 text-[var(--color-on-surface-variant)] hover:text-white cursor-pointer"
                    >
                      <FiRotateCcw className="text-xs" />
                    </button>
                  </div>

                  <div className="hidden sm:flex items-center gap-2">
                    {SLIDES.map((s, idx) => (
                      <button
                        key={s.tag}
                        type="button"
                        onClick={() => {
                          const offset = SLIDES.slice(0, idx).reduce((a, b) => a + b.durationSec, 0);
                          setElapsed(offset);
                          setPlaying(true);
                        }}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-mono cursor-pointer transition-colors ${
                          idx === activeIndex
                            ? "bg-white/10 text-white"
                            : "text-[var(--color-on-surface-variant)] hover:text-white"
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
