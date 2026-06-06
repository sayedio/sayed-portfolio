"use client";

import type { ReactNode } from "react";

interface FieldProps {
  id?: string;
  label: string;
  hint?: string;
  error?: string;
  fullWidth?: boolean;
  children: ReactNode;
  rightHint?: string;
}

export function Field({
  id,
  label,
  hint,
  error,
  fullWidth,
  children,
  rightHint,
}: FieldProps) {
  return (
    <div className={`dash-field${fullWidth ? " dash-field--full" : ""}`}>
      <label className="dash-label" htmlFor={id}>
        <span>{label}</span>
        {rightHint ? <span className="dash-label-hint">{rightHint}</span> : null}
      </label>
      {children}
      {hint && !error ? <div className="dash-hint">{hint}</div> : null}
      {error ? <div className="dash-error">{error}</div> : null}
    </div>
  );
}
