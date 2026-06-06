"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/lib/ThemeContext";
import { BsSun, BsMoon } from "react-icons/bs";
import { HiOutlineMenuAlt4, HiX } from "react-icons/hi";
import { getHeader } from "@/lib/data";
import type { NavItem } from "@/types";

export default function Header() {
  const data = getHeader();
  const { theme, toggleTheme } = useTheme();

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(
    data.navItems[0]?.id ?? "home",
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const ids = data.navItems.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [data.navItems]);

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

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (typeof document === "undefined") return;
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 md:left-1/2 md:-translate-x-1/2 md:right-auto md:top-0 z-50 flex items-center justify-between md:justify-start gap-4 md:gap-8 md:rounded-full mt-0 md:mt-6 px-4 sm:px-6 py-3 md:py-2 border-b md:border border-white/10 transition-all duration-300 ${
          scrolled
            ? "glass-panel shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-[var(--color-surface)]/80 backdrop-blur-xl"
            : "bg-[var(--color-surface-container)]/80 md:bg-[var(--color-surface-container)]/40 backdrop-blur-md md:backdrop-blur-none"
        }`}
      >
        <a
          href={data.navItems[0]?.href ?? "#"}
          className="font-headline font-extrabold text-lg sm:text-xl tracking-tight text-[var(--color-on-surface)]"
        >
          {data.logo}
        </a>

        <nav className="hidden md:flex items-center gap-4 lg:gap-6 font-body tracking-tight text-xs font-medium uppercase">
          {data.navItems.map((item) => (
            <NavLink
              key={item.id}
              item={item}
              isActive={activeSection === item.id}
              onNavigate={handleNavClick}
            />
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={toggleTheme}
            className={`${
              theme === "dark"
                ? "text-[var(--color-primary)]"
                : "text-[var(--color-secondary)]"
            } hover:scale-110 transition-transform p-1`}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <BsSun className="text-lg sm:text-xl" />
            ) : (
              <BsMoon className="text-lg sm:text-xl" />
            )}
          </button>

          <a
            href={data.cta.url}
            className="hidden sm:block bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] text-[var(--color-on-primary-fixed)] px-4 md:px-5 py-1.5 rounded-full text-[10px] md:text-xs font-bold hover:scale-105 active:scale-95 transition-transform"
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
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          mobileMenuOpen ? "visible" : "invisible"
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
            mobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileMenuOpen(false)}
        />

        <div
          className={`absolute top-0 right-0 h-full w-[280px] sm:w-[320px] bg-[var(--color-surface)] border-l border-white/10 transition-transform duration-300 ease-out ${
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

          <nav className="p-6">
            <ul className="space-y-2">
              {data.navItems.map((item, index) => (
                <li
                  key={item.id}
                  style={{
                    animation: mobileMenuOpen
                      ? `slideInRight 0.3s ease forwards`
                      : "none",
                    animationDelay: `${index * 0.05}s`,
                    opacity: 0,
                  }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`block py-3 px-4 rounded-lg font-body text-base transition-all duration-200 ${
                      activeSection === item.id
                        ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)] font-medium"
                        : "text-[var(--color-on-surface-variant)] hover:bg-white/5 hover:text-[var(--color-on-surface)]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/10">
            <a
              href={data.cta.url}
              className="block w-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] text-[var(--color-on-primary-fixed)] px-6 py-3 rounded-xl text-sm font-bold text-center hover:scale-[1.02] active:scale-[0.98] transition-transform"
            >
              Download {data.cta.label}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

function NavLink({
  item,
  isActive,
  onNavigate,
}: {
  item: NavItem;
  isActive: boolean;
  onNavigate: (href: string) => void;
}) {
  return (
    <a
      href={item.href}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(item.href);
      }}
      className={`transition-all duration-300 px-2 py-1 rounded ${
        isActive
          ? "text-[var(--color-secondary)] font-semibold"
          : "text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)]"
      }`}
    >
      {item.label}
    </a>
  );
}
