"use client";

import { TextField } from "@/components/dashboard/forms/TextField";
import { FieldArray } from "@/components/dashboard/forms/FieldArray";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { SaveBar } from "@/components/dashboard/SaveBar";
import { useDraft } from "@/lib/admin/use-draft";
import { newId } from "@/lib/admin/id";
import type { NavItem } from "@/types";

export default function HeaderPage() {
  const [header, setHeader, reset] = useDraft("header");

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Header"
        description="The top bar logo, primary navigation, the resume CTA and the mobile menu title."
      />

      <div className="dash-card">
        <div className="dash-card-title">Brand & CTA</div>
        <div className="dash-form-grid">
          <TextField
            label="Logo text"
            value={header.logo}
            onChange={(v) => setHeader({ ...header, logo: v })}
            hint="All-caps short wordmark shown at the top-left."
          />
          <TextField
            label="Mobile menu title"
            value={header.mobileMenuTitle}
            onChange={(v) => setHeader({ ...header, mobileMenuTitle: v })}
          />
          <TextField
            label="CTA label"
            value={header.cta.label}
            onChange={(v) => setHeader({ ...header, cta: { ...header.cta, label: v } })}
          />
          <TextField
            label="CTA URL"
            value={header.cta.url}
            onChange={(v) => setHeader({ ...header, cta: { ...header.cta, url: v } })}
            mono
            placeholder="/resume.pdf or https://…"
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Navigation</div>
        <div className="dash-card-sub">
          Order is the order shown in the bar. <code>href</code> is an in-page anchor like{" "}
          <code>#work</code>.
        </div>
        <FieldArray<NavItem>
          items={header.navItems}
          onChange={(items) => setHeader({ ...header, navItems: items })}
          addLabel="Add nav item"
          getKey={(item) => item.id}
          defaultOpen={() => false}
          titleFor={(item) => item.label || item.id || "Untitled"}
          metaFor={(item) => item.href}
          addItem={() => ({
            id: newId("nav"),
            href: "#section",
            label: "New nav item",
          })}
          renderBody={(item, update) => (
            <div className="dash-form-grid">
              <TextField
                label="Label"
                value={item.label}
                onChange={(v) => update({ ...item, label: v })}
              />
              <TextField
                label="Href"
                value={item.href}
                onChange={(v) => update({ ...item, href: v })}
                mono
              />
            </div>
          )}
        />
      </div>

      <SaveBar slice={{ kind: "header", data: header }} resetLabel="Header" onReset={reset} />
    </div>
  );
}
