import type { IconType } from "react-icons";

/**
 * Site-wide metadata used by the root layout, header, footer and SEO.
 */
export interface SiteData {
  name: string;
  shortName: string;
  title: string;
  description: string;
  tagline: string;
  url: string;
  ogImage?: string;
  author: {
    name: string;
    role: string;
    email?: string;
    phone?: string;
    location?: string;
  };
  theme: {
    default: "dark" | "light";
    storageKey: string;
  };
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
  period: string;
  isCurrent?: boolean;
  bullets?: string[];
  description?: string;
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
  image: string;
  status: ProjectStatus;
  year: string;
  category: string;
  size: ProjectSize;
  techStack: ProjectTech[];
  links: ProjectLink[];
  featured: boolean;
  order: number;
  publishedAt?: string;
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

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  date: string;
  isNew?: boolean;
  cover: {
    type: BlogCoverType;
    image?: string;
    iconSvg?: string;
    iconLabel?: string;
  };
  excerpt?: string;
  content?: string;
  tags?: string[];
  publishedAt?: string;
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
