"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { TextField } from "@/components/dashboard/forms/TextField";
import { ToggleField } from "@/components/dashboard/forms/ToggleField";
import { getIcon } from "@/lib/icon-registry";

export default function SettingsPage() {
  const [name, setName] = useState("Sayed");
  const SparklesIcon = useMemo(() => getIcon("HiOutlineSparkles"), []);
  const [email, setEmail] = useState("hello@sayed.dev");
  const [autosave, setAutosave] = useState(true);
  const [emailDigest, setEmailDigest] = useState(false);
  const [compactMode, setCompactMode] = useState(false);

  return (
    <div>
      <PageHeader
        eyebrow="System"
        title="Settings"
        description="Placeholder profile & preferences. The real version will be tied to authentication (coming soon)."
      />

      <div className="dash-card">
        <div className="dash-card-title">Admin profile</div>
        <div className="dash-form-grid">
          <TextField
            label="Display name"
            value={name}
            onChange={setName}
            hint="Shown in activity entries once auth lands."
          />
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            hint="Used for notifications."
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Preferences</div>
        <div className="dash-form-grid">
          <ToggleField
            label="Autosave drafts to localStorage every change"
            value={autosave}
            onChange={setAutosave}
            hint="(Not yet wired up — placeholder for the future.)"
          />
          <ToggleField
            label="Receive weekly activity digest"
            value={emailDigest}
            onChange={setEmailDigest}
          />
          <ToggleField
            label="Compact density"
            value={compactMode}
            onChange={setCompactMode}
            hint="Reduces padding across the dashboard (coming soon)."
          />
        </div>
      </div>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Roadmap</div>
        <div
          className="dash-hint"
          style={{ display: "flex", alignItems: "flex-start", gap: 8 }}
        >
          {SparklesIcon ? <SparklesIcon /> : null}
          <div>
            <p style={{ margin: 0 }}>
              <strong>Phase 1 (current):</strong> Local JSON store, no auth, every edit
              writes back to <code>src/data/*.json</code>.
            </p>
            <p style={{ margin: "8px 0 0" }}>
              <strong>Phase 2:</strong> Authenticate against a real backend, swap{" "}
              <code>src/lib/admin/store.ts</code> for a database driver.
            </p>
            <p style={{ margin: "8px 0 0" }}>
              <strong>Phase 3:</strong> Multi-user roles, real audit log, image uploads,
              drafts and scheduling.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
