"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HiOutlineMenuAlt4, HiX } from "react-icons/hi";
import type { HeaderData, NavItem } from "@/types";

/** External links (e.g. the Google Drive resume) open in a new tab. */
function externalProps(url: string) {
  return /^https?:\/\//i.test(url)
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
}

export default function Header({ data }: { data: HeaderData }) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(
    data.navItems[0]?.id ?? "home",
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const computeScrollState = () => {
      rafRef.current = null;
      const nextScrolled = window.scrollY > 80;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      if (pathname !== "/") return;

      if (window.scrollY < 100) {
        const firstId = data.navItems[0]?.id ?? "home";
        setActiveSection((prev) => (prev === firstId ? prev : firstId));
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        const lastId = data.navItems[data.navItems.length - 1]?.id;
        if (lastId) {
          setActiveSection((prev) => (prev === lastId ? prev : lastId));
          return;
        }
      }

      const triggerY = window.innerHeight * 0.36;
      let current = data.navItems[0]?.id ?? "home";
      for (const item of data.navItems) {
        // Every item's `id` matches its landing-page section id (including `work` & `lab`)
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = item.id;
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const handleScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(computeScrollState);
    };

    computeScrollState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [data.navItems, pathname]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (item: NavItem) => {
    setMobileMenuOpen(false);
    if (item.id === "home") {
      if (pathname === "/") {
        setActiveSection("home");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        router.push("/");
      }
      return;
    }
    if (item.href.startsWith("#")) {
      if (pathname === "/") {
        setActiveSection(item.id);
        const element = document.querySelector(item.href);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        router.push(`/${item.href}`);
      }
      return;
    }
    router.push(item.href);
  };

  const isItemActive = (item: NavItem) => {
    if (pathname === "/") {
      return activeSection === item.id;
    }
    if (!item.href.startsWith("#")) {
      return pathname === item.href || pathname.startsWith(`${item.href}/`);
    }
    return false;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 md:left-1/2 md:-translate-x-1/2 md:right-auto md:top-0 z-50 flex items-center justify-between md:justify-start gap-4 md:gap-6 md:rounded-full mt-0 md:mt-5 px-4 sm:px-5 py-2.5 md:py-2 border-b md:border backdrop-blur-xl transition-[background-color,box-shadow] duration-300 ease-out ${
          scrolled
            ? "shadow-[0_16px_40px_rgba(0,0,0,0.45)] bg-[var(--color-surface)]/88"
            : "shadow-none bg-[var(--color-surface-container)]/60"
        }`}
        style={{ borderColor: "var(--header-border)" }}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-headline font-extrabold text-base tracking-[0.14em] text-[var(--color-on-surface)] shrink-0 pl-1"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <defs>
              <linearGradient id="header-brand-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="var(--color-primary)" />
                <stop offset="100%" stopColor="var(--color-secondary)" />
              </linearGradient>
            </defs>
            <path
              d="M17.5 6.5C17.5 4.8 15.6 3.75 12.2 3.75C8.6 3.75 6.5 5.25 6.5 7.4C6.5 9.85 8.9 10.75 12.4 11.45C15.9 12.15 18 13.15 18 16.05C18 18.65 15.5 20.25 11.7 20.25C8.2 20.25 6 18.9 5.75 16.75"
              stroke="url(#header-brand-grad)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="18.25" cy="6.25" r="1.65" fill="var(--color-secondary)" />
          </svg>
          <span>{data.logo}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 font-body tracking-tight text-[11px] font-medium uppercase whitespace-nowrap">
          {data.navItems.map((item) => {
            const isActive = isItemActive(item);
            const href =
              item.id === "home"
                ? "/"
                : item.href.startsWith("#")
                  ? `/${item.href}`
                  : item.href;
            return (
              <Link
                key={item.id}
                href={href}
                onClick={(e) => {
                  if (item.href.startsWith("#") && pathname === "/") {
                    e.preventDefault();
                    handleNavClick(item);
                  }
                }}
                className={`px-3.5 py-1.5 rounded-full transition-colors duration-200 ${
                  isActive
                    ? "bg-[var(--color-primary)]/16 text-[var(--color-primary)] font-semibold"
                    : "text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] hover:bg-white/[0.04]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={data.cta.url}
            {...externalProps(data.cta.url)}
            className="hidden sm:inline-flex items-center bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] text-[var(--color-on-primary-fixed)] px-4 py-1.5 rounded-full text-[11px] font-bold hover:opacity-95 active:scale-95 transition-[opacity,transform] duration-150 whitespace-nowrap"
          >
            {data.cta.label}
          </a>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-1 text-[var(--color-on-surface)]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <HiX className="text-2xl" />
            ) : (
              <HiOutlineMenuAlt4 className="text-2xl" />
            )}
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] md:hidden transition-opacity duration-200 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />

        <div
          className={`absolute top-0 right-0 h-full w-[280px] sm:w-[320px] bg-[var(--color-surface)] border-l border-white/10 transition-transform duration-200 ease-out ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <span className="font-headline font-bold text-lg">
              {data.mobileMenuTitle}
            </span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-1 text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)]"
            >
              <HiX className="text-2xl" />
            </button>
          </div>

          <nav className="p-6 overflow-y-auto max-h-[calc(100vh-160px)]">
            <ul className="space-y-1.5">
              {data.navItems.map((item) => {
                const isActive = isItemActive(item);
                const href =
                  item.id === "home"
                    ? "/"
                    : item.href.startsWith("#")
                      ? `/${item.href}`
                      : item.href;
                return (
                  <li key={item.id}>
                    <Link
                      href={href}
                      onClick={(e) => {
                        if (item.href.startsWith("#") && pathname === "/") {
                          e.preventDefault();
                          handleNavClick(item);
                        } else {
                          setMobileMenuOpen(false);
                        }
                      }}
                      className={`block py-2.5 px-4 rounded-lg font-body text-sm transition-colors duration-150 ${
                        isActive
                          ? "bg-[var(--color-primary)]/14 text-[var(--color-primary)] font-semibold"
                          : "text-[var(--color-on-surface-variant)] hover:bg-white/5 hover:text-[var(--color-on-surface)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/10">
            <a
              href={data.cta.url}
              {...externalProps(data.cta.url)}
              className="block w-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] text-[var(--color-on-primary-fixed)] px-6 py-3 rounded-xl text-sm font-bold text-center"
            >
              {data.cta.label}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
