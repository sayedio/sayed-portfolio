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
import type { BlogPost, BlogCoverType, LabData } from "@/types";

const COVER_TYPES: { value: BlogCoverType; label: string; hint: string }[] = [
  { value: "vercel", label: "Vercel (brand mark + label)", hint: "Shows a Vercel mark with the iconLabel." },
  { value: "twitter", label: "Twitter (mock tweet card)", hint: "Shows a stylized X / Twitter card." },
  { value: "icon-svg", label: "Icon SVG (path strings)", hint: "Renders a stroke icon from a custom SVG path." },
  { value: "icon-box", label: "Icon box (text initials)", hint: "Renders two-letter initials on a tinted square." },
  { value: "image", label: "Image", hint: "Plain remote image." },
  { value: "none", label: "None", hint: "No cover at all." },
];

export default function BlogPage() {
  const [lab, setLab, reset] = useDraft("lab");

  const update = <K extends keyof LabData>(key: K, value: LabData[K]) =>
    setLab({ ...lab, [key]: value });

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Blog / Lab"
        description="Cards rendered in the Lab section. Each post has a cover type that picks the rendering style."
      />

      <div className="dash-card">
        <div className="dash-card-title">Section header</div>
        <div className="dash-form-grid">
          <TextField
            label="Pill"
            value={lab.pill}
            onChange={(v) => update("pill", v)}
          />
          <TextField
            label="Heading"
            value={lab.heading}
            onChange={(v) => update("heading", v)}
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Posts</div>
        <FieldArray<BlogPost>
          items={lab.posts}
          onChange={(posts) => update("posts", posts)}
          addLabel="Add post"
          getKey={(item) => item.id}
          defaultOpen={() => false}
          titleFor={(item) => item.title || item.id}
          metaFor={(item) => item.date}
          addItem={() => ({
            id: newId("post"),
            slug: `post-${lab.posts.length + 1}`,
            title: "New post",
            date: new Date().toLocaleDateString("en-GB"),
            cover: { type: "none" },
            order: lab.posts.length + 1,
          })}
          renderBody={(item, updateItem) => (
            <div className="dash-form-grid">
              <TextField
                label="Title"
                value={item.title}
                onChange={(v) => updateItem({ ...item, title: v })}
              />
              <TextField
                label="Slug"
                value={item.slug}
                onChange={(v) => updateItem({ ...item, slug: v })}
                mono
              />
              <TextField
                label="Date"
                value={item.date}
                onChange={(v) => updateItem({ ...item, date: v })}
                placeholder="24.07.2025"
              />
              <NumberField
                label="Order"
                value={item.order}
                onChange={(v) => updateItem({ ...item, order: v })}
                min={1}
              />
              <ToggleField
                label="Mark as new"
                value={!!item.isNew}
                onChange={(v) => updateItem({ ...item, isNew: v })}
              />
              <SelectField
                label="Cover type"
                value={item.cover.type}
                onChange={(v) =>
                  updateItem({
                    ...item,
                    cover: coverForType(item.cover, v),
                  })
                }
                options={COVER_TYPES}
                hint={COVER_TYPES.find((c) => c.value === item.cover.type)?.hint}
              />
              {item.cover.type === "vercel" ? (
                <TextField
                  label="Icon label"
                  value={item.cover.iconLabel ?? ""}
                  onChange={(v) =>
                    updateItem({ ...item, cover: { ...item.cover, iconLabel: v } })
                  }
                />
              ) : null}
              {item.cover.type === "icon-svg" ? (
                <div className="dash-field dash-field--full">
                  <TextareaField
                    label="SVG path"
                    value={item.cover.iconSvg ?? ""}
                    onChange={(v) =>
                      updateItem({ ...item, cover: { ...item.cover, iconSvg: v } })
                    }
                    rows={3}
                    hint="Raw SVG path data. May include multiple <path d='…'/> segments."
                  />
                </div>
              ) : null}
              {item.cover.type === "image" ? (
                <div className="dash-field dash-field--full">
                  <ImageField
                    label="Cover image"
                    value={item.cover.image ?? ""}
                    onChange={(v) =>
                      updateItem({ ...item, cover: { ...item.cover, image: v } })
                    }
                  />
                </div>
              ) : null}
              <div className="dash-field dash-field--full">
                <TextareaField
                  label="Excerpt"
                  value={item.excerpt ?? ""}
                  onChange={(v) => updateItem({ ...item, excerpt: v })}
                  rows={2}
                />
              </div>
              <div className="dash-field dash-field--full">
                <TextareaField
                  label="Tags (comma-separated)"
                  value={(item.tags ?? []).join(", ")}
                  onChange={(v) =>
                    updateItem({
                      ...item,
                      tags: v
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean),
                    })
                  }
                  rows={1}
                />
              </div>
            </div>
          )}
        />
      </div>

      <SaveBar slice={{ kind: "lab", data: lab }} resetLabel="Blog / Lab" onReset={reset} />
    </div>
  );
}

function coverForType(cover: BlogPost["cover"], type: BlogCoverType): BlogPost["cover"] {
  if (cover.type === type) return cover;
  switch (type) {
    case "vercel":
      return { type, iconLabel: cover.iconLabel ?? "Vercel" };
    case "twitter":
      return { type };
    case "icon-svg":
      return { type, iconSvg: cover.iconSvg ?? "" };
    case "icon-box":
      return { type };
    case "image":
      return { type, image: cover.image ?? "" };
    case "none":
    default:
      return { type: "none" };
  }
}
