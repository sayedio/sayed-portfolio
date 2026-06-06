"use client";

import { TextField } from "@/components/dashboard/forms/TextField";
import { TextareaField } from "@/components/dashboard/forms/TextareaField";
import { ToggleField } from "@/components/dashboard/forms/ToggleField";
import { SelectField } from "@/components/dashboard/forms/SelectField";
import { FieldArray } from "@/components/dashboard/forms/FieldArray";
import { NumberField } from "@/components/dashboard/forms/NumberField";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { SaveBar } from "@/components/dashboard/SaveBar";
import { useDraft } from "@/lib/admin/use-draft";
import { newId } from "@/lib/admin/id";
import type { AboutButton, AboutData, AboutParagraph, AboutStat } from "@/types";

export default function AboutPage() {
  const [about, setAbout, reset] = useDraft("about");

  const update = <K extends keyof AboutData>(key: K, value: AboutData[K]) =>
    setAbout({ ...about, [key]: value });

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="About"
        description="Bio paragraphs, CTA buttons, GitHub activity card and the three stat tiles below it."
      />

      <div className="dash-card">
        <div className="dash-card-title">Section header</div>
        <div className="dash-form-grid">
          <TextField
            label="Pill"
            value={about.pill}
            onChange={(v) => update("pill", v)}
          />
          <TextField
            label="Heading"
            value={about.heading}
            onChange={(v) => update("heading", v)}
          />
          <TextField
            label="GitHub username"
            value={about.githubUsername}
            onChange={(v) => update("githubUsername", v)}
            mono
            hint="Used by the activity graph (no token needed for the public card)."
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Paragraphs</div>
        <div className="dash-card-sub">Shown one after the other; order is preserved.</div>
        <FieldArray<AboutParagraph>
          items={about.paragraphs}
          onChange={(paragraphs) => update("paragraphs", paragraphs)}
          addLabel="Add paragraph"
          getKey={(item) => item.id}
          defaultOpen={(item) => item.text.length > 80}
          titleFor={(item) =>
            item.text.length > 80 ? item.text.slice(0, 80) + "…" : item.text
          }
          metaFor={(item) => `Order ${item.order}`}
          addItem={() => ({ id: newId("p"), text: "", order: about.paragraphs.length + 1 })}
          renderBody={(item, update) => (
            <div className="dash-form-grid">
              <div className="dash-field dash-field--full">
                <TextareaField
                  label="Text"
                  value={item.text}
                  onChange={(v) => update({ ...item, text: v })}
                  rows={3}
                />
              </div>
              <NumberField
                label="Order"
                value={item.order}
                onChange={(v) => update({ ...item, order: v })}
                min={1}
              />
            </div>
          )}
        />
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Buttons</div>
        <FieldArray<AboutButton>
          items={about.buttons}
          onChange={(buttons) => update("buttons", buttons)}
          addLabel="Add button"
          getKey={(item) => item.id}
          defaultOpen={() => false}
          titleFor={(item) => item.label || item.id}
          metaFor={(item) => item.variant}
          addItem={() => ({
            id: newId("btn"),
            label: "New button",
            url: "#",
            variant: "primary",
          })}
          renderBody={(item, update) => (
            <div className="dash-form-grid">
              <TextField
                label="Label"
                value={item.label}
                onChange={(v) => update({ ...item, label: v })}
              />
              <TextField
                label="URL"
                value={item.url}
                onChange={(v) => update({ ...item, url: v })}
                mono
              />
              <SelectField
                label="Variant"
                value={item.variant}
                onChange={(v) => update({ ...item, variant: v })}
                options={[
                  { value: "primary", label: "Primary" },
                  { value: "secondary", label: "Secondary" },
                ]}
              />
              <ToggleField
                label="Open in new tab"
                value={!!item.external}
                onChange={(v) => update({ ...item, external: v })}
              />
            </div>
          )}
        />
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">GitHub activity card</div>
        <div className="dash-form-grid">
          <ToggleField
            label="Enabled"
            value={about.githubActivity.enabled}
            onChange={(v) =>
              update("githubActivity", { ...about.githubActivity, enabled: v })
            }
          />
          <TextField
            label="Card title"
            value={about.githubActivity.cardTitle}
            onChange={(v) =>
              update("githubActivity", { ...about.githubActivity, cardTitle: v })
            }
          />
          <TextField
            label="Contribution label"
            value={about.githubActivity.contributionLabel}
            onChange={(v) =>
              update("githubActivity", {
                ...about.githubActivity,
                contributionLabel: v,
              })
            }
            hint="e.g. 'contributions in the last year'"
          />
          <ToggleField
            label="Use random fallback when the API is unavailable"
            value={about.githubActivity.fallbackRandom}
            onChange={(v) =>
              update("githubActivity", {
                ...about.githubActivity,
                fallbackRandom: v,
              })
            }
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Stat cards</div>
        <div className="dash-card-sub">The three small tiles rendered under the bio.</div>
        <FieldArray<AboutStat>
          items={about.stats}
          onChange={(stats) => update("stats", stats)}
          addLabel="Add stat"
          getKey={(item) => item.id}
          defaultOpen={() => false}
          titleFor={(item) => item.value}
          metaFor={(item) => item.highlight ?? "neutral"}
          addItem={() => ({
            id: newId("stat"),
            value: "0",
            label: "New\nstat",
            highlight: "neutral",
          })}
          renderBody={(item, update) => (
            <div className="dash-form-grid">
              <TextField
                label="Value"
                value={item.value}
                onChange={(v) => update({ ...item, value: v })}
                hint="The big number / word (e.g. 108+)."
              />
              <div className="dash-field dash-field--full">
                <TextareaField
                  label="Label"
                  value={item.label}
                  onChange={(v) => update({ ...item, label: v })}
                  rows={2}
                  hint="Use newline (\n) to split into two lines."
                />
              </div>
              <SelectField
                label="Highlight style"
                value={item.highlight ?? "neutral"}
                onChange={(v) => update({ ...item, highlight: v })}
                options={[
                  { value: "live", label: "Live" },
                  { value: "neutral", label: "Neutral" },
                  { value: "current", label: "Current" },
                ]}
              />
            </div>
          )}
        />
      </div>

      <SaveBar slice={{ kind: "about", data: about }} resetLabel="About" onReset={reset} />
    </div>
  );
}
