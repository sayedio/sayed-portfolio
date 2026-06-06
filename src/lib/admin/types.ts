import type {
  AboutData,
  ContactData,
  FooterData,
  HeaderData,
  HeroData,
  JourneyData,
  LabData,
  SideNavData,
  SiteData,
  SocialLink,
  TechStackData,
  WorkData,
} from "@/types";

/**
 * Single-file snapshot of every editable domain. Sent down to the dashboard
 * on first load and used as the source of truth for the editor.
 */
export interface DashboardSnapshot {
  site: SiteData;
  socials: SocialLink[];
  header: HeaderData;
  hero: HeroData;
  sideNav: SideNavData;
  journey: JourneyData;
  work: WorkData;
  about: AboutData;
  techStack: TechStackData;
  lab: LabData;
  contact: ContactData;
  footer: FooterData;
}

export type SaveResult =
  | { ok: true; message: string; savedAt: number; mtime: number }
  | { ok: false; error: string };

export type ActivityKind =
  | "save"
  | "reset"
  | "import"
  | "export"
  | "create"
  | "delete"
  | "reorder"
  | "system";

export interface ActivityEntry {
  id: string;
  ts: number;
  kind: ActivityKind;
  domain?: string;
  message: string;
}

/**
 * Aggregate counts derived from a snapshot. Used by the overview card grid
 * and any other client-side presentation that needs totals. Pure data, so it
 * lives outside the server-only modules.
 */
export interface SnapshotSummary {
  site: number;
  socials: number;
  headerNav: number;
  heroCtas: number;
  sideNavItems: number;
  journeyTabs: number;
  journeyEntries: number;
  projects: number;
  aboutButtons: number;
  aboutStats: number;
  techs: number;
  rows: number;
  posts: number;
  contactSocials: number;
  footerLinks: number;
}

export function summarise(snap: DashboardSnapshot): SnapshotSummary {
  return {
    site: 1,
    socials: snap.socials.length,
    headerNav: snap.header.navItems.length,
    heroCtas: snap.hero.ctas.length,
    sideNavItems: snap.sideNav.items.length,
    journeyTabs: snap.journey.tabs.length,
    journeyEntries: snap.journey.tabs.reduce((s, t) => s + t.entries.length, 0),
    projects: snap.work.projects.length,
    aboutButtons: snap.about.buttons.length,
    aboutStats: snap.about.stats.length,
    techs: snap.techStack.technologies.length,
    rows: snap.techStack.rows.length,
    posts: snap.lab.posts.length,
    contactSocials: snap.contact.responseCard.socials.length,
    footerLinks: snap.footer.links.length,
  };
}
