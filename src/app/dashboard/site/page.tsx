"use client";

import { SelectField } from "@/components/dashboard/forms/SelectField";
import { TextField } from "@/components/dashboard/forms/TextField";
import { TextareaField } from "@/components/dashboard/forms/TextareaField";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { SaveBar } from "@/components/dashboard/SaveBar";
import { useDraft } from "@/lib/admin/use-draft";

export default function SitePage() {
  const [site, setSite, reset] = useDraft("site");

  const update = <K extends keyof typeof site>(key: K, value: (typeof site)[K]) =>
    setSite({ ...site, [key]: value });

  return (
    <div>
      <PageHeader
        eyebrow="At a Glance"
        title="Site Settings"
        description="Top-level metadata used by the root layout, header, footer and SEO. Changes here affect the public title bar, og:image, and theme defaults."
      />

      <div className="dash-card">
        <div className="dash-card-title">Identity</div>
        <div className="dash-card-sub">Brand name, display title, tagline and short name.</div>
        <div className="dash-form-grid">
          <TextField
            label="Name"
            value={site.name}
            onChange={(v) => update("name", v)}
            hint="Used by the contact section, footer, and most copy."
          />
          <TextField
            label="Short name"
            value={site.shortName}
            onChange={(v) => update("shortName", v)}
            hint="All-caps 3–6 character form, shown in tight spaces."
          />
          <TextField
            label="Title"
            value={site.title}
            onChange={(v) => update("title", v)}
            hint="Browser tab + search engine title."
            rightHint="SEO"
          />
          <TextField
            label="Tagline"
            value={site.tagline}
            onChange={(v) => update("tagline", v)}
            hint="The one-liner under your name on the hero."
          />
          <TextareaField
            label="Description"
            value={site.description}
            onChange={(v) => update("description", v)}
            rows={3}
            hint="Used for search snippets and social cards."
            rightHint="SEO"
          />
          <TextField
            label="URL"
            value={site.url}
            onChange={(v) => update("url", v)}
            mono
            hint="Canonical URL of the site (no trailing slash)."
            rightHint="SEO"
          />
          <TextField
            label="OG Image"
            value={site.ogImage ?? ""}
            onChange={(v) => update("ogImage", v)}
            mono
            placeholder="/og.png"
            hint="Absolute path or URL to the social card image."
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Author</div>
        <div className="dash-card-sub">Details shown in the contact section and metadata.</div>
        <div className="dash-form-grid">
          <TextField
            label="Name"
            value={site.author.name}
            onChange={(v) => update("author", { ...site.author, name: v })}
          />
          <TextField
            label="Role"
            value={site.author.role}
            onChange={(v) => update("author", { ...site.author, role: v })}
          />
          <TextField
            label="Email"
            value={site.author.email ?? ""}
            onChange={(v) => update("author", { ...site.author, email: v })}
            type="email"
          />
          <TextField
            label="Phone"
            value={site.author.phone ?? ""}
            onChange={(v) => update("author", { ...site.author, phone: v })}
            type="tel"
          />
          <TextField
            label="Location"
            value={site.author.location ?? ""}
            onChange={(v) => update("author", { ...site.author, location: v })}
            hint="e.g. Remote · Worldwide"
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Theme</div>
        <div className="dash-card-sub">Default theme and the localStorage key used by the toggle.</div>
        <div className="dash-form-grid">
          <SelectField
            label="Default theme"
            value={site.theme.default}
            onChange={(v) => update("theme", { ...site.theme, default: v })}
            options={[
              { value: "dark", label: "Dark" },
              { value: "light", label: "Light" },
            ]}
            hint="What first-time visitors see (until they toggle)."
          />
          <TextField
            label="Storage key"
            value={site.theme.storageKey}
            onChange={(v) => update("theme", { ...site.theme, storageKey: v })}
            mono
            hint="localStorage key used by the theme toggle."
          />
        </div>
      </div>

      <SaveBar slice={{ kind: "site", data: site }} resetLabel="Site settings" onReset={reset} />
    </div>
  );
}
