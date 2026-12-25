"use client";

import { useMemo, useState, type FormEvent } from "react";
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

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordStatus, setPasswordStatus] = useState<
    { ok: boolean; message: string } | null
  >(null);
  const [savingPassword, setSavingPassword] = useState(false);

  const handlePasswordSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setPasswordStatus(null);
    if (newPassword !== confirmPassword) {
      setPasswordStatus({ ok: false, message: "New passwords do not match." });
      return;
    }
    setSavingPassword(true);
    try {
      const res = await fetch("/api/auth/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setPasswordStatus({ ok: false, message: data.error || "Failed to change password." });
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordStatus({ ok: true, message: "Password updated." });
    } catch {
      setPasswordStatus({ ok: false, message: "Network error. Please try again." });
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="System"
        title="Settings"
        description="Account security and dashboard preferences. Profile and preference fields are placeholders for now."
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

      <form
        className="dash-card"
        style={{ marginTop: 16 }}
        onSubmit={handlePasswordSubmit}
      >
        <div className="dash-card-title">Change password</div>
        <div className="dash-form-grid">
          <TextField
            label="Current password"
            type="password"
            value={currentPassword}
            onChange={setCurrentPassword}
          />
          <TextField
            label="New password"
            type="password"
            value={newPassword}
            onChange={setNewPassword}
            hint="At least 10 characters."
          />
          <TextField
            label="Confirm new password"
            type="password"
            value={confirmPassword}
            onChange={setConfirmPassword}
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 12 }}>
          <button
            type="submit"
            className="dash-btn dash-btn--primary"
            disabled={
              savingPassword || !currentPassword || !newPassword || !confirmPassword
            }
          >
            {savingPassword ? "Updating..." : "Update password"}
          </button>
          {passwordStatus ? (
            <span
              role={passwordStatus.ok ? "status" : "alert"}
              className="dash-hint"
              style={{ color: passwordStatus.ok ? "#4ade80" : "#fb7185" }}
            >
              {passwordStatus.message}
            </span>
          ) : null}
        </div>
      </form>

      <div className="dash-card" style={{ marginTop: 16 }}>
        <div className="dash-card-title">Preferences</div>
        <div className="dash-form-grid">
          <ToggleField
            label="Autosave drafts to localStorage every change"
            value={autosave}
            onChange={setAutosave}
            hint="(Not yet wired up - placeholder for the future.)"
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
              <strong>Phase 1 (done):</strong> Local JSON store, every edit wrote back to
              JSON files.
            </p>
            <p style={{ margin: "8px 0 0" }}>
              <strong>Phase 2 (current):</strong> Session auth and Neon PostgreSQL via{" "}
              <code>src/lib/admin/store.ts</code>.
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
