import type { Metadata, Viewport } from "next";
import { EditorProvider } from "@/lib/admin/editor";
import { loadSnapshot } from "@/lib/admin/queries";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import "./dashboard.css";

export const metadata: Metadata = {
  title: "Dashboard · Sayed",
  description: "Admin dashboard for editing portfolio content",
  robots: { index: false, follow: false },
};

// Explicit viewport config for the dashboard. We keep the default
// `width=device-width, initial-scale=1` (Next.js sets this when not
// overridden) plus `viewport-fit=cover` so the safe-area insets
// reported by `env(safe-area-inset-*)` are correct on iPhones with
// a notch / Dynamic Island / home indicator. We deliberately keep
// `userScalable: true` and the default minimum/maximum scale so the
// dashboard remains accessible (WCAG 1.4.4 Resize text).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0f" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
};

// The client keeps its own snapshot and updates it after every save
// (see `acceptSave` in @/lib/admin/editor). Keeping the layout cached means
// a server-action response no longer triggers a full layout re-render on
// the server, which was making the dashboard feel like it was reloading
// and propagating to other tabs of the same URL.
export const revalidate = false;

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const snapshot = await loadSnapshot();
  return (
    <EditorProvider initial={snapshot}>
      <DashboardShell>{children}</DashboardShell>
    </EditorProvider>
  );
}
