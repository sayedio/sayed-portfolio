"use client";

import { TextField } from "@/components/dashboard/forms/TextField";
import { TextareaField } from "@/components/dashboard/forms/TextareaField";
import { NumberField } from "@/components/dashboard/forms/NumberField";
import { SelectField } from "@/components/dashboard/forms/SelectField";
import { ToggleField } from "@/components/dashboard/forms/ToggleField";
import { FieldArray } from "@/components/dashboard/forms/FieldArray";
import { ImageField } from "@/components/dashboard/forms/ImageField";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { SaveBar } from "@/components/dashboard/SaveBar";
import { useDraft } from "@/lib/admin/use-draft";
import { newId } from "@/lib/admin/id";
import type {
  Project,
  WorkData,
  ProjectLink,
  ProjectTech,
} from "@/types";

export default function WorkPage() {
  const [work, setWork, reset] = useDraft("work");

  const update = <K extends keyof WorkData>(key: K, value: WorkData[K]) =>
    setWork({ ...work, [key]: value });

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Work / Projects"
        description="Project cards shown in the bento grid. Featured projects are larger; status pills, tech stack icons, and link buttons are all editable here."
      />

      <div className="dash-card">
        <div className="dash-card-title">Section header</div>
        <div className="dash-form-grid">
          <TextField
            label="Pill"
            value={work.pill}
            onChange={(v) => update("pill", v)}
          />
          <TextField
            label="Heading"
            value={work.heading}
            onChange={(v) => update("heading", v)}
          />
          <TextField
            label="Heading accent"
            value={work.headingAccent}
            onChange={(v) => update("headingAccent", v)}
            hint="The gradient-coloured tail of the heading."
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Archive CTA</div>
        <div className="dash-form-grid">
          <TextField
            label="Counter"
            value={work.archive.counter}
            onChange={(v) => update("archive", { ...work.archive, counter: v })}
            placeholder="100+"
          />
          <TextField
            label="Title"
            value={work.archive.title}
            onChange={(v) => update("archive", { ...work.archive, title: v })}
          />
          <div className="dash-field dash-field--full">
            <TextareaField
              label="Description"
              value={work.archive.description}
              onChange={(v) =>
                update("archive", { ...work.archive, description: v })
              }
              rows={2}
            />
          </div>
          <TextField
            label="CTA label"
            value={work.archive.cta}
            onChange={(v) => update("archive", { ...work.archive, cta: v })}
          />
          <TextField
            label="CTA href"
            value={work.archive.href}
            onChange={(v) => update("archive", { ...work.archive, href: v })}
            mono
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Projects</div>
        <FieldArray<Project>
          items={work.projects}
          onChange={(projects) => update("projects", projects)}
          addLabel="Add project"
          getKey={(item) => item.id}
          defaultOpen={() => false}
          titleFor={(item) => item.title || item.id}
          metaFor={(item) => `${item.size} · ${item.status}`}
          addItem={() => ({
            id: newId("proj"),
            number: String(work.projects.length + 1).padStart(2, "0"),
            title: "New project",
            tagline: "",
            description: "",
            image: "https://picsum.photos/seed/new/1200/800",
            status: "live",
            year: String(new Date().getFullYear()),
            category: "Project",
            size: "small",
            techStack: [],
            links: [],
            featured: false,
            order: work.projects.length + 1,
          })}
          renderBody={(item, updateItem) => (
            <div className="dash-form-grid">
              <TextField
                label="Title"
                value={item.title}
                onChange={(v) => updateItem({ ...item, title: v })}
              />
              <TextField
                label="Number"
                value={item.number}
                onChange={(v) => updateItem({ ...item, number: v })}
                mono
              />
              <TextField
                label="Tagline"
                value={item.tagline}
                onChange={(v) => updateItem({ ...item, tagline: v })}
              />
              <TextField
                label="Category"
                value={item.category}
                onChange={(v) => updateItem({ ...item, category: v })}
                placeholder="AI · NLP"
              />
              <TextField
                label="Year"
                value={item.year}
                onChange={(v) => updateItem({ ...item, year: v })}
                mono
              />
              <SelectField
                label="Status"
                value={item.status}
                onChange={(v) => updateItem({ ...item, status: v })}
                options={[
                  { value: "live", label: "Live" },
                  { value: "beta", label: "Beta" },
                  { value: "archived", label: "Archived" },
                ]}
              />
              <SelectField
                label="Size"
                value={item.size}
                onChange={(v) => updateItem({ ...item, size: v })}
                options={[
                  { value: "featured", label: "Featured (large)" },
                  { value: "medium", label: "Medium" },
                  { value: "small", label: "Small" },
                ]}
              />
              <NumberField
                label="Order"
                value={item.order}
                onChange={(v) => updateItem({ ...item, order: v })}
                min={1}
              />
              <ToggleField
                label="Mark as featured"
                value={item.featured}
                onChange={(v) => updateItem({ ...item, featured: v })}
              />
              <div className="dash-field dash-field--full">
                <TextareaField
                  label="Description"
                  value={item.description}
                  onChange={(v) => updateItem({ ...item, description: v })}
                  rows={3}
                />
              </div>
              <div className="dash-field dash-field--full">
                <ImageField
                  label="Cover image"
                  value={item.image}
                  onChange={(v) => updateItem({ ...item, image: v })}
                  hint="Use a remote URL (e.g. picsum.photos) or /uploads/... once uploads are wired up."
                />
              </div>
              <div className="dash-field dash-field--full">
                <TechStackEditor
                  items={item.techStack}
                  onChange={(t) => updateItem({ ...item, techStack: t })}
                />
              </div>
              <div className="dash-field dash-field--full">
                <LinksEditor
                  items={item.links}
                  onChange={(l) => updateItem({ ...item, links: l })}
                />
              </div>
            </div>
          )}
        />
      </div>

      <SaveBar slice={{ kind: "work", data: work }} resetLabel="Projects" onReset={reset} />
    </div>
  );
}

