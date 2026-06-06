"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/lib/ThemeContext";

type AnimationPhase = "text" | "reveal" | "done";

const REVEAL_AFTER_MS = 1500;
const HIDE_AFTER_MS = 3500;
const BLOCK_COUNT = 10;
const LETTERS_PER_BLOCK = 1;

interface LoadingScreenProps {
  shortName: string;
}

export default function LoadingScreen({ shortName }: LoadingScreenProps) {
  const [animationPhase, setAnimationPhase] = useState<AnimationPhase>("text");
  const { theme } = useTheme();

  useEffect(() => {
    const revealTimer = window.setTimeout(
      () => setAnimationPhase("reveal"),
      REVEAL_AFTER_MS,
    );
    const doneTimer = window.setTimeout(
      () => setAnimationPhase("done"),
      HIDE_AFTER_MS,
    );
    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (animationPhase === "done") return null;

  const blockColor = theme === "dark" ? "#00091f" : "#e0e0e0";
  const letters = shortName.split("");

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 99999,
        overflow: "hidden",
        pointerEvents: animationPhase === "reveal" ? "none" : "auto",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 10,
          display: "flex",
          margin: 0,
          padding: 0,
        }}
      >
        {Array.from({ length: BLOCK_COUNT }).map((_, i) => (
          <div
            key={i}
            style={{
              width: `calc(100% / ${BLOCK_COUNT} + 1px)`,
              marginLeft: i === 0 ? 0 : "-1px",
              height: "100%",
              backgroundColor: blockColor,
              borderRight:
                i < BLOCK_COUNT - 1
                  ? `1px solid ${theme === "dark" ? "rgba(125,211,252,0.04)" : "rgba(0,0,0,0.06)"}`
                  : "none",
              animation:
                animationPhase === "reveal"
                  ? `blockSlideDown 1s cubic-bezier(0.65, 0, 0.35, 1) forwards`
                  : "none",
              animationDelay:
                animationPhase === "reveal" ? `${i * 0.1}s` : "0s",
              flexShrink: 0,
            }}
          />
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 20,
          opacity: animationPhase === "reveal" ? 0 : 1,
          transition:
            animationPhase === "reveal" ? "opacity 1s ease-out 0.3s" : "none",
        }}
      >
        <div style={{ overflow: "hidden" }}>
          <h1 className="font-headline text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter">
            {letters.map((letter, i) => (
              <span
                key={`${letter}-${i}`}
                className={`inline-block animate-slide-up-${Math.min(i + 1, LETTERS_PER_BLOCK * 9)}`}
              >
                {letter}
              </span>
            ))}
          </h1>
        </div>
      </div>
    </div>
  );
}
