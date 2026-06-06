"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { deepEqual, useEditor, sliceKeyForKind, type SaveableKind, type SaveableSlice } from "@/lib/admin/editor";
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

type DataForKind<K extends SaveableKind> = K extends "site"
  ? SiteData
  : K extends "header"
    ? HeaderData
    : K extends "hero"
      ? HeroData
      : K extends "sideNav"
        ? SideNavData
        : K extends "socials"
          ? SocialLink[]
          : K extends "journey"
            ? JourneyData
            : K extends "work"
              ? WorkData
              : K extends "about"
                ? AboutData
                : K extends "techStack"
                  ? TechStackData
                  : K extends "lab"
                    ? LabData
                    : K extends "contact"
                      ? ContactData
                      : K extends "footer"
                        ? FooterData
                        : never;

export type DraftReturn<K extends SaveableKind> = [
  DataForKind<K>,
  (next: DataForKind<K>) => void,
  () => void,
];

/**
 * Local draft state for a single editable slice. The draft is initialised
 * once from the editor's snapshot and then lives entirely in this hook so
 * that the surrounding form does not reset on every save / re-render.
 *
 * If the editor's snapshot for this slice ever changes from outside the
 * page (e.g. another tab, or an external reset), we deep-compare and only
 * pull the new value in if it actually differs — otherwise the form would
 * "blink" back to the saved value on every save.
 */
export function useDraft<K extends SaveableKind>(kind: K): DraftReturn<K> {
  const { snapshot } = useEditor();
  const key = sliceKeyForKind(kind);
  const sliceValue = snapshot[key] as DataForKind<K>;
  const [draft, setDraft] = useState<DataForKind<K>>(sliceValue);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDraft((prev) => (deepEqual(prev, sliceValue) ? prev : sliceValue));
  }, [sliceValue]);

  const reset = useCallback(() => {
    setDraft(snapshot[key] as DataForKind<K>);
  }, [snapshot, key]);

  return [draft, setDraft, reset];
}

interface UseAutoSaveOptions<K extends SaveableKind> {
  kind: K;
  data: DataForKind<K>;
  /** Debounce delay in ms before a change is persisted. Default 500ms. */
  delay?: number;
  /** Disable autosave (e.g. when nothing has changed). */
  enabled?: boolean;
}

/**
 * Debounced auto-save: any time `data` deep-differs from the editor's
 * baseline snapshot, schedule a server action `delay` ms later. The save
 * itself is fire-and-forget — the page never blocks on it and the snapshot
 * is updated via `acceptSave` on success.
 */
export function useAutoSave<K extends SaveableKind>({
  kind,
  data,
  delay = 500,
  enabled = true,
}: UseAutoSaveOptions<K>): void {
  const { save, status } = useEditor();
  const baseline = useEditor().snapshot[sliceKeyForKind(kind)] as DataForKind<K>;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inFlight = useRef(false);

  useEffect(() => {
    if (!enabled) return;
    if (deepEqual(data, baseline)) return;
    if (status.state === "saving") return;
    if (inFlight.current) return;

    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      inFlight.current = true;
      // TypeScript can't narrow a discriminated union from separately
      // destructured `kind` / `data` variables, so widen explicitly to the
      // union type the save function expects.
      const slice = { kind, data } as SaveableSlice;
      void save(slice).finally(() => {
        inFlight.current = false;
      });
    }, delay);

    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [data, baseline, enabled, delay, kind, save, status.state]);
}
