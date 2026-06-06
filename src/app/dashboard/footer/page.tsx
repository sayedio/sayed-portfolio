"use client";

import { TextField } from "@/components/dashboard/forms/TextField";
import { FieldArray } from "@/components/dashboard/forms/FieldArray";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { SaveBar } from "@/components/dashboard/SaveBar";
import { useDraft } from "@/lib/admin/use-draft";
import { newId } from "@/lib/admin/id";
import type { FooterLink } from "@/types";

export default function FooterPage() {
  const [footer, setFooter, reset] = useDraft("footer");

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Footer"
        description="Brand text, footer link list and the copyright template. Use {year} as a placeholder for the current year."
      />

      <div className="dash-card">
        <div className="dash-card-title">Brand & copyright</div>
        <div className="dash-form-grid">
          <TextField
            label="Brand"
            value={footer.brand}
            onChange={(v) => setFooter({ ...footer, brand: v })}
            hint="All-caps wordmark shown at the top of the footer."
          />
          <TextField
            label="Copyright template"
            value={footer.copyrightTemplate}
            onChange={(v) => setFooter({ ...footer, copyrightTemplate: v })}
            hint="Use {year} for the current year."
            placeholder="© {year} Sayed. Crafted with passion."
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Links</div>
        <FieldArray<FooterLink>
          items={footer.links}
          onChange={(links) => setFooter({ ...footer, links })}
          addLabel="Add footer link"
          getKey={(item) => item.id}
          defaultOpen={() => false}
          titleFor={(item) => item.label || item.id}
          metaFor={(item) => (item.external ? "external" : "internal")}
          addItem={() => ({
            id: newId("link"),
            label: "New link",
            href: "/",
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
              <label
                className="dash-toggle"
                style={{ gridColumn: "1 / -1", marginTop: 4 }}
              >
                <input
                  type="checkbox"
                  checked={!!item.external}
                  onChange={(e) => update({ ...item, external: e.target.checked })}
                />
                <span className="dash-toggle-track" />
                <span>External (opens in new tab)</span>
              </label>
            </div>
          )}
        />
      </div>

      <SaveBar slice={{ kind: "footer", data: footer }} resetLabel="Footer" onReset={reset} />
    </div>
  );
}
