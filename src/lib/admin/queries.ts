import "server-only";

import {
  getAbout,
  getContact,
  getFooter,
  getHeader,
  getHero,
  getJourney,
  getLab,
  getSideNav,
  getSite,
  getSocials,
  getTechStack,
  getWork,
} from "@/lib/data";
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
import { invalidateAll, readDomain } from "@/lib/admin/store";
import { getActivity, recordActivity } from "@/lib/admin/activity";
import type { DashboardSnapshot } from "@/lib/admin/types";

export async function loadSnapshot(): Promise<DashboardSnapshot> {
  invalidateAll();
  const [
    site,
    socialsFile,
    header,
    hero,
    sideNav,
    journey,
    work,
    about,
    techStack,
    lab,
    contact,
    footer,
  ] = await Promise.all([
    readDomain<SiteData>("site"),
    readDomain<{ items: SocialLink[] }>("social"),
    readDomain<HeaderData>("header"),
    readDomain<HeroData>("hero"),
    readDomain<SideNavData>("side-nav"),
    readDomain<JourneyData>("journey"),
    readDomain<WorkData>("projects"),
    readDomain<AboutData>("about"),
    readDomain<TechStackData>("tech-stack"),
    readDomain<LabData>("blog"),
    readDomain<ContactData>("contact"),
    readDomain<FooterData>("footer"),
  ]);
  return {
    site,
    socials: socialsFile.items,
    header,
    hero,
    sideNav,
    journey,
    work,
    about,
    techStack,
    lab,
    contact,
    footer,
  };
}

/** Reload every domain fresh from PostgreSQL. */
export async function resetSnapshot(): Promise<DashboardSnapshot> {
  invalidateAll();
  await recordActivity({ kind: "reset", message: "Reloaded snapshot from database" });
  return loadSnapshot();
}

/** Export the current snapshot as a JSON blob the user can download. */
export async function exportSnapshot(): Promise<string> {
  const snap = await loadSnapshot();
  await recordActivity({ kind: "export", message: "Exported snapshot" });
  return JSON.stringify(snap, null, 2);
}

/** Recent activity entries persisted in PostgreSQL. */
export async function fetchActivity(limit = 50) {
  return getActivity(limit);
}

export const readback = {
  getSite,
  getSocials,
  getHeader,
  getHero,
  getSideNav,
  getJourney,
  getWork,
  getAbout,
  getTechStack,
  getLab,
  getContact,
  getFooter,
} as const;
