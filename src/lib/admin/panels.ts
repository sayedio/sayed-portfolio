import type { DomainKey } from "@/lib/admin/store";
import type { DashboardSnapshot } from "@/lib/admin/types";

/** Every domain the dashboard can edit, plus the panel it lives in. */
export type PanelGroup = "site" | "content" | "social" | "system";

export interface PanelMeta {
  slug: string;
  label: string;
  description: string;
  group: PanelGroup;
  domain?: DomainKey;
  icon: string;
  /** Path inside `DashboardSnapshot` for the editable slice. */
  slice?: keyof DashboardSnapshot;
}

export const PANELS: PanelMeta[] = [
  {
    slug: "overview",
    label: "Overview",
    description: "At-a-glance summary of your portfolio data",
    group: "site",
    icon: "HiOutlineSquares2X2",
  },
  {
    slug: "site",
    label: "Site Settings",
    description: "Name, title, description, URL, theme defaults",
    group: "site",
    domain: "site",
    slice: "site",
    icon: "HiOutlineGlobeAlt",
  },
  {
    slug: "hero",
    label: "Hero",
    description: "Headline, highlight, description, CTAs",
    group: "content",
    domain: "hero",
    slice: "hero",
    icon: "HiOutlineSparkles",
  },
  {
    slug: "header",
    label: "Header",
    description: "Logo, navigation, resume CTA",
    group: "content",
    domain: "header",
    slice: "header",
    icon: "HiOutlineBars3",
  },
  {
    slug: "side-nav",
    label: "Side Nav",
    description: "Vertical icon rail on the left",
    group: "content",
    domain: "side-nav",
    slice: "sideNav",
    icon: "HiOutlineRectangleStack",
  },
  {
    slug: "socials",
    label: "Social Links",
    description: "Central list used across the site",
    group: "social",
    domain: "social",
    slice: "socials",
    icon: "HiOutlineShare",
  },
  {
    slug: "journey",
    label: "Journey",
    description: "Experience and education tabs",
    group: "content",
    domain: "journey",
    slice: "journey",
    icon: "HiOutlineAcademicCap",
  },
  {
    slug: "work",
    label: "Work / Projects",
    description: "Featured, medium, small project cards",
    group: "content",
    domain: "projects",
    slice: "work",
    icon: "HiOutlineBriefcase",
  },
  {
    slug: "about",
    label: "About",
    description: "Bio, buttons, GitHub activity, stats",
    group: "content",
    domain: "about",
    slice: "about",
    icon: "HiOutlineUser",
  },
  {
    slug: "tech-stack",
    label: "Tech Stack",
    description: "Technologies and the rows they're arranged in",
    group: "content",
    domain: "tech-stack",
    slice: "techStack",
    icon: "HiOutlineCpuChip",
  },
  {
    slug: "blog",
    label: "Blog / Lab",
    description: "Cover cards shown in the lab section",
    group: "content",
    domain: "blog",
    slice: "lab",
    icon: "HiOutlinePencilSquare",
  },
  {
    slug: "contact",
    label: "Contact",
    description: "Form labels, info cards, socials",
    group: "content",
    domain: "contact",
    slice: "contact",
    icon: "HiOutlineEnvelope",
  },
  {
    slug: "footer",
    label: "Footer",
    description: "Brand, footer links, copyright",
    group: "content",
    domain: "footer",
    slice: "footer",
    icon: "HiOutlineMinus",
  },
  {
    slug: "theme",
    label: "Theme",
    description: "Preview light / dark token palette",
    group: "system",
    icon: "HiOutlinePaintBrush",
  },
  {
    slug: "activity",
    label: "Activity",
    description: "Recent saves and changes",
    group: "system",
    icon: "HiOutlineClock",
  },
  {
    slug: "settings",
    label: "Settings",
    description: "Admin profile and preferences (placeholder)",
    group: "system",
    icon: "HiOutlineCog6Tooth",
  },
];

export const PANEL_BY_SLUG: Record<string, PanelMeta> = Object.fromEntries(
  PANELS.map((p) => [p.slug, p]),
);

export const PANEL_GROUPS: { id: PanelGroup; label: string }[] = [
  { id: "site", label: "At a Glance" },
  { id: "content", label: "Content" },
  { id: "social", label: "Connections" },
  { id: "system", label: "System" },
];

export function panelHref(slug: string): string {
  return slug === "overview" ? "/dashboard" : `/dashboard/${slug}`;
}
