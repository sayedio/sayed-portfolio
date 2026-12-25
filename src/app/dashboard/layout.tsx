import type { Metadata, Viewport } from "next";
import { getSessionUser } from "@/lib/auth";
import { EditorProvider } from "@/lib/admin/editor";
import { loadSnapshot } from "@/lib/admin/queries";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import "./dashboard.css";

export const metadata: Metadata = {
  title: "Dashboard · Sayed",
  description: "Admin dashboard for editing portfolio content",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0f" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
};

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();
  if (!user) {
    return <>{children}</>;
  }

  const snapshot = await loadSnapshot();
  return (
    <EditorProvider initial={snapshot}>
      <DashboardShell>{children}</DashboardShell>
    </EditorProvider>
  );
}
