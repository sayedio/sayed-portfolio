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
  ProjectFeature,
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
        description="Project cards shown in the bento grid. Featured projects appear on the home page (max 4). Every project gets its own case-study page at /archive/[id]."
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
            images: ["https://picsum.photos/seed/new/1600/1000"],
            status: "live",
            year: String(new Date().getFullYear()),
            category: "Project",
            size: "small",
            techStack: [],
            links: [],
            features: [],
            futureUpgrades: [],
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
                hint="Up to 4 featured projects appear on the home page."
              />
              <div className="dash-field dash-field--full">
                <TextField
                  label="Role"
                  value={item.role ?? ""}
                  onChange={(v) => updateItem({ ...item, role: v })}
                  placeholder="Lead Engineer"
                />
              </div>
              <div className="dash-field dash-field--full">
                <TextField
                  label="Client"
                  value={item.client ?? ""}
                  onChange={(v) => updateItem({ ...item, client: v })}
                  placeholder="Personal"
                />
              </div>
              <div className="dash-field dash-field--full">
                <TextField
                  label="Services (comma-separated)"
                  value={(item.services ?? []).join(", ")}
                  onChange={(v) =>
                    updateItem({
                      ...item,
                      services: v
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  hint="Shown as pills on the case-study info bar and on the archive list."
                />
              </div>
              <div className="dash-field dash-field--full">
                <TextareaField
                  label="Description (use blank lines to split paragraphs)"
                  value={item.description}
                  onChange={(v) => updateItem({ ...item, description: v })}
                  rows={5}
                  hint="Long-form description for the case-study 'Story' section."
                />
              </div>
              <div className="dash-field dash-field--full">
                <ImageField
                  label="Cover image"
                  value={item.image}
                  onChange={(v) => updateItem({ ...item, image: v })}
                  hint="Used as the card thumbnail on the home page and the archive list."
                />
              </div>
              <div className="dash-field dash-field--full">
                <ImagesEditor
                  images={item.images ?? []}
                  onChange={(images) =>
                    updateItem({ ...item, images, image: images[0] ?? item.image })
                  }
                />
              </div>
              <div className="dash-field dash-field--full">
                <FeaturesEditor
                  items={item.features ?? []}
                  onChange={(f) => updateItem({ ...item, features: f })}
                />
              </div>
              <div className="dash-field dash-field--full">
                <TechStackEditor
                  items={item.techStack}
                  onChange={(t) => updateItem({ ...item, techStack: t })}
                />
              </div>
              <div className="dash-field dash-field--full">
                <FutureUpgradesEditor
                  items={item.futureUpgrades ?? []}
                  onChange={(u) => updateItem({ ...item, futureUpgrades: u })}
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

function ImagesEditor({
  images,
  onChange,
}: {
  images: string[];
  onChange: (next: string[]) => void;
}) {
  return (
    <div className="dash-field">
      <div className="dash-label">
        Gallery images
        <span className="dash-label-hint">
          {images.length} {images.length === 1 ? "image" : "images"}
        </span>
      </div>
      {images.map((src, i) => (
        <div
          key={`${src}-${i}`}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto auto",
            gap: 6,
            marginBottom: 6,
            alignItems: "center",
          }}
        >
          <input
            type="text"
            className="dash-input"
            value={src}
            onChange={(e) => {
              const copy = images.slice();
              copy[i] = e.target.value;
              onChange(copy);
            }}
            placeholder="https://picsum.photos/seed/…"
            style={{ fontFamily: "ui-monospace, SFMono-Regular, monospace", fontSize: 12.5 }}
          />
          <button
            type="button"
            className="dash-btn dash-btn--sm"
            onClick={() => {
              if (i === 0) return;
              const copy = images.slice();
              [copy[i - 1], copy[i]] = [copy[i], copy[i - 1]];
              onChange(copy);
            }}
            disabled={i === 0}
            aria-label="Move up"
            title="Move up"
          >
            ↑
          </button>
          <button
            type="button"
            className="dash-btn dash-btn--sm dash-btn--danger"
            onClick={() => onChange(images.filter((_, j) => j !== i))}
            aria-label="Remove"
            title="Remove"
          >
            ×
          </button>
        </div>
      ))}
      <button
        type="button"
        className="dash-btn dash-btn--sm"
        onClick={() => onChange([...images, ""])}
      >
        + Add image
      </button>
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
          style={{ display: "grid", gridTemplateColumns: "100px 120px 1fr auto", gap: 6, marginBottom: 6 }}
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
            value={l.label ?? ""}
            placeholder="Label"
            aria-label="Link label"
            onChange={(e) => {
              const copy = items.slice();
              copy[i] = { ...l, label: e.target.value || undefined };
              onChange(copy);
            }}
          />
          <input
            type="text"
            className="dash-input"
            placeholder="https://"
            aria-label="Link URL"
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

function FeaturesEditor({
  items,
  onChange,
}: {
  items: ProjectFeature[];
  onChange: (next: ProjectFeature[]) => void;
}) {
  return (
    <div className="dash-field">
      <div className="dash-label">
        Key features
        <span className="dash-label-hint">
          {items.length} {items.length === 1 ? "feature" : "features"}
        </span>
      </div>
      {items.map((f, i) => (
        <div
          key={i}
          className="dash-feature-row"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr",
            gap: 6,
            marginBottom: 6,
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr auto",
              gap: 6,
            }}
          >
            <input
              type="text"
              className="dash-input"
              value={f.title}
              onChange={(e) => {
                const copy = items.slice();
                copy[i] = { ...f, title: e.target.value };
                onChange(copy);
              }}
              placeholder="Title (e.g. Streaming inference)"
              style={{ gridColumn: "1 / 3" }}
            />
            <button
              type="button"
              className="dash-btn dash-btn--sm dash-btn--danger"
              onClick={() => onChange(items.filter((_, j) => j !== i))}
              aria-label="Remove feature"
              title="Remove"
            >
              ×
            </button>
            <input
              type="text"
              className="dash-input"
              value={f.icon ?? ""}
              onChange={(e) => {
                const copy = items.slice();
                copy[i] = { ...f, icon: e.target.value };
                onChange(copy);
              }}
              placeholder="Icon (e.g. HiOutlineSparkles)"
              style={{ gridColumn: "1 / 2" }}
            />
            <input
              type="text"
              className="dash-input"
              value={f.body}
              onChange={(e) => {
                const copy = items.slice();
                copy[i] = { ...f, body: e.target.value };
                onChange(copy);
              }}
              placeholder="One-line description"
              style={{ gridColumn: "1 / 3", gridRow: "2" }}
            />
          </div>
        </div>
      ))}
      <button
        type="button"
        className="dash-btn dash-btn--sm"
        onClick={() =>
          onChange([...items, { title: "", body: "", icon: "HiOutlineSparkles" }])
        }
      >
        + Add feature
      </button>
    </div>
  );
}

function FutureUpgradesEditor({
  items,
  onChange,
}: {
  items: string[];
  onChange: (next: string[]) => void;
}) {
  return (
    <div className="dash-field">
      <div className="dash-label">
        Future upgrades (What&apos;s next)
        <span className="dash-label-hint">
          {items.length} {items.length === 1 ? "item" : "items"}
        </span>
      </div>
      {items.map((u, i) => (
        <div
          key={i}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: 6,
            marginBottom: 6,
            alignItems: "center",
          }}
        >
          <input
            type="text"
            className="dash-input"
            value={u}
            onChange={(e) => {
              const copy = items.slice();
              copy[i] = e.target.value;
              onChange(copy);
            }}
            placeholder="e.g. WebGPU inference path for desktop browsers"
          />
          <button
            type="button"
            className="dash-btn dash-btn--sm dash-btn--danger"
            onClick={() => onChange(items.filter((_, j) => j !== i))}
            aria-label="Remove"
            title="Remove"
          >
            ×
          </button>
        </div>
      ))}
      <button
        type="button"
        className="dash-btn dash-btn--sm"
        onClick={() => onChange([...items, ""])}
      >
        + Add upgrade
      </button>
    </div>
  );
}
