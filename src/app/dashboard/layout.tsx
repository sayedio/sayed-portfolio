import type { Metadata } from "next";
import { EditorProvider } from "@/lib/admin/editor";
import { loadSnapshot } from "@/lib/admin/queries";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import "./dashboard.css";

export const metadata: Metadata = {
  title: "Dashboard · Sayed",
  description: "Admin dashboard for editing portfolio content",
  robots: { index: false, follow: false },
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
