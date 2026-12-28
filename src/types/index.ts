import type { IconType } from "react-icons";

/**
 * Site-wide metadata used by the root layout, header, footer and SEO.
 */
export interface VideoResumeData {
  pill: string;
  heading: string;
  subtitle: string;
  durationLabel: string;
  embedUrl?: string;
  chapters: Array<{
    id: string;
    time: string;
    title: string;
    summary: string;
  }>;
}

export interface SiteVisuals {
  /** Hero ParticleWave opacity multiplier (0.1 to 2.5, default 1.5). */
  waveOpacity: number;
  /** PageFrame side rails & diagonal hatch lines opacity (0 to 1, default 0.7). */
  railLineOpacity: number;
  /** Optional hex color override for PageFrame side rails & diagonal lines. Empty = theme default. */
  railLineColor: string;
  /** PageFrame side rails & diagonal hatch lines thickness in px (1 to 4, default 1). */
  railLineWidth?: number;
  /** Horizontal divider (HR) lines opacity (0 to 1, default 1). */
  hrLineOpacity?: number;
  /** Optional hex color override for horizontal divider (HR) lines. Empty = theme default. */
  hrLineColor?: string;
  /** Horizontal divider (HR) lines thickness in px (1 to 4, default 1). */
  hrLineWidth?: number;
}

export interface SiteData {
  name: string;
  shortName: string;
  title: string;
  description: string;
  tagline: string;
  url: string;
  ogImage?: string;
  visuals?: SiteVisuals;
  videoResume?: VideoResumeData;
  author: {
    name: string;
    role: string;
    email?: string;
    phone?: string;
    location?: string;
  };
  theme: {
    default: string;
    active: string;
    storageKey: string;
    themes: ThemeDescriptor[];
  };
}

/**
 * A selectable theme package in the dashboard theme picker.
 * `id` matches the `.theme-{id}` CSS class in `src/app/themes.css`.
 */
export interface ThemeDescriptor {
  id: string;
  name: string;
  description: string;
  primary: string;
  secondary: string;
  background: string;
}

/**
 * Centralised list of every social link on the site.
 * Other sections (Hero, Contact, SideNav, Footer) reuse this list.
 */
export interface SocialLink {
  id: string;
  platform:
    | "github"
    | "linkedin"
    | "twitter"
    | "facebook"
    | "instagram"
    | "youtube"
    | "dribbble"
    | "discord"
    | "email"
    | "website";
  label: string;
  url: string;
  icon: string;
  username?: string;
  showIn: Array<"header" | "hero" | "contact" | "sideNav" | "footer">;
}

/* ---------------- Hero ---------------- */

export interface HeroCTA {
  id: string;
  label: string;
  url: string;
  variant: "primary" | "secondary" | "ghost";
  icon?: string;
  external?: boolean;
}

export interface HeroData {
  greeting: string;
  headline: string;
  highlight: string;
  description: string;
  primarySocialId: string;
  secondarySocialId: string;
  ctas: HeroCTA[];
}

/* ---------------- Header ---------------- */

export interface NavItem {
  id: string;
  href: string;
  label: string;
  icon?: string;
}

export interface HeaderData {
  logo: string;
  navItems: NavItem[];
  cta: {
    label: string;
    url: string;
  };
  mobileMenuTitle: string;
}

/* ---------------- SideNav ---------------- */

export interface SideNavItem {
  id: string;
  label: string;
  href: string;
  icon: string;
  isActive?: boolean;
}

export interface SideNavData {
  showStatus: boolean;
  statusText: string;
  items: SideNavItem[];
}

/* ---------------- Journey ---------------- */

export interface JourneyEntry {
  id: string;
  title: string;
  organization: string;
  /** e.g. "Full-time", "Internship". */
  employmentType?: string;
  period: string;
  location?: string;
  /** e.g. "On-site", "Remote", "Hybrid". */
  workMode?: string;
  isCurrent?: boolean;
  bullets?: string[];
  description?: string;
  skills?: string[];
  grade?: string;
  order: number;
}

export interface JourneyTab {
  id: string;
  label: string;
  order: number;
  entries: JourneyEntry[];
}

export interface JourneyData {
  pill: string;
  heading: string;
  tabs: JourneyTab[];
}

/* ---------------- Work / Projects ---------------- */

export type ProjectStatus = "live" | "beta" | "archived";
export type ProjectSize = "featured" | "medium" | "small";

export interface ProjectLink {
  type: "live" | "code";
  url: string;
  /** Button text override, e.g. "Client", "Server", "npm". */
  label?: string;
}

