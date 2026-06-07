"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import type { IconType } from "react-icons";
import { HiX } from "react-icons/hi";
import { getIcon, ICON_NAMES } from "@/lib/icon-registry";
import { PANEL_GROUPS, PANELS, panelHref } from "@/lib/admin/panels";
import { useDashboardNav } from "@/lib/admin/dashboard-nav";

const ExternalIcon = getIcon("HiOutlineArrowTopRightOnSquare");
const CloseIcon: IconType | null = getIcon("HiOutlineX");
const FallbackIcon: IconType | null = getIcon(ICON_NAMES[0]);

function NavIcon({ name }: { name: string }) {
  const Icon = getIcon(name) ?? FallbackIcon;
  return Icon ? <Icon /> : null;
}

export function Sidebar() {
  const pathname = usePathname();
  const { isOpen, setIsOpen } = useDashboardNav();

  const grouped = useMemo(() => {
    return PANEL_GROUPS.map((group) => ({
      ...group,
      items: PANELS.filter((p) => p.group === group.id),
    }));
  }, []);

  return (
    <aside
      id="dashboard-sidebar"
      className={`dashboard-sidebar${isOpen ? " is-open" : ""}`}
    >
      <div className="dashboard-sidebar-head">
        <Link href="/dashboard" className="dashboard-brand">
          <span className="dashboard-brand-mark">S</span>
          <span className="dashboard-brand-text">
            <span className="dashboard-brand-name">SAYED</span>
            <span className="dashboard-brand-sub">Admin</span>
          </span>
        </Link>
        <button
          type="button"
          className="dashboard-sidebar-close"
          onClick={() => setIsOpen(false)}
          aria-label="Close navigation"
        >
          {CloseIcon ? <CloseIcon aria-hidden="true" /> : <HiX aria-hidden="true" />}
        </button>
      </div>

      <nav className="dashboard-nav">
        {grouped.map((group) => (
          <div key={group.id} className="dashboard-nav-group">
            <div className="dashboard-nav-label">{group.label}</div>
            <ul className="dashboard-nav-list">
              {group.items.map((panel) => {
                const href = panelHref(panel.slug);
                const active =
                  href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname?.startsWith(href);
                return (
                  <li key={panel.slug}>
                    <Link
                      href={href}
                      className={`dashboard-nav-link${active ? " is-active" : ""}`}
                      aria-current={active ? "page" : undefined}
                    >
                      <span className="dashboard-nav-icon">
                        <NavIcon name={panel.icon} />
                      </span>
                      <span className="dashboard-nav-label-text">{panel.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="dashboard-sidebar-footer">
        <Link
          href="/"
          className="dashboard-nav-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="dashboard-nav-icon">
            {ExternalIcon ? <ExternalIcon /> : null}
          </span>
          <span className="dashboard-nav-label-text">View live site</span>
        </Link>
      </div>
    </aside>
  );
}
