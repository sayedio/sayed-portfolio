"use client";

import { TextField } from "@/components/dashboard/forms/TextField";
import { ToggleField } from "@/components/dashboard/forms/ToggleField";
import { FieldArray } from "@/components/dashboard/forms/FieldArray";
import { IconPicker } from "@/components/dashboard/forms/IconPicker";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { SaveBar } from "@/components/dashboard/SaveBar";
import { useDraft } from "@/lib/admin/use-draft";
import { newId } from "@/lib/admin/id";
import type { SideNavItem } from "@/types";

export default function SideNavPage() {
  const [sideNav, setSideNav, reset] = useDraft("sideNav");

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Side Nav"
        description="Vertical icon rail on the left of the public site. Each item links out to a profile or page; only one can be marked active."
      />

      <div className="dash-card">
        <div className="dash-card-title">Status badge</div>
        <div className="dash-form-grid">
          <ToggleField
            label="Show 'Available for Hire' status"
            value={sideNav.showStatus}
            onChange={(v) => setSideNav({ ...sideNav, showStatus: v })}
            hint="Top of the rail. Hidden if disabled."
          />
          <TextField
            label="Status text"
            value={sideNav.statusText}
            onChange={(v) => setSideNav({ ...sideNav, statusText: v })}
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Items</div>
        <div className="dash-card-sub">Order is the order shown in the rail.</div>
        <FieldArray<SideNavItem>
          items={sideNav.items}
          onChange={(items) => setSideNav({ ...sideNav, items })}
          addLabel="Add side nav item"
          getKey={(item) => item.id}
          defaultOpen={() => false}
          titleFor={(item) => item.label || item.id}
          metaFor={(item) => item.href}
          addItem={() => ({
            id: newId("sn"),
            label: "New link",
            href: "https://example.com",
            icon: "HiOutlineGlobeAlt",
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
              <div className="dash-field dash-field--full">
                <IconPicker
                  label="Icon"
                  value={item.icon}
                  onChange={(v) => update({ ...item, icon: v })}
                  hint="Stored as the react-icons component name."
                />
              </div>
              <ToggleField
                label="Mark as currently active"
                value={!!item.isActive}
                onChange={(v) => update({ ...item, isActive: v })}
                hint="Highlights the icon to indicate the current page."
              />
            </div>
          )}
        />
      </div>

      <SaveBar
        slice={{ kind: "sideNav", data: sideNav }}
        resetLabel="Side nav"
        onReset={reset}
      />
    </div>
  );
}