export interface ProjectTech {
  icon: string;
  name: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  /** Main cover image (also used as the case-study hero). */
  image: string;
  /**
   * Additional gallery images shown on the case-study page. The first entry
   * is treated as the project hero (overrides `image` on the detail page
   * when present). The lightbox walks through the full array.
   */
  images: string[];
  status: ProjectStatus;
  year: string;
  category: string;
  size: ProjectSize;
  techStack: ProjectTech[];
  links: ProjectLink[];
  /** Optional case-study metadata for the detail page info bar. */
  role?: string;
  client?: string;
  services?: string[];
  /**
   * "Key Features" section on the case-study page. Each entry is a short,
   * scannable title rendered with a small icon and a one-line body in the
   * dashboard.
   */
  features?: ProjectFeature[];
  /**
   * "Challenges Faced" section on the case-study page.
   */
  challenges?: string[];
  /**
   * "What's Next" / roadmap section on the case-study page. Bulleted list of
   * planned upgrades, in display order.
   */
  futureUpgrades?: string[];
  featured: boolean;
  order: number;
  publishedAt?: string;
}

export interface ProjectFeature {
  /** Optional icon id from the icon-registry (e.g. `SiReact`). */
  icon?: string;
  /** Short title shown in bold (e.g. "Streaming inference"). */
  title: string;
  /** One-line description; rendered as muted supporting text. */
  body: string;
}

export interface WorkData {
  pill: string;
  heading: string;
  headingAccent: string;
  projects: Project[];
  archive: {
    counter: string;
    title: string;
    description: string;
    cta: string;
    href: string;
  };
}

/* ---------------- About ---------------- */

export interface AboutParagraph {
  id: string;
  text: string;
  order: number;
}

export interface AboutStat {
  id: string;
  value: string;
  label: string;
  highlight?: "live" | "neutral" | "current";
}

export interface AboutButton {
  id: string;
  label: string;
  url: string;
  variant: "primary" | "secondary";
  icon?: string;
  external?: boolean;
}

export interface AboutData {
  pill: string;
  heading: string;
  githubUsername: string;
  avatarUrl?: string;
  interests?: string[];
  paragraphs: AboutParagraph[];
  buttons: AboutButton[];
  githubActivity: {
    enabled: boolean;
    cardTitle: string;
    contributionLabel: string;
    fallbackRandom: boolean;
  };
  stats: AboutStat[];
}

/* ---------------- Tech Stack ---------------- */

export interface Technology {
  id: string;
  icon: string;
  name: string;
  color: string;
  bg?: string;
  order: number;
}

export interface TechStackRow {
  id: string;
  technologyIds: string[];
  order: number;
}

export interface TechStackData {
  pill: string;
  heading: string;
  technologies: Technology[];
  rows: TechStackRow[];
}

/* ---------------- Lab / Blog ---------------- */

export type BlogCoverType =
  | "vercel"
  | "twitter"
  | "icon-box"
  | "icon-svg"
  | "image"
  | "none";

/**
 * Structured content for the full blog page. Each post's body is an ordered
 * list of these blocks; the renderer picks a component per `type`.
 */
export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "code"; language: string; code: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | {
      type: "callout";
      variant: "info" | "warning" | "success";
      title?: string;
      text: string;
    }
  | { type: "divider" };

export type BlogBlockType = BlogBlock["type"];

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  date: string;
  /** Estimated read time in minutes; rendered on the single-post page. */
  readMinutes?: number;
  /** Cover card shown on the home page Lab + the blog index. */
  cover: {
    type: BlogCoverType;
    image?: string;
    iconSvg?: string;
    iconLabel?: string;
    /** Icon registry name rendered on "icon-box" / "logo" covers. */
    icon?: string;
    label?: string;
    subtitle?: string;
  };
  /** One-line summary used on cards and the meta description. */
  excerpt: string;
  /** Author display name; falls back to site.author.name when absent. */
  author?: string;
  /** Free-form tags, displayed as chips on the index + single page. */
  tags?: string[];
  /** If true, the post shows on the home page (Lab section). */
  featured: boolean;
  /** Structured article body; rendered on `/blogs/[id]`. */
  body: BlogBlock[];
  /** Stamps the "new" dot on cards when true. */
  isNew?: boolean;
  /** Manual ordering inside the Lab section and blog index. */
  order: number;
}

export interface LabData {
  pill: string;
  heading: string;
  posts: BlogPost[];
}

/* ---------------- Contact ---------------- */

export type SocialStyle =
  | "github"
  | "linkedin"
  | "twitter"
  | "facebook"
  | "default";

export interface ContactSocial {
  id: string;
  platform: string;
  socialId?: string;
  href: string;
  icon: string;
  style: SocialStyle;
}

export interface ContactData {
  pill: string;
  heading: string;
  form: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    submitIcon: string;
    maxChars: number;
    successMessage: string;
  };
  statusCard: {
    label: string;
    value: string;
    sub: string;
    isAvailable: boolean;
    number: string;
  };
  responseCard: {
    label: string;
    value: string;
    number: string;
    socials: ContactSocial[];
  };
  contactInfo: {
    email?: string;
    phone?: string;
    location?: string;
  };
}

/* ---------------- Footer ---------------- */

export interface FooterLink {
  id: string;
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterData {
  brand: string;
  links: FooterLink[];
  copyrightTemplate: string;
}

/**
 * Re-export IconType so consumers can import it from this single types module
 * without depending on react-icons directly.
 */
export type { IconType };
