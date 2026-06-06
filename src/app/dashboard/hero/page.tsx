"use client";

import { TextField } from "@/components/dashboard/forms/TextField";
import { TextareaField } from "@/components/dashboard/forms/TextareaField";
import { ToggleField } from "@/components/dashboard/forms/ToggleField";
import { SelectField } from "@/components/dashboard/forms/SelectField";
import { FieldArray } from "@/components/dashboard/forms/FieldArray";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { SaveBar } from "@/components/dashboard/SaveBar";
import { useDraft } from "@/lib/admin/use-draft";
import { newId } from "@/lib/admin/id";
import type { HeroCTA, HeroData } from "@/types";
import { useSlice } from "@/lib/admin/editor";

export default function HeroPage() {
  const [hero, setHero, reset] = useDraft("hero");
  const socials = useSlice("socials");

  const update = <K extends keyof HeroData>(key: K, value: HeroData[K]) =>
    setHero({ ...hero, [key]: value });

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Hero"
        description="The first thing visitors see. Headline + highlight render as a single line; the description sits below the social rail."
      />

      <div className="dash-card">
        <div className="dash-card-title">Copy</div>
        <div className="dash-form-grid">
          <TextField
            label="Greeting"
            value={hero.greeting}
            onChange={(v) => update("greeting", v)}
            hint="Smaller text shown above the headline, e.g. 'Hi, I'm' or just a name."
          />
          <TextField
            label="Headline"
            value={hero.headline}
            onChange={(v) => update("headline", v)}
            hint="Plain-text part of the title."
          />
          <TextField
            label="Highlight"
            value={hero.highlight}
            onChange={(v) => update("highlight", v)}
            hint="Cyan-gradient part of the title."
            rightHint="gradient"
          />
          <div className="dash-field dash-field--full">
            <TextareaField
              label="Description"
              value={hero.description}
              onChange={(v) => update("description", v)}
              rows={2}
            />
          </div>
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Social rail</div>
        <div className="dash-card-sub">Pick which social links from the central list appear on either side of the description.</div>
        <div className="dash-form-grid">
          <SelectField
            label="Primary social"
            value={hero.primarySocialId}
            onChange={(v) => update("primarySocialId", v)}
            options={socials.map((s) => ({ value: s.id, label: `${s.label} (${s.id})` }))}
          />
          <SelectField
            label="Secondary social"
            value={hero.secondarySocialId}
            onChange={(v) => update("secondarySocialId", v)}
            options={socials.map((s) => ({ value: s.id, label: `${s.label} (${s.id})` }))}
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">CTAs</div>
        <div className="dash-card-sub">The two buttons rendered below the social rail.</div>
        <FieldArray<HeroCTA>
          items={hero.ctas}
          onChange={(items) => update("ctas", items)}
          addLabel="Add CTA"
          getKey={(item) => item.id}
          defaultOpen={() => false}
          titleFor={(item) => item.label || item.id}
          metaFor={(item) => item.variant}
          addItem={() => ({
            id: newId("cta"),
            label: "New CTA",
            url: "https://",
            variant: "primary",
            external: true,
            icon: "HiOutlineArrowTopRightOnSquare",
          })}
          renderBody={(item, updateCta) => (
            <div className="dash-form-grid">
              <TextField
                label="Label"
                value={item.label}
                onChange={(v) => updateCta({ ...item, label: v })}
              />
              <TextField
                label="URL"
                value={item.url}
                onChange={(v) => updateCta({ ...item, url: v })}
                mono
              />
              <SelectField
                label="Variant"
                value={item.variant}
                onChange={(v) => updateCta({ ...item, variant: v })}
                options={[
                  { value: "primary", label: "Primary" },
                  { value: "secondary", label: "Secondary" },
                  { value: "ghost", label: "Ghost" },
                ]}
              />
              <ToggleField
                label="Open in new tab"
                value={!!item.external}
                onChange={(v) => updateCta({ ...item, external: v })}
              />
            </div>
          )}
        />
      </div>

      <SaveBar slice={{ kind: "hero", data: hero }} resetLabel="Hero" onReset={reset} />
    </div>
  );
}
