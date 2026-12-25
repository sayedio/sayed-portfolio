"use client";

import { TextField } from "@/components/dashboard/forms/TextField";
import { NumberField } from "@/components/dashboard/forms/NumberField";
import { TextareaField } from "@/components/dashboard/forms/TextareaField";
import { ToggleField } from "@/components/dashboard/forms/ToggleField";
import { FieldArray } from "@/components/dashboard/forms/FieldArray";
import { SelectField } from "@/components/dashboard/forms/SelectField";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { SaveBar } from "@/components/dashboard/SaveBar";
import { useDraft } from "@/lib/admin/use-draft";
import { newId } from "@/lib/admin/id";
import { useSlice } from "@/lib/admin/editor";
import type { ContactData, ContactSocial } from "@/types";

export default function ContactPage() {
  const [contact, setContact, reset] = useDraft("contact");
  const socials = useSlice("socials");

  const update = <K extends keyof ContactData>(key: K, value: ContactData[K]) =>
    setContact({ ...contact, [key]: value });

  return (
    <div>
      <PageHeader
        eyebrow="Content"
        title="Contact"
        description="Form labels, placeholders, status / response info cards, and the small social row inside the response card."
      />

      <div className="dash-card">
        <div className="dash-card-title">Section header</div>
        <div className="dash-form-grid">
          <TextField
            label="Pill"
            value={contact.pill}
            onChange={(v) => update("pill", v)}
          />
          <TextField
            label="Heading"
            value={contact.heading}
            onChange={(v) => update("heading", v)}
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Form labels & placeholders</div>
        <div className="dash-form-grid">
          <TextField
            label="Name label"
            value={contact.form.nameLabel}
            onChange={(v) => update("form", { ...contact.form, nameLabel: v })}
          />
          <TextField
            label="Name placeholder"
            value={contact.form.namePlaceholder}
            onChange={(v) => update("form", { ...contact.form, namePlaceholder: v })}
          />
          <TextField
            label="Email label"
            value={contact.form.emailLabel}
            onChange={(v) => update("form", { ...contact.form, emailLabel: v })}
          />
          <TextField
            label="Email placeholder"
            value={contact.form.emailPlaceholder}
            onChange={(v) => update("form", { ...contact.form, emailPlaceholder: v })}
          />
          <TextField
            label="Message label"
            value={contact.form.messageLabel}
            onChange={(v) => update("form", { ...contact.form, messageLabel: v })}
          />
          <TextField
            label="Message placeholder"
            value={contact.form.messagePlaceholder}
            onChange={(v) => update("form", { ...contact.form, messagePlaceholder: v })}
          />
          <TextField
            label="Submit label"
            value={contact.form.submitLabel}
            onChange={(v) => update("form", { ...contact.form, submitLabel: v })}
          />
          <NumberField
            label="Max characters"
            value={contact.form.maxChars}
            onChange={(v) => update("form", { ...contact.form, maxChars: v })}
            min={50}
            max={5000}
            step={50}
          />
          <div className="dash-field dash-field--full">
            <TextareaField
              label="Success message"
              value={contact.form.successMessage}
              onChange={(v) => update("form", { ...contact.form, successMessage: v })}
              rows={1}
            />
          </div>
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Status card</div>
        <div className="dash-form-grid">
          <TextField
            label="Label"
            value={contact.statusCard.label}
            onChange={(v) =>
              update("statusCard", { ...contact.statusCard, label: v })
            }
          />
          <TextField
            label="Value"
            value={contact.statusCard.value}
            onChange={(v) =>
              update("statusCard", { ...contact.statusCard, value: v })
            }
          />
          <TextField
            label="Sub line"
            value={contact.statusCard.sub}
            onChange={(v) =>
              update("statusCard", { ...contact.statusCard, sub: v })
            }
          />
          <TextField
            label="Decorative number"
            value={contact.statusCard.number}
            onChange={(v) =>
              update("statusCard", { ...contact.statusCard, number: v })
            }
            mono
          />
          <ToggleField
            label="Currently available (show radar dot)"
            value={contact.statusCard.isAvailable}
            onChange={(v) =>
              update("statusCard", { ...contact.statusCard, isAvailable: v })
            }
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Response card</div>
        <div className="dash-form-grid">
          <TextField
            label="Label"
            value={contact.responseCard.label}
            onChange={(v) =>
              update("responseCard", { ...contact.responseCard, label: v })
            }
          />
          <TextField
            label="Value"
            value={contact.responseCard.value}
            onChange={(v) =>
              update("responseCard", { ...contact.responseCard, value: v })
            }
          />
          <TextField
            label="Decorative number"
            value={contact.responseCard.number}
            onChange={(v) =>
              update("responseCard", { ...contact.responseCard, number: v })
            }
            mono
          />
        </div>

        <div style={{ marginTop: 14 }}>
          <FieldArray<ContactSocial>
            items={contact.responseCard.socials}
            onChange={(items) =>
              update("responseCard", { ...contact.responseCard, socials: items })
            }
            addLabel="Add social link"
            getKey={(item) => item.id}
            defaultOpen={() => false}
            titleFor={(item) =>
              socials.find((s) => s.id === item.socialId)?.label ??
              item.platform ??
              item.id
            }
            metaFor={(item) => item.style}
            addItem={() => ({
              id: newId("cs"),
              platform: "github",
              href: "https://github.com/",
              icon: "FiGithub",
              style: "github",
            })}
            renderBody={(item, update) => (
              <div className="dash-form-grid">
                <SelectField
                  label="Link to existing social"
                  value={item.socialId ?? ""}
                  onChange={(v) => {
                    const s = socials.find((x) => x.id === v);
                    update({
                      ...item,
                      socialId: v,
                      href: s?.url ?? item.href,
                      platform: s?.platform ?? item.platform,
                      icon: s?.icon ?? item.icon,
                      style: (s?.platform as ContactSocial["style"]) ?? item.style,
                    });
                  }}
                  options={[
                    { value: "", label: ",  Custom , " },
                    ...socials.map((s) => ({ value: s.id, label: `${s.label} (${s.id})` })),
                  ]}
                  hint="Pick one to auto-fill the row, or leave blank to enter manually."
                />
                <TextField
                  label="Platform"
                  value={item.platform}
                  onChange={(v) => update({ ...item, platform: v })}
                />
                <TextField
                  label="Href"
                  value={item.href}
                  onChange={(v) => update({ ...item, href: v })}
                  mono
                />
                <SelectField
                  label="Hover style"
                  value={item.style}
                  onChange={(v) => update({ ...item, style: v })}
                  options={[
                    { value: "github", label: "github" },
                    { value: "linkedin", label: "linkedin" },
                    { value: "twitter", label: "twitter" },
                    { value: "facebook", label: "facebook" },
                    { value: "default", label: "default" },
                  ]}
                />
              </div>
            )}
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Contact info</div>
        <div className="dash-form-grid">
          <TextField
            label="Email"
            type="email"
            value={contact.contactInfo.email ?? ""}
            onChange={(v) =>
              update("contactInfo", { ...contact.contactInfo, email: v })
            }
          />
          <TextField
            label="Phone"
            value={contact.contactInfo.phone ?? ""}
            onChange={(v) =>
              update("contactInfo", { ...contact.contactInfo, phone: v })
            }
          />
          <TextField
            label="Location"
            value={contact.contactInfo.location ?? ""}
            onChange={(v) =>
              update("contactInfo", { ...contact.contactInfo, location: v })
            }
          />
        </div>
      </div>

      <SaveBar
        slice={{ kind: "contact", data: contact }}
        resetLabel="Contact"
        onReset={reset}
      />
    </div>
  );
}
