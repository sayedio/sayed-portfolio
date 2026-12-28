"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type AnimationPhase = "cover" | "text" | "reveal" | "done";

const INITIAL_REVEAL_MS = 320;
const INITIAL_HIDE_MS = 1180;
const COVER_DURATION_S = 0.22;
const COVER_STAGGER_S = 0.014;
const COVER_MS = 340; // 0.22s + 9 * 0.014s = 346ms
const ROUTE_REVEAL_MS = 40; // Reveal right after new route paints behind curtain
const ROUTE_HIDE_MS = 820;
const BLOCK_COUNT = 10;
const LETTERS_PER_BLOCK = 1;

interface LoadingScreenProps {
  shortName: string;
}

export default function LoadingScreen({ shortName }: LoadingScreenProps) {
  const pathname = usePathname();
  const router = useRouter();
  const isFirstRun = useRef(true);
  const navigatingRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const [runKey, setRunKey] = useState(0);
  const [animationPhase, setAnimationPhase] = useState<AnimationPhase>(() =>
    pathname?.startsWith("/dashboard") ? "done" : "text",
  );

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  // Initial load & post-navigation reveal
  useEffect(() => {
    if (pathname?.startsWith("/dashboard")) {
      clearAllTimers();
      navigatingRef.current = false;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAnimationPhase("done");
      return;
    }

    const first = isFirstRun.current;
    isFirstRun.current = false;

    if (first) {
      clearAllTimers();
      const revealTimer = window.setTimeout(
        () => setAnimationPhase("reveal"),
        INITIAL_REVEAL_MS,
      );
      const doneTimer = window.setTimeout(
        () => setAnimationPhase("done"),
        INITIAL_HIDE_MS,
      );
      timersRef.current = [revealTimer, doneTimer];
      return clearAllTimers;
    }

    // Route changed: new content is ready behind the curtain, reveal smoothly
    if (navigatingRef.current) {
      navigatingRef.current = false;
      clearAllTimers();
      setAnimationPhase("text");
      const rafId = window.requestAnimationFrame(() => {
        const revealTimer = window.setTimeout(
          () => setAnimationPhase("reveal"),
          ROUTE_REVEAL_MS,
        );
        const doneTimer = window.setTimeout(
          () => setAnimationPhase("done"),
          ROUTE_HIDE_MS,
        );
        timersRef.current = [revealTimer, doneTimer];
      });
      return () => {
        window.cancelAnimationFrame(rafId);
        clearAllTimers();
      };
    }
  }, [pathname]);

  // Intercept internal link clicks to cover the current view BEFORE navigating
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;
      if (
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;

      const nextPath = url.pathname;
      if (nextPath.startsWith("/dashboard")) return;

      // Same page hash navigation should not trigger the curtain
      if (nextPath === pathname && url.search === window.location.search) {
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      if (navigatingRef.current) return;
      navigatingRef.current = true;
      clearAllTimers();
      setRunKey((k) => k + 1);
      setAnimationPhase("cover");

      const targetHref = `${url.pathname}${url.search}${url.hash}`;
      // Start fetching the next route immediately while the curtain rises
      router.prefetch(targetHref);

      const pushTimer = window.setTimeout(() => {
        router.push(targetHref);
      }, COVER_MS);

      // Safety fallback in case navigation resolves without triggering pathname change
      const fallbackDone = window.setTimeout(() => {
        if (navigatingRef.current) {
          navigatingRef.current = false;
          setAnimationPhase("done");
        }
      }, 4000);

      timersRef.current = [pushTimer, fallbackDone];
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [pathname, router]);

  if (animationPhase === "done") return null;

  const dismiss = () => {
    clearAllTimers();
    navigatingRef.current = false;
    setAnimationPhase("done");
  };

  const blockColor =
    "color-mix(in srgb, var(--color-background) 95%, var(--color-on-surface))";

  const blockBorderColor =
    "color-mix(in srgb, var(--color-outline-variant) 20%, transparent)";
  const letters = shortName.split("");

  return (
    <div
      key={runKey}
      role="button"
      tabIndex={-1}
      aria-label="Loading, click to dismiss"
      onClick={dismiss}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") dismiss();
      }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 99999,
        overflow: "hidden",
        pointerEvents: animationPhase === "reveal" ? "none" : "auto",
        cursor: animationPhase === "text" ? "pointer" : "default",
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
        {Array.from({ length: BLOCK_COUNT }).map((_, i) => {
          const animName =
            animationPhase === "cover"
              ? "blockCoverUp"
              : animationPhase === "reveal"
                ? "blockSlideDown"
                : "none";
          const animDuration =
            animationPhase === "cover"
              ? `${COVER_DURATION_S}s`
              : animationPhase === "reveal"
                ? "0.48s"
                : "0s";
          const animDelay =
            animationPhase === "cover"
              ? `${i * COVER_STAGGER_S}s`
              : animationPhase === "reveal"
                ? `${i * 0.028}s`
                : "0s";

          return (
            <div
              key={i}
              style={{
                width: `calc(100% / ${BLOCK_COUNT} + 2px)`,
                marginLeft: i === 0 ? 0 : "-2px",
                height: "100%",
                backgroundColor: blockColor,
                borderRight:
                  i < BLOCK_COUNT - 1 ? `1px solid ${blockBorderColor}` : "none",
                animationName: animName,
                animationDuration: animDuration,
                animationTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                animationFillMode: "forwards",
                animationDelay: animDelay,
                willChange: "transform",
                backfaceVisibility: "hidden",
                transform:
                  animationPhase === "cover"
                    ? "translate3d(0, 100%, 0)"
                    : "translate3d(0, 0, 0)",
                flexShrink: 0,
              }}
            />
          );
        })}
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
            animationPhase === "reveal"
              ? "opacity 0.35s ease-out 0.05s"
              : "opacity 0.25s ease-in",
          willChange: "opacity",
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
