"use client";

import { useCallback, useEffect, useState } from "react";
import { deepEqual, useEditor, sliceKeyForKind, type SaveableKind } from "@/lib/admin/editor";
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
