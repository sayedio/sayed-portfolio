"use client";

import { usePathname, useRouter } from "next/navigation";
import { useMemo } from "react";
import Link from "next/link";
import type { IconType } from "react-icons";
import { FiLogOut } from "react-icons/fi";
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
  const router = useRouter();
  const { status, snapshot } = useEditor();
  const { theme } = useTheme();
  const { isOpen, toggle } = useDashboardNav();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/dashboard/login");
    router.refresh();
  };

  const slug = useMemo(() => {
    if (!pathname) return "overview";
    if (pathname === "/dashboard") return "overview";
    const seg = pathname.split("/").filter(Boolean)[1] ?? "overview";
    return seg;
  }, [pathname]);

  const panel = PANEL_BY_SLUG[slug];

  const statusState = status.state;
  const statusTone =
    statusState === "saving"
      ? "is-saving"
      : statusState === "saved"
        ? "is-saved"
        : statusState === "error"
          ? "is-error"
          : "is-idle";

  // The pill text is split into a primary label (e.g. "Saved", "Saving…")
  // and an optional suffix (e.g. the save timestamp). On narrow
  // screens CSS hides the suffix so the pill never has to wrap.
  const statusPrimary =
    statusState === "saving"
      ? "Saving…"
      : statusState === "saved"
        ? "Saved"
        : statusState === "error"
          ? "Error"
          : "Ready";
  const statusSuffix =
    statusState === "saved"
      ? formatTime(status.at)
      : statusState === "error"
        ? status.message
        : null;

  return (
    <header className="dashboard-topbar">
      <button
        type="button"
        className="dashboard-burger"
        onClick={toggle}
        aria-label="Open navigation"
        aria-expanded={isOpen}
        aria-controls="dashboard-sidebar"
      >
        {MenuIcon ? <MenuIcon aria-hidden="true" /> : null}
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
          <span className="dashboard-save-pill-primary">{statusPrimary}</span>
          {statusSuffix ? (
            <span className="dashboard-save-pill-suffix">{statusSuffix}</span>
          ) : null}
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

        <button
          type="button"
          onClick={handleLogout}
          className="dashboard-icon-btn"
          aria-label="Sign out"
          title="Sign out"
        >
          <FiLogOut />
        </button>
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
