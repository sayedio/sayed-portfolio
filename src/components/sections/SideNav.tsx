"use client";

 
// The icon registry in this file is a module-level Map. The looked-up
// component reference is stable across renders, but the React 19
// static-components rule cannot statically verify this and therefore flags
// any function that returns a component during render. The pattern below is
// the established convention for icon libraries.

import { useMemo } from "react";
import { getIcon } from "@/lib/icon-registry";
import { getSideNav } from "@/lib/data";
import type { SideNavItem } from "@/types";

export default function SideNav() {
  const data = getSideNav();

  return (
    <nav className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-start gap-12 font-label text-xs tracking-widest uppercase">
      {data.items.map((item) => (
        <SideNavLink key={item.id} item={item} />
      ))}

      {data.showStatus && (
        <div className="mt-8 flex flex-col items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_#34d399]"></div>
          <span className="vertical-text text-[10px] text-[var(--color-on-surface-variant)] font-medium">
            {data.statusText}
          </span>
        </div>
      )}
    </nav>
  );
}

function SideNavLink({ item }: { item: SideNavItem }) {
  const Icon = useMemo(() => getIcon(item.icon), [item.icon]);
  const baseClasses =
    "hover:text-[var(--color-primary)] hover:translate-x-1 transition-all flex flex-col items-center gap-2";

  if (item.isActive) {
    return (
      <a
        href={item.href}
        className={`${baseClasses} text-[var(--color-secondary)] font-black`}
      >
        {Icon && <Icon className="text-xl" />}
        <span className="vertical-text">{item.label}</span>
      </a>
    );
  }

  return (
    <a
      href={item.href}
      className={`${baseClasses} text-[var(--color-on-surface-variant)]/40`}
    >
      {Icon && <Icon className="text-xl" />}
      <span className="vertical-text">{item.label}</span>
    </a>
  );
}
