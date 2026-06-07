"use client";

import { usePathname } from "next/navigation";
import { useMemo } from "react";
import Link from "next/link";
import type { IconType } from "react-icons";
import { HiX } from "react-icons/hi";
import { useEditor } from "@/lib/admin/editor";
import { PANEL_BY_SLUG } from "@/lib/admin/panels";
import { getIcon } from "@/lib/icon-registry";
import { useTheme } from "@/lib/ThemeContext";
import { useDashboardNav } from "@/lib/admin/dashboard-nav";

const PaletteIcon: IconType | null = getIcon("HiOutlinePaintBrush");
const ExternalIcon: IconType | null = getIcon("HiOutlineArrowTopRightOnSquare");
const MenuIcon: IconType | null = getIcon("HiOutlineMenuAlt4");

function formatTime(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function Topbar() {
  const pathname = usePathname();
  const { status, snapshot } = useEditor();
  const { theme } = useTheme();
  const { isOpen, toggle } = useDashboardNav();

  const slug = useMemo(() => {
    if (!pathname) return "overview";
    if (pathname === "/dashboard") return "overview";
    const seg = pathname.split("/").filter(Boolean)[1] ?? "overview";
    return seg;
  }, [pathname]);

  const panel = PANEL_BY_SLUG[slug];

  const statusLabel =
    status.state === "saving"
      ? "Saving…"
      : status.state === "saved"
        ? `Saved · ${formatTime(status.at)}`
        : status.state === "error"
          ? `Error: ${status.message}`
          : "Ready";

  const statusTone =
    status.state === "saving"
      ? "is-saving"
      : status.state === "saved"
        ? "is-saved"
        : status.state === "error"
          ? "is-error"
          : "is-idle";

  return (
    <header className="dashboard-topbar">
      <button
        type="button"
        className="dashboard-burger"
        onClick={toggle}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls="dashboard-sidebar"
      >
        {isOpen ? <HiX aria-hidden="true" /> : MenuIcon ? <MenuIcon aria-hidden="true" /> : null}
      </button>

      <div className="dashboard-topbar-left">
        <div className="dashboard-topbar-text">
          <div className="dashboard-topbar-eyebrow">
            {panel?.group ? labelForGroup(panel.group) : "Dashboard"}
          </div>
          <h1 className="dashboard-topbar-title">{panel?.label ?? "Dashboard"}</h1>
          {panel?.description ? (
            <p className="dashboard-topbar-sub">{panel.description}</p>
          ) : null}
        </div>
      </div>

      <div className="dashboard-topbar-right">
        <div
          className={`dashboard-save-pill ${statusTone}`}
          role="status"
          aria-live="polite"
        >
          <span className="dashboard-save-dot" />
          <span>{statusLabel}</span>
        </div>

        <Link
          href="/dashboard/theme"
          className="dashboard-icon-btn"
          aria-label="Manage themes"
          title={`Theme: ${theme} · click to manage`}
        >
          {PaletteIcon ? <PaletteIcon /> : null}
        </Link>

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="dashboard-icon-btn"
          aria-label="View live site"
          title={`View live site · ${snapshot.site.name}`}
        >
          {ExternalIcon ? <ExternalIcon /> : null}
        </a>
      </div>
    </header>
  );
}

function labelForGroup(group: string): string {
  switch (group) {
    case "site":
      return "Overview";
    case "content":
      return "Content";
    case "social":
      return "Connections";
    case "system":
      return "System";
    default:
      return "Dashboard";
  }
}
