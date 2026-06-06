"use client";

import { useId } from "react";

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (next: string) => void;
  hint?: string;
  placeholder?: string;
  mono?: boolean;
  type?: "text" | "url" | "email" | "password" | "number" | "tel" | "search" | "date";
  rightHint?: string;
}

export function TextField({
  label,
  value,
  onChange,
  hint,
  placeholder,
  mono,
  type = "text",
  rightHint,
}: TextFieldProps) {
  const id = useId();
  return (
    <div className="dash-field">
      <label className="dash-label" htmlFor={id}>
        <span>{label}</span>
        {rightHint ? <span className="dash-label-hint">{rightHint}</span> : null}
      </label>
      <input
        id={id}
        type={type}
        className={`dash-input${mono ? " dash-input--mono" : ""}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {hint ? <div className="dash-hint">{hint}</div> : null}
    </div>
  );
}
