"use client";

import { useTheme } from "@/lib/ThemeContext";
import type { FooterData } from "@/types";

export default function Footer({ data }: { data: FooterData }) {
  const { theme } = useTheme();

  const year = new Date().getFullYear();
  const copyright = data.copyrightTemplate.replace("{year}", String(year));

  return (
    <footer
      className={`border-t border-white/5 py-8 sm:py-12 px-4 sm:px-8 ${
        theme === "dark" ? "bg-[#0a0e16]" : "bg-white"
      }`}
    >
      <div className="w-full max-w-[1024px] mx-auto flex flex-col gap-6 sm:gap-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="font-headline font-bold text-lg sm:text-xl text-[var(--color-on-surface)]">
            {data.brand}
          </div>
          <div className="flex gap-6 sm:gap-8">
            {data.links.map((link) => (
              <a
                key={link.id}
                className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] text-xs sm:text-sm transition-colors"
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="text-center">
          <p className="font-body text-xs sm:text-sm text-[var(--color-on-surface-variant)]">
            {copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
