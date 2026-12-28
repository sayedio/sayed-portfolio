"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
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
import { recordActivity } from "@/lib/admin/activity";
import type { DomainKey } from "@/lib/admin/store";
import { writeDomain } from "@/lib/admin/store";
import type { SaveResult } from "@/lib/admin/types";

async function persistAndRecord(
  domain: DomainKey,
  displayName: string,
  data: unknown,
): Promise<SaveResult> {
  try {
    await requireAdmin();
    const mtime = await writeDomain(domain, data);
    const savedAt = Date.now();
    // Fire-and-forget activity log so saves return in a single DB round-trip.
    void recordActivity({
      kind: "save",
      domain,
      message: `Saved ${displayName}`,
    }).catch(() => {});
    revalidatePath("/", "layout");
    return { ok: true, message: "Saved", savedAt, mtime };
  } catch (err) {
    const error = err instanceof Error ? err.message : "Unknown error";
    void recordActivity({
      kind: "save",
      domain,
      message: `Failed to save ${displayName}: ${error}`,
    }).catch(() => {});
    return { ok: false, error };
  }
}

export async function saveSite(data: SiteData): Promise<SaveResult> {
  return persistAndRecord("site", "Site settings", data);
}
export async function saveSocials(items: SocialLink[]): Promise<SaveResult> {
  return persistAndRecord("social", "Social links", { items });
}
export async function saveHeader(data: HeaderData): Promise<SaveResult> {
  return persistAndRecord("header", "Header", data);
}
export async function saveHero(data: HeroData): Promise<SaveResult> {
  return persistAndRecord("hero", "Hero", data);
}
export async function saveSideNav(data: SideNavData): Promise<SaveResult> {
  return persistAndRecord("side-nav", "Side nav", data);
}
export async function saveJourney(data: JourneyData): Promise<SaveResult> {
  return persistAndRecord("journey", "Journey", data);
}
export async function saveWork(data: WorkData): Promise<SaveResult> {
  return persistAndRecord("projects", "Projects", data);
}
export async function saveAbout(data: AboutData): Promise<SaveResult> {
  return persistAndRecord("about", "About", data);
}
export async function saveTechStack(data: TechStackData): Promise<SaveResult> {
  return persistAndRecord("tech-stack", "Tech stack", data);
}
export async function saveLab(data: LabData): Promise<SaveResult> {
  if (!Array.isArray(data?.posts) || data.posts.length < 4) {
    const have = Array.isArray(data?.posts) ? data.posts.length : 0;
    return {
      ok: false,
      error: `At least 4 blog posts are required. You currently have ${have}.`,
    };
  }
  return persistAndRecord("blog", "Blog / Lab", data);
}
export async function saveContact(data: ContactData): Promise<SaveResult> {
  return persistAndRecord("contact", "Contact", data);
}
export async function saveFooter(data: FooterData): Promise<SaveResult> {
  return persistAndRecord("footer", "Footer", data);
}
