import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";
import { cache } from "react";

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
 *
 * The JSON files live in a sibling `data/` directory at the monorepo root
 * (one level up from this Next.js app). Reading them at runtime via
 * `fs/promises` (rather than as static ESM imports) keeps them out of
 * Turbopack's module graph: dashboard saves can mutate the files without
 * triggering a recompile or reloading any open tabs.
 *
 * Every accessor is wrapped in React's `cache` so the file is read at most
 * once per request, even if multiple components on the same page ask for
 * the same slice. The first call does the work; subsequent calls in the
 * same render pass return the memoised result.
 */

const DATA_DIR = path.join(process.cwd(), "..", "data");

const FILE_FOR_KEY: Record<DomainKey, string> = {
  site: "site.json",
  social: "social.json",
  header: "header.json",
  hero: "hero.json",
  "side-nav": "side-nav.json",
  journey: "journey.json",
  projects: "projects.json",
  about: "about.json",
  "tech-stack": "tech-stack.json",
  blog: "blog.json",
  contact: "contact.json",
  footer: "footer.json",
};

type DomainKey =
  | "site"
  | "social"
  | "header"
  | "hero"
  | "side-nav"
  | "journey"
  | "projects"
  | "about"
  | "tech-stack"
  | "blog"
  | "contact"
  | "footer";

const readJson = cache(async <T>(key: DomainKey): Promise<T> => {
  const fp = path.join(DATA_DIR, FILE_FOR_KEY[key]);
  const raw = (await fs.readFile(fp, "utf8")).replace(/^\uFEFF/, "");
  return JSON.parse(raw) as T;
});

export const getSite = async (): Promise<SiteData> => readJson<SiteData>("site");

export const getSocials = async (): Promise<SocialLink[]> => {
  const data = await readJson<{ items: SocialLink[] }>("social");
  return data.items;
};

export const getHeader = async (): Promise<HeaderData> =>
  readJson<HeaderData>("header");
export const getHero = async (): Promise<HeroData> => readJson<HeroData>("hero");
export const getSideNav = async (): Promise<SideNavData> =>
  readJson<SideNavData>("side-nav");
export const getJourney = async (): Promise<JourneyData> =>
  readJson<JourneyData>("journey");
export const getWork = async (): Promise<WorkData> =>
  readJson<WorkData>("projects");
export const getAbout = async (): Promise<AboutData> =>
  readJson<AboutData>("about");
export const getTechStack = async (): Promise<TechStackData> =>
  readJson<TechStackData>("tech-stack");
export const getLab = async (): Promise<LabData> => readJson<LabData>("blog");
export const getContact = async (): Promise<ContactData> =>
  readJson<ContactData>("contact");
export const getFooter = async (): Promise<FooterData> =>
  readJson<FooterData>("footer");

/**
 * Look up a single blog post by id. Returns undefined if the id is unknown,
 * so the caller can render a 404 with `notFound()`.
 */
export const getBlogById = async (
  id: string,
): Promise<BlogPost | undefined> => {
  const data = await getLab();
  return data.posts.find((p) => p.id === id);
};

/**
 * Look up a single project by id. Returns undefined if the id is unknown,
 * so the caller can render a 404 with `notFound()`.
 */
export const getProjectById = async (
  id: string,
): Promise<Project | undefined> => {
  const data = await getWork();
  return data.projects.find((p) => p.id === id);
};

/**
 * Helper: filter socials by the surfaces they should appear on. Used by
 * Header, Hero, Contact and SideNav so each can ask for the relevant subset.
 */
export async function getSocialsFor(
  surface: SocialLink["showIn"][number],
): Promise<SocialLink[]> {
  return (await getSocials()).filter((s) => s.showIn.includes(surface));
}

/**
 * Helper: resolve a social id to its full record. Useful for components that
 * store just an `id` (e.g. hero.primarySocialId).
 */
export async function getSocialById(
  id: string,
): Promise<SocialLink | undefined> {
  return (await getSocials()).find((s) => s.id === id);
}
