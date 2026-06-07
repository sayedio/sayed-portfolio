"use client";

import type { ReactNode } from "react";
import { DashboardNavProvider, useDashboardNav } from "@/lib/admin/dashboard-nav";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Topbar } from "@/components/dashboard/Topbar";

/**
 * Backdrop rendered behind the mobile drawer. Lives next to the sidebar
 * in the DOM and is hidden on desktop — CSS shows it only when the
 * drawer is open below the mobile breakpoint.
 */
function DashboardBackdrop() {
  const { isOpen, setIsOpen } = useDashboardNav();
  return (
    <div
      className={`dashboard-backdrop${isOpen ? " is-visible" : ""}`}
      onClick={() => setIsOpen(false)}
      aria-hidden={!isOpen}
    />
  );
}

export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <DashboardNavProvider>
      <div className="dashboard-shell">
        <Sidebar />
        <DashboardBackdrop />
        <div className="dashboard-main">
          <Topbar />
          <main className="dashboard-content">{children}</main>
        </div>
      </div>
    </DashboardNavProvider>
  );
}
