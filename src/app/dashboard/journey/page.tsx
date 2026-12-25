"use client";

import { TextField } from "@/components/dashboard/forms/TextField";
import { TextareaField } from "@/components/dashboard/forms/TextareaField";
import { FieldArray } from "@/components/dashboard/forms/FieldArray";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { SaveBar } from "@/components/dashboard/SaveBar";
import { useDraft } from "@/lib/admin/use-draft";
import { newId } from "@/lib/admin/id";
import type { JourneyData, JourneyEntry, JourneyTab } from "@/types";
import { ToggleField } from "@/components/dashboard/forms/ToggleField";
import { NumberField } from "@/components/dashboard/forms/NumberField";

export default function JourneyPage() {
  const [journey, setJourney, reset] = useDraft("journey");

  const update = <K extends keyof JourneyData>(key: K, value: JourneyData[K]) =>
    setJourney({ ...journey, [key]: value });

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Journey"
        description="Tabs of experience and education. Each tab is a self-contained list of entries - bullets appear under the title, description under the title for education."
      />

      <div className="dash-card">
        <div className="dash-card-title">Section header</div>
        <div className="dash-form-grid">
          <TextField
            label="Pill"
            value={journey.pill}
            onChange={(v) => update("pill", v)}
          />
          <TextField
            label="Heading"
            value={journey.heading}
            onChange={(v) => update("heading", v)}
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Tabs</div>
        <FieldArray<JourneyTab>
          items={journey.tabs}
          onChange={(tabs) => update("tabs", tabs)}
          addLabel="Add tab"
          getKey={(item) => item.id}
          defaultOpen={() => false}
          titleFor={(item) => item.label || item.id}
          metaFor={(item) => `${item.entries.length} entries`}
          addItem={() => ({
            id: newId("tab"),
            label: "New tab",
            order: journey.tabs.length + 1,
            entries: [],
          })}
          renderBody={(tab, updateTab) => (
            <>
              <div className="dash-form-grid">
                <TextField
                  label="Tab id"
                  value={tab.id}
                  onChange={(v) => updateTab({ ...tab, id: v })}
                  mono
                />
                <TextField
                  label="Label"
                  value={tab.label}
                  onChange={(v) => updateTab({ ...tab, label: v })}
                />
                <NumberField
                  label="Order"
                  value={tab.order}
                  onChange={(v) => updateTab({ ...tab, order: v })}
                  min={1}
                />
              </div>

              <div style={{ marginTop: 6 }}>
                <FieldArray<JourneyEntry>
                  items={tab.entries}
                  onChange={(entries) => updateTab({ ...tab, entries })}
                  addLabel="Add entry"
                  getKey={(item) => item.id}
                  defaultOpen={(item) => item.title.length < 5}
                  titleFor={(item) => item.title || item.id}
                  metaFor={(item) => item.period}
                  addItem={() => ({
                    id: newId("entry"),
                    title: "New entry",
                    organization: "Organization",
                    period: "Year - Year",
                    order: tab.entries.length + 1,
                  })}
                  renderBody={(entry, updateEntry) => (
                    <div className="dash-form-grid">
                      <TextField
                        label="Title"
                        value={entry.title}
                        onChange={(v) => updateEntry({ ...entry, title: v })}
                      />
                      <TextField
                        label="Organization"
                        value={entry.organization}
                        onChange={(v) => updateEntry({ ...entry, organization: v })}
                      />
                      <TextField
                        label="Employment type"
                        value={entry.employmentType ?? ""}
                        onChange={(v) => updateEntry({ ...entry, employmentType: v })}
                        placeholder="Full-time, Internship…"
                      />
                      <TextField
                        label="Period"
                        value={entry.period}
                        onChange={(v) => updateEntry({ ...entry, period: v })}
                        placeholder="2020 - Present"
                      />
                      <TextField
                        label="Location"
                        value={entry.location ?? ""}
                        onChange={(v) => updateEntry({ ...entry, location: v })}
                        placeholder="Dhaka, Bangladesh"
                      />
                      <TextField
                        label="Work mode"
                        value={entry.workMode ?? ""}
                        onChange={(v) => updateEntry({ ...entry, workMode: v })}
                        placeholder="On-site, Remote, Hybrid"
                      />
                      <TextField
                        label="Grade (education)"
                        value={entry.grade ?? ""}
                        onChange={(v) => updateEntry({ ...entry, grade: v })}
                        placeholder="3.91"
                      />
                      <NumberField
                        label="Order"
                        value={entry.order}
                        onChange={(v) => updateEntry({ ...entry, order: v })}
                        min={1}
                      />
                      <ToggleField
                        label="Mark as current"
                        value={!!entry.isCurrent}
                        onChange={(v) => updateEntry({ ...entry, isCurrent: v })}
                      />
                      <div className="dash-field dash-field--full">
                        <TextareaField
                          label="Description (used for education)"
                          value={entry.description ?? ""}
                          onChange={(v) => updateEntry({ ...entry, description: v })}
                          rows={2}
                        />
                      </div>
                      <div className="dash-field dash-field--full">
                        <BulletList
                          bullets={entry.bullets ?? []}
                          onChange={(b) => updateEntry({ ...entry, bullets: b })}
                        />
                      </div>
                      <div className="dash-field dash-field--full">
                        <BulletList
                          label="Skills"
                          addLabel="+ Add skill"
                          bullets={entry.skills ?? []}
                          onChange={(s) => updateEntry({ ...entry, skills: s })}
                        />
                      </div>
                    </div>
                  )}
                />
              </div>
            </>
          )}
        />
      </div>

      <SaveBar slice={{ kind: "journey", data: journey }} resetLabel="Journey" onReset={reset} />
    </div>
  );
}

function BulletList({
  bullets,
  onChange,
  label = "Bullets",
  addLabel = "+ Add bullet",
}: {
  bullets: string[];
  onChange: (next: string[]) => void;
  label?: string;
  addLabel?: string;
}) {
  return (
    <div className="dash-field">
      <div className="dash-label">{label}</div>
      {bullets.map((b, i) => (
        <div
          key={i}
          style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 6 }}
        >
          <input
            type="text"
            className="dash-input"
            value={b}
            onChange={(e) => {
              const copy = bullets.slice();
              copy[i] = e.target.value;
              onChange(copy);
            }}
          />
          <button
            type="button"
            className="dash-btn dash-btn--sm dash-btn--danger"
            onClick={() => onChange(bullets.filter((_, j) => j !== i))}
            aria-label={`Remove ${label.toLowerCase()} item`}
          >
            ×
          </button>
        </div>
      ))}
      <button
        type="button"
        className="dash-btn dash-btn--sm"
        onClick={() => onChange([...bullets, ""])}
      >
        {addLabel}
      </button>
    </div>
  );
}
