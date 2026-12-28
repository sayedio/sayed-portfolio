import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/ThemeContext";
import { getThemeDefaultVisuals } from "@/lib/theme-defaults";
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

  const themeDefaults = getThemeDefaultVisuals(initialTheme);
  const waveOpacity = site.visuals?.waveOpacity ?? themeDefaults.waveOpacity;
  const railLineOpacity = site.visuals?.railLineOpacity ?? themeDefaults.railLineOpacity;
  const railLineColor = site.visuals?.railLineColor?.trim() || themeDefaults.railLineColor;
  const railLineWidth = site.visuals?.railLineWidth ?? themeDefaults.railLineWidth ?? 1;
  const hrLineOpacity = site.visuals?.hrLineOpacity ?? themeDefaults.hrLineOpacity ?? 1;
  const hrLineColor = site.visuals?.hrLineColor?.trim() || themeDefaults.hrLineColor || "";
  const hrLineWidth = site.visuals?.hrLineWidth ?? themeDefaults.hrLineWidth ?? 1;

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