function TechStackEditor({
  items,
  onChange,
}: {
  items: ProjectTech[];
  onChange: (next: ProjectTech[]) => void;
}) {
  return (
    <div className="dash-field">
      <div className="dash-label">Tech stack</div>
      {items.map((t, i) => (
        <div
          key={i}
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 6, marginBottom: 6 }}
        >
          <input
            type="text"
            className="dash-input"
            value={t.icon}
            onChange={(e) => {
              const copy = items.slice();
              copy[i] = { ...t, icon: e.target.value };
              onChange(copy);
            }}
            placeholder="Icon (e.g. SiReact)"
          />
          <input
            type="text"
            className="dash-input"
            value={t.name}
            onChange={(e) => {
              const copy = items.slice();
              copy[i] = { ...t, name: e.target.value };
              onChange(copy);
            }}
            placeholder="Name"
          />
          <button
            type="button"
            className="dash-btn dash-btn--sm dash-btn--danger"
            onClick={() => onChange(items.filter((_, j) => j !== i))}
            aria-label="Remove"
          >
            ×
          </button>
        </div>
      ))}
      <button
        type="button"
        className="dash-btn dash-btn--sm"
        onClick={() => onChange([...items, { icon: "", name: "" }])}
      >
        + Add tech
      </button>
    </div>
  );
}

function LinksEditor({
  items,
  onChange,
}: {
  items: ProjectLink[];
  onChange: (next: ProjectLink[]) => void;
}) {
  return (
    <div className="dash-field">
      <div className="dash-label">Links</div>
      {items.map((l, i) => (
        <div
          key={i}
          style={{ display: "grid", gridTemplateColumns: "120px 1fr auto", gap: 6, marginBottom: 6 }}
        >
          <select
            className="dash-select"
            value={l.type}
            onChange={(e) => {
              const copy = items.slice();
              copy[i] = { ...l, type: e.target.value as ProjectLink["type"] };
              onChange(copy);
            }}
          >
            <option value="live">live</option>
            <option value="code">code</option>
          </select>
          <input
            type="text"
            className="dash-input"
            value={l.url}
            onChange={(e) => {
              const copy = items.slice();
              copy[i] = { ...l, url: e.target.value };
              onChange(copy);
            }}
          />
          <button
            type="button"
            className="dash-btn dash-btn--sm dash-btn--danger"
            onClick={() => onChange(items.filter((_, j) => j !== i))}
            aria-label="Remove"
          >
            ×
          </button>
        </div>
      ))}
      <button
        type="button"
        className="dash-btn dash-btn--sm"
        onClick={() => onChange([...items, { type: "live", url: "" }])}
      >
        + Add link
      </button>
    </div>
  );
}
