import "server-only";

import { unstable_noStore as noStore } from "next/cache";
import { cache } from "react";
import { readDomain, type DomainKey } from "@/lib/admin/store";

import type {
  AboutData,
  BlogPost,
  ContactData,
  FooterData,
  HeaderData,
  HeroData,
  JourneyData,
  LabData,
  Project,
  SideNavData,
  SiteData,
  SocialLink,
  TechStackData,
  WorkData,
} from "@/types";

/**
 * Centralised, typed data accessors for the public portfolio.
 * Reads live from Neon PostgreSQL (`portfolio_domains` table) via `readDomain`.
 */

const readDb = cache(async <T>(key: DomainKey): Promise<T> => {
  noStore();
  return readDomain<T>(key);
});

export const getSite = async (): Promise<SiteData> => readDb<SiteData>("site");

export const getSocials = async (): Promise<SocialLink[]> => {
  const data = await readDb<{ items: SocialLink[] }>("social");
  return data.items;
};

export const getHeader = async (): Promise<HeaderData> =>
  readDb<HeaderData>("header");
export const getHero = async (): Promise<HeroData> => readDb<HeroData>("hero");
export const getSideNav = async (): Promise<SideNavData> =>
  readDb<SideNavData>("side-nav");
export const getJourney = async (): Promise<JourneyData> =>
  readDb<JourneyData>("journey");
export const getWork = async (): Promise<WorkData> =>
  readDb<WorkData>("projects");
export const getAbout = async (): Promise<AboutData> =>
  readDb<AboutData>("about");
export const getTechStack = async (): Promise<TechStackData> =>
  readDb<TechStackData>("tech-stack");
export const getLab = async (): Promise<LabData> => readDb<LabData>("blog");
export const getContact = async (): Promise<ContactData> =>
  readDb<ContactData>("contact");
export const getFooter = async (): Promise<FooterData> =>
  readDb<FooterData>("footer");

export const getBlogById = async (
  id: string,
): Promise<BlogPost | undefined> => {
  const data = await getLab();
  return data.posts.find((p) => p.id === id);
};

export const getProjectById = async (
  id: string,
): Promise<Project | undefined> => {
  const data = await getWork();
  return data.projects.find((p) => p.id === id);
};

export async function getSocialsFor(
  surface: SocialLink["showIn"][number],
): Promise<SocialLink[]> {
  return (await getSocials()).filter((s) => s.showIn.includes(surface));
}

export async function getSocialById(
  id: string,
): Promise<SocialLink | undefined> {
  return (await getSocials()).find((s) => s.id === id);
}
