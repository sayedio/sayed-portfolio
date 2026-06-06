"use client";

import { useMemo } from "react";
import { TextField } from "@/components/dashboard/forms/TextField";
import { NumberField } from "@/components/dashboard/forms/NumberField";
import { SelectField } from "@/components/dashboard/forms/SelectField";
import { ToggleField } from "@/components/dashboard/forms/ToggleField";
import { FieldArray } from "@/components/dashboard/forms/FieldArray";
import { ImageField } from "@/components/dashboard/forms/ImageField";
import { BlockList } from "@/components/dashboard/forms/BlockList";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { SaveBar } from "@/components/dashboard/SaveBar";
import { useDraft } from "@/lib/admin/use-draft";
import { newId } from "@/lib/admin/id";
import type { BlogCoverType, BlogPost, LabData } from "@/types";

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

  const featuredCount = useMemo(
    () => lab.posts.filter((p) => p.featured).length,
    [lab.posts],
  );

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Blog / Lab"
        description="Cards rendered in the Lab section. Toggle Featured on each post to control which 4 appear on the home page. You must have at least 4 posts in total."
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

      <div
        className="dash-card"
        style={{
          marginTop: 16,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div style={{ flex: 1 }}>
          <div className="dash-card-title" style={{ marginBottom: 4 }}>
            Home page featured posts
          </div>
          <div className="dash-card-sub">
            {featuredCount} of {lab.posts.length} posts marked as featured.
            The home page shows up to 4 of them in <code>order</code> order.
          </div>
        </div>
        <div
          className={`dash-featured-pill ${
            lab.posts.length < 4 ? "is-warn" : "is-ok"
          }`}
        >
          {lab.posts.length < 4
            ? `Min 4 required · ${lab.posts.length} / 4`
            : `${lab.posts.length} posts`}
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
          metaFor={(item) =>
            `${item.date}${item.featured ? " · featured" : ""}${
              item.readMinutes ? ` · ${item.readMinutes} min` : ""
            }`
          }
          addItem={() => ({
            id: newId("post"),
            slug: `post-${lab.posts.length + 1}`,
            title: "New post",
            date: new Date().toLocaleDateString("en-GB"),
            readMinutes: 1,
            featured: false,
            excerpt: "",
            tags: [],
            cover: { type: "none" },
            body: [
              { type: "paragraph", text: "Start writing your post here." },
            ],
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
                hint="Used in the URL. Lowercase, hyphens, no spaces."
              />
              <TextField
                label="Date"
                value={item.date}
                onChange={(v) => updateItem({ ...item, date: v })}
                placeholder="24.07.2025"
              />
              <NumberField
                label="Read time (minutes)"
                value={item.readMinutes ?? 0}
                onChange={(v) => updateItem({ ...item, readMinutes: v })}
                min={0}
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
                hint="Shows a small blue dot next to the title."
              />
              <ToggleField
                label="Featured on home page"
                value={!!item.featured}
                onChange={(v) => updateItem({ ...item, featured: v })}
                hint="Home page Lab shows up to 4 featured posts."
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
                  <TextField
                    label="SVG path"
                    value={item.cover.iconSvg ?? ""}
                    onChange={(v) =>
                      updateItem({ ...item, cover: { ...item.cover, iconSvg: v } })
                    }
                    mono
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
                <TextField
                  label="Excerpt"
                  value={item.excerpt}
                  onChange={(v) => updateItem({ ...item, excerpt: v })}
                  hint="One-line summary used on cards and meta description."
                />
              </div>
              <TextField
                label="Author (optional)"
                value={item.author ?? ""}
                onChange={(v) => updateItem({ ...item, author: v })}
                hint="Falls back to the site author when empty."
              />
              <div className="dash-field dash-field--full">
                <TextField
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
                  hint="Tag chips appear on the blog index (used for filtering)."
                />
              </div>
              <div className="dash-field dash-field--full">
                <div className="dash-block-section-title">Body blocks</div>
                <BlockList
                  blocks={item.body}
                  onChange={(body) => updateItem({ ...item, body })}
                />
              </div>
            </div>
          )}
        />
      </div>

      <SaveBar
        slice={{ kind: "lab", data: lab }}
        resetLabel="Blog / Lab"
        onReset={reset}
      />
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
