"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

/** Breakpoint (px) at which the dashboard switches to the mobile drawer. */
export const DASHBOARD_NAV_BREAKPOINT = 900;

interface DashboardNavContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  toggle: () => void;
}

const DashboardNavContext = createContext<DashboardNavContextValue | null>(
  null,
);

export function DashboardNavProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  // Close the drawer whenever the route changes - a click on a nav
  // link should land the user on the new page with the drawer gone.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setIsOpen(false);
  }

  // If the viewport grows past the mobile breakpoint while the drawer
  // is open, close it - the fixed sidebar takes over at that width.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleResize = () => {
      if (window.innerWidth >= DASHBOARD_NAV_BREAKPOINT) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Escape closes the mobile drawer. The drawer is the only overlay that
  // owns the Escape key in the dashboard - modals (ConfirmDialog) handle
  // their own dismissal and stop propagation, so this listener only fires
  // for plain key presses on the document while the drawer is open.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen]);

  // Lock body scroll while the drawer is open so the page behind it
  // doesn't scroll on touch devices.
  useEffect(() => {
    if (typeof document === "undefined") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = isOpen ? "hidden" : previous;
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  const toggle = useCallback(() => setIsOpen((v) => !v), []);

  return (
    <DashboardNavContext.Provider value={{ isOpen, setIsOpen, toggle }}>
      {children}
    </DashboardNavContext.Provider>
  );
}

export function useDashboardNav(): DashboardNavContextValue {
  const ctx = useContext(DashboardNavContext);
  if (!ctx) {
    throw new Error(
      "useDashboardNav must be used within a DashboardNavProvider",
    );
  }
  return ctx;
}
