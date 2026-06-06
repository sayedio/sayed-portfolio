"use client";

import { TextField } from "@/components/dashboard/forms/TextField";
import { TextareaField } from "@/components/dashboard/forms/TextareaField";
import { SelectField } from "@/components/dashboard/forms/SelectField";
import { FieldArray } from "@/components/dashboard/forms/FieldArray";
import { IconPicker } from "@/components/dashboard/forms/IconPicker";
import { ChipGroup } from "@/components/dashboard/forms/ChipGroup";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { SaveBar } from "@/components/dashboard/SaveBar";
import { useDraft } from "@/lib/admin/use-draft";
import { newId } from "@/lib/admin/id";
import type { SocialLink } from "@/types";

const PLATFORMS: SocialLink["platform"][] = [
  "github",
  "linkedin",
  "twitter",
  "facebook",
  "instagram",
  "youtube",
  "dribbble",
  "discord",
  "email",
  "website",
];

const SURFACES: SocialLink["showIn"][number][] = [
  "header",
  "hero",
  "contact",
  "sideNav",
  "footer",
];

export default function SocialsPage() {
  const [socials, setSocials, reset] = useDraft("socials");

  return (
    <div>
      <PageHeader
        eyebrow="Connections"
        title="Social Links"
        description="The single source of truth for every social profile. The Header, Hero, Side Nav, Contact and Footer all read from this list."
      />

      <div className="dash-card">
        <FieldArray<SocialLink>
          items={socials}
          onChange={setSocials}
          addLabel="Add social link"
          getKey={(item) => item.id}
          defaultOpen={() => false}
          titleFor={(item) => item.label || item.id}
          metaFor={(item) => item.platform}
          addItem={() => ({
            id: newId("social"),
            platform: "website",
            label: "New link",
            url: "https://",
            icon: "HiOutlineGlobeAlt",
            showIn: ["footer"],
          })}
          renderBody={(item, update) => (
            <div className="dash-form-grid">
              <TextField
                label="Internal id"
                value={item.id}
                onChange={(v) => update({ ...item, id: v })}
                mono
                hint="Referenced by other sections (e.g. hero.primarySocialId)."
              />
              <SelectField
                label="Platform"
                value={item.platform}
                onChange={(v) => update({ ...item, platform: v })}
                options={PLATFORMS.map((p) => ({ value: p, label: p }))}
              />
              <TextField
                label="Label"
                value={item.label}
                onChange={(v) => update({ ...item, label: v })}
              />
              <TextField
                label="Username (optional)"
                value={item.username ?? ""}
                onChange={(v) => update({ ...item, username: v })}
                mono
              />
              <div className="dash-field dash-field--full">
                <TextareaField
                  label="URL"
                  value={item.url}
                  onChange={(v) => update({ ...item, url: v })}
                  rows={1}
                  mono
                />
              </div>
              <div className="dash-field dash-field--full">
                <IconPicker
                  label="Icon"
                  value={item.icon}
                  onChange={(v) => update({ ...item, icon: v })}
                />
              </div>
              <div className="dash-field dash-field--full">
                <ChipGroup
                  label="Show in"
                  options={SURFACES}
                  value={item.showIn}
                  onChange={(v) => update({ ...item, showIn: v })}
                  hint="Choose which sections render this link."
                />
              </div>
            </div>
          )}
        />
      </div>

      <SaveBar
        slice={{ kind: "socials", data: socials }}
        resetLabel="Social links"
        onReset={reset}
      />
    </div>
  );
}
