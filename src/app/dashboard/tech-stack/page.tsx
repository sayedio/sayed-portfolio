"use client";

import { TextField } from "@/components/dashboard/forms/TextField";
import { ColorField } from "@/components/dashboard/forms/ColorField";
import { NumberField } from "@/components/dashboard/forms/NumberField";
import { FieldArray } from "@/components/dashboard/forms/FieldArray";
import { IconPicker } from "@/components/dashboard/forms/IconPicker";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { SaveBar } from "@/components/dashboard/SaveBar";
import { useDraft } from "@/lib/admin/use-draft";
import { newId } from "@/lib/admin/id";
import type { Technology, TechStackData, TechStackRow } from "@/types";

export default function TechStackPage() {
  const [techStack, setTechStack, reset] = useDraft("techStack");

  const update = <K extends keyof TechStackData>(key: K, value: TechStackData[K]) =>
    setTechStack({ ...techStack, [key]: value });

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Tech Stack"
        description="The technologies list and the rows they're arranged in. The order of rows drives the layout of the public brick grid."
      />

      <div className="dash-card">
        <div className="dash-card-title">Section header</div>
        <div className="dash-form-grid">
          <TextField
            label="Pill"
            value={techStack.pill}
            onChange={(v) => update("pill", v)}
          />
          <TextField
            label="Heading"
            value={techStack.heading}
            onChange={(v) => update("heading", v)}
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Technologies</div>
        <FieldArray<Technology>
          items={techStack.technologies}
          onChange={(technologies) => update("technologies", technologies)}
          addLabel="Add technology"
          getKey={(item) => item.id}
          defaultOpen={() => false}
          titleFor={(item) => item.name}
          metaFor={(item) => item.id}
          addItem={() => ({
            id: newId("tech"),
            icon: "HiOutlineCpuChip",
            name: "New tech",
            color: "#FFFFFF",
            order: techStack.technologies.length + 1,
          })}
          renderBody={(item, update) => (
            <div className="dash-form-grid">
              <TextField
                label="Internal id"
                value={item.id}
                onChange={(v) => update({ ...item, id: v })}
                mono
              />
              <TextField
                label="Name"
                value={item.name}
                onChange={(v) => update({ ...item, name: v })}
              />
              <NumberField
                label="Order"
                value={item.order}
                onChange={(v) => update({ ...item, order: v })}
                min={1}
              />
              <ColorField
                label="Brand color"
                value={item.color}
                onChange={(v) => update({ ...item, color: v })}
                hint="Used for the hover ring and the small dot indicator."
              />
              <ColorField
                label="Background (optional)"
                value={item.bg ?? ""}
                onChange={(v) => update({ ...item, bg: v || undefined })}
                hint="If set, the icon is drawn on a filled square in this color."
              />
              <div className="dash-field dash-field--full">
                <IconPicker
                  label="Icon"
                  value={item.icon ?? ""}
                  onChange={(v) => update({ ...item, icon: v })}
                />
              </div>
            </div>
          )}
        />
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Rows</div>
        <div className="dash-card-sub">Each row is a horizontal strip in the brick grid.</div>
        <FieldArray<TechStackRow>
          items={techStack.rows}
          onChange={(rows) => update("rows", rows)}
          addLabel="Add row"
          getKey={(item) => item.id}
          defaultOpen={() => false}
          titleFor={(item) =>
            `Row ${item.order} - ${item.technologyIds.length} techs`
          }
          metaFor={(item) => item.technologyIds.join(", ")}
          addItem={() => ({
            id: newId("row"),
            order: techStack.rows.length + 1,
            technologyIds: [],
          })}
          renderBody={(row, updateRow) => (
            <div className="dash-form-grid">
              <TextField
                label="Row id"
                value={row.id}
                onChange={(v) => updateRow({ ...row, id: v })}
                mono
              />
              <NumberField
                label="Order"
                value={row.order}
                onChange={(v) => updateRow({ ...row, order: v })}
                min={1}
              />
              <div className="dash-field dash-field--full">
                <TechIds
                  ids={row.technologyIds}
                  options={techStack.technologies}
                  onChange={(ids) => updateRow({ ...row, technologyIds: ids })}
                />
              </div>
            </div>
          )}
        />
      </div>

      <SaveBar
        slice={{ kind: "techStack", data: techStack }}
        resetLabel="Tech stack"
        onReset={reset}
      />
    </div>
  );
}

function TechIds({
  ids,
  options,
  onChange,
}: {
  ids: string[];
  options: Technology[];
  onChange: (next: string[]) => void;
}) {
  return (
    <div className="dash-field">
      <div className="dash-label">
        <span>Technology ids in this row</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {options.map((opt) => {
          const on = ids.includes(opt.id);
          return (
            <button
              key={opt.id}
              type="button"
              className={`dash-chip${on ? " is-on" : ""}`}
              onClick={() =>
                onChange(
                  on
                    ? ids.filter((i) => i !== opt.id)
                    : [...ids, opt.id],
                )
              }
            >
              {opt.name}
            </button>
          );
        })}
      </div>
      {options.length === 0 ? (
        <div className="dash-hint">Add technologies first to be able to put them in rows.</div>
      ) : null}
    </div>
  );
}
