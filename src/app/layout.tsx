import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/ThemeContext";
import { getSite } from "@/lib/data";
import LoadingScreen from "@/components/LoadingScreen";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    metadataBase: new URL(site.url),
    title: site.title,
    description: site.description,
    openGraph: {
      title: site.title,
      description: site.description,
      url: site.url,
      ...(site.ogImage ? { images: [{ url: site.ogImage }] } : {}),
    },
    authors: [{ name: site.author.name }],
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const site = await getSite();
  // The active theme is what the dashboard saved last. Falls back to
  // `default` if the data file somehow has an empty value.
  const initialTheme = site.theme.active || site.theme.default;
  const htmlClass = initialTheme === "nebula" ? "" : `theme-${initialTheme}`;

  const waveOpacity = site.visuals?.waveOpacity ?? 1.5;
  const railLineOpacity = site.visuals?.railLineOpacity ?? 0.7;
  const railLineColor = site.visuals?.railLineColor?.trim() || "";
  const railLineWidth = site.visuals?.railLineWidth ?? 1;
  const hrLineOpacity = site.visuals?.hrLineOpacity ?? 1;
  const hrLineColor = site.visuals?.hrLineColor?.trim() || "";
  const hrLineWidth = site.visuals?.hrLineWidth ?? 1;

  const htmlStyle = {
    "--wave-opacity": String(waveOpacity),
    "--frame-line-opacity": String(railLineOpacity),
    "--frame-line-width": `${railLineWidth}px`,
    "--hr-line-opacity": String(hrLineOpacity),
    "--hr-line-width": `${hrLineWidth}px`,
    ...(railLineColor ? { "--frame-line-custom": railLineColor } : {}),
    ...(hrLineColor ? { "--hr-line-custom": hrLineColor } : {}),
  } as React.CSSProperties;

  return (
    <html
      lang="en"
      className={`${htmlClass} ${inter.variable} ${spaceGrotesk.variable}`.trim()}
      style={htmlStyle}
      suppressHydrationWarning
    >
      <body className="font-body antialiased">
        <ThemeProvider defaultTheme={initialTheme}>
          <LoadingScreen shortName={site.shortName} />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
