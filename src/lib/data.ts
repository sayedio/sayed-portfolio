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

import siteData from "@/data/site.json";
import socialData from "@/data/social.json";
import headerData from "@/data/header.json";
import heroData from "@/data/hero.json";
import sideNavData from "@/data/side-nav.json";
import journeyData from "@/data/journey.json";
import workData from "@/data/projects.json";
import aboutData from "@/data/about.json";
import techStackDataJson from "@/data/tech-stack.json";
import labData from "@/data/blog.json";
import contactData from "@/data/contact.json";
import footerData from "@/data/footer.json";

/**
 * Centralised, typed data accessors.
 *
 * Right now every accessor returns a JSON object imported at build time. When
 * the dashboard + backend come online, this is the single file that will swap
 * to `fetch("/api/...")` calls (or React `cache`d loaders) — none of the
 * component code needs to change.
 */

export const getSite = (): SiteData => siteData as SiteData;
export const getSocials = (): SocialLink[] =>
  (socialData as { items: SocialLink[] }).items;

export const getHeader = (): HeaderData => headerData as HeaderData;
export const getHero = (): HeroData => heroData as HeroData;
export const getSideNav = (): SideNavData => sideNavData as SideNavData;
export const getJourney = (): JourneyData => journeyData as JourneyData;
export const getWork = (): WorkData => workData as WorkData;
export const getAbout = (): AboutData => aboutData as AboutData;
export const getTechStack = (): TechStackData =>
  techStackDataJson as TechStackData;
export const getLab = (): LabData => labData as LabData;
export const getContact = (): ContactData => contactData as ContactData;
export const getFooter = (): FooterData => footerData as FooterData;

/**
 * Helper: filter socials by the surfaces they should appear on. Used by
 * Header, Hero, Contact and SideNav so each can ask for the relevant subset.
 */
export function getSocialsFor(surface: SocialLink["showIn"][number]): SocialLink[] {
  return getSocials().filter((s) => s.showIn.includes(surface));
}

/**
 * Helper: resolve a social id to its full record. Useful for components that
 * store just an `id` (e.g. hero.primarySocialId).
 */
export function getSocialById(id: string): SocialLink | undefined {
  return getSocials().find((s) => s.id === id);
}
