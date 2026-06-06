"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { DashboardSnapshot, SaveResult } from "@/lib/admin/types";
import {
  saveAbout,
  saveContact,
  saveFooter,
  saveHeader,
  saveHero,
  saveJourney,
  saveLab,
  saveSideNav,
  saveSite,
  saveSocials,
  saveTechStack,
  saveWork,
} from "@/lib/admin/actions";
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

export type SaveableSlice =
  | { kind: "site"; data: SiteData }
  | { kind: "header"; data: HeaderData }
  | { kind: "hero"; data: HeroData }
  | { kind: "sideNav"; data: SideNavData }
  | { kind: "socials"; data: SocialLink[] }
  | { kind: "journey"; data: JourneyData }
  | { kind: "work"; data: WorkData }
  | { kind: "about"; data: AboutData }
  | { kind: "techStack"; data: TechStackData }
  | { kind: "lab"; data: LabData }
  | { kind: "contact"; data: ContactData }
  | { kind: "footer"; data: FooterData };

export type SaveableKind = SaveableSlice["kind"];

export type SaveStatus =
  | { state: "idle" }
  | { state: "saving" }
  | { state: "saved"; at: number }
  | { state: "error"; message: string };

interface EditorContextValue {
  snapshot: DashboardSnapshot;
  status: SaveStatus;
  /** Persist a slice. Resolves to the full SaveResult so callers can show
   *  a specific error message inline (e.g. inside a confirm modal). */
  save: (slice: SaveableSlice) => Promise<SaveResult>;
  /** Replaces the editor's baseline + draft with the saved slice. */
  acceptSave: (slice: SaveableSlice) => void;
}

const EditorContext = createContext<EditorContextValue | null>(null);

export function EditorProvider({
  initial,
  children,
}: {
  initial: DashboardSnapshot;
  children: ReactNode;
}) {
  const [snapshot, setSnapshot] = useState<DashboardSnapshot>(initial);
  const [status, setStatus] = useState<SaveStatus>({ state: "idle" });

  const acceptSave = useCallback((slice: SaveableSlice) => {
    setSnapshot((prev) => mergeSlice(prev, slice));
  }, []);

  const save = useCallback(
    async (slice: SaveableSlice): Promise<SaveResult> => {
      setStatus({ state: "saving" });
      const result = await dispatchSave(slice);
      if (result.ok) {
        setStatus({ state: "saved", at: result.savedAt });
        acceptSave(slice);
        return result;
      }
      setStatus({ state: "error", message: result.error });
      return result;
    },
    [acceptSave],
  );

  useEffect(() => {
    if (status.state === "saved") {
      const t = setTimeout(() => {
        setStatus((s) => (s.state === "saved" ? { state: "idle" } : s));
      }, 3000);
      return () => clearTimeout(t);
    }
  }, [status]);

  return (
    <EditorContext.Provider value={{ snapshot, status, save, acceptSave }}>
      {children}
    </EditorContext.Provider>
  );
}

export function useEditor(): EditorContextValue {
  const ctx = useContext(EditorContext);
  if (!ctx) throw new Error("useEditor must be used within <EditorProvider>");
  return ctx;
}

export function useSlice<K extends keyof DashboardSnapshot>(
  key: K,
): DashboardSnapshot[K] {
  const { snapshot } = useEditor();
  return snapshot[key];
}

export function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (a == null || b == null) return a === b;
  if (typeof a !== typeof b) return false;
  if (typeof a === "object") {
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) {
        if (!deepEqual(a[i], b[i])) return false;
      }
      return true;
    }
    const ak = Object.keys(a as Record<string, unknown>);
    const bk = Object.keys(b as Record<string, unknown>);
    if (ak.length !== bk.length) return false;
    for (const k of ak) {
      if (
        !deepEqual(
          (a as Record<string, unknown>)[k],
          (b as Record<string, unknown>)[k],
        )
      ) {
        return false;
      }
    }
    return true;
  }
  return false;
}

function dispatchSave(slice: SaveableSlice) {
  switch (slice.kind) {
    case "site":
      return saveSite(slice.data);
    case "header":
      return saveHeader(slice.data);
    case "hero":
      return saveHero(slice.data);
    case "sideNav":
      return saveSideNav(slice.data);
    case "socials":
      return saveSocials(slice.data);
    case "journey":
      return saveJourney(slice.data);
    case "work":
      return saveWork(slice.data);
    case "about":
      return saveAbout(slice.data);
    case "techStack":
      return saveTechStack(slice.data);
    case "lab":
      return saveLab(slice.data);
    case "contact":
      return saveContact(slice.data);
    case "footer":
      return saveFooter(slice.data);
  }
}

function mergeSlice(prev: DashboardSnapshot, slice: SaveableSlice): DashboardSnapshot {
  switch (slice.kind) {
    case "site":
      return { ...prev, site: slice.data };
    case "header":
      return { ...prev, header: slice.data };
    case "hero":
      return { ...prev, hero: slice.data };
    case "sideNav":
      return { ...prev, sideNav: slice.data };
    case "socials":
      return { ...prev, socials: slice.data };
    case "journey":
      return { ...prev, journey: slice.data };
    case "work":
      return { ...prev, work: slice.data };
    case "about":
      return { ...prev, about: slice.data };
    case "techStack":
      return { ...prev, techStack: slice.data };
    case "lab":
      return { ...prev, lab: slice.data };
    case "contact":
      return { ...prev, contact: slice.data };
    case "footer":
      return { ...prev, footer: slice.data };
  }
}

export function sliceKeyForKind(kind: SaveableKind): keyof DashboardSnapshot {
  switch (kind) {
    case "site":
      return "site";
    case "header":
      return "header";
    case "hero":
      return "hero";
    case "sideNav":
      return "sideNav";
    case "socials":
      return "socials";
    case "journey":
      return "journey";
    case "work":
      return "work";
    case "about":
      return "about";
    case "techStack":
      return "techStack";
    case "lab":
      return "lab";
    case "contact":
      return "contact";
    case "footer":
      return "footer";
  }
}
