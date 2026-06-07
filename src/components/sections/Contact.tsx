"use client";

import { useState } from "react";
import { FiSend, FiGithub, FiLinkedin, FiTwitter, FiFacebook } from "react-icons/fi";
import SectionHeader from "@/components/ui/SectionHeader";
import type { ContactData, SocialStyle } from "@/types";
import "./Contact.css";

interface FormState {
  name: string;
  email: string;
  message: string;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiFacebook,
  FiSend,
};

const STYLE_CLASS: Record<SocialStyle, string> = {
  github: "contact-social-link--github",
  linkedin: "contact-social-link--linkedin",
  twitter: "contact-social-link--twitter",
  facebook: "contact-social-link--facebook",
  default: "",
};

export default function Contact({ data }: { data: ContactData }) {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire to backend POST endpoint when the dashboard is ready.
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  const maxChars = data.form.maxChars;

  return (
    <section
      className="pb-6 sm:pb-8 lg:pb-10 overflow-hidden relative"
      style={{ background: "var(--contact-bg)" }}
      id="contact"
    >
      <SectionHeader>
        <h2 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--color-on-surface)]">
          {data.heading}
        </h2>
      </SectionHeader>

      <div className="max-w-[1024px] mx-auto px-10 sm:px-12 md:px-14">
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 lg:gap-6">
          <div className="form-card lg:w-[70%]">
            <form
              onSubmit={handleSubmit}
              className="flex-1 flex flex-col gap-4 min-h-0"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">
                    <span className="form-label-dot" />
                    {data.form.nameLabel}
                    <span className="text-[var(--color-primary)]">*</span>
                  </label>
                  <div className="form-field">
                    <input
                      type="text"
                      placeholder={data.form.namePlaceholder}
                      required
                      className="form-input"
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                    />
                  </div>
                </div>
                <div>
                  <label className="form-label">
                    <span className="form-label-dot" />
                    {data.form.emailLabel}
                    <span className="text-[var(--color-primary)]">*</span>
                  </label>
                  <div className="form-field">
                    <input
                      type="email"
                      placeholder={data.form.emailPlaceholder}
                      required
                      className="form-input"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="flex-1 flex flex-col min-h-0">
                <label className="form-label">
                  <span className="form-label-dot" />
                  {data.form.messageLabel}
                  <span className="text-[var(--color-primary)]">*</span>
                </label>
                <div className="form-field flex-1 flex min-h-0">
                  <textarea
                    placeholder={data.form.messagePlaceholder}
                    required
                    maxLength={maxChars}
                    className="form-textarea h-full"
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className="form-footer">
                <div className="form-counter">
                  {submitted ? data.form.successMessage : `${form.message.length} / ${maxChars}`}
                </div>
                <button type="submit" className="form-submit">
                  {data.form.submitLabel}
                  <FiSend className="form-submit-icon text-sm" />
                </button>
              </div>
            </form>
          </div>

          <div className="lg:w-[30%] flex flex-col gap-4 sm:gap-5 lg:gap-6 lg:h-[340px]">
            <div className="contact-info-card flex-1">
              <div className="contact-info-label">
                {data.statusCard.label}
              </div>
              <div className="contact-info-value">
                {data.statusCard.isAvailable && <span className="contact-status-dot" />}
                {data.statusCard.value}
              </div>
              <div className="contact-info-sub">{data.statusCard.sub}</div>
              <span className="contact-info-number">
                {data.statusCard.number}
              </span>
            </div>

            <div className="contact-info-card flex-1">
              <div className="contact-info-label">
                {data.responseCard.label}
              </div>
              <div className="contact-info-value">
                {data.responseCard.value}
              </div>
              <div className="contact-socials">
                {data.responseCard.socials.map((social) => {
                  const Icon = ICON_MAP[social.icon] ?? FiGithub;
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.socialId ?? social.id}
                      className={`contact-social-link ${STYLE_CLASS[social.style]}`}
                    >
                      <Icon />
                    </a>
                  );
                })}
              </div>
              <span className="contact-info-number">
                {data.responseCard.number}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
