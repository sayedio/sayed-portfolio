"use client";

import { useMemo, useState } from "react";
import { ICON_NAMES, hasIcon, getIcon } from "@/lib/icon-registry";
import { TextField } from "./TextField";

interface IconPickerProps {
  label: string;
  value: string;
  onChange: (next: string) => void;
  hint?: string;
}

function PreviewIcon({ name }: { name: string }) {
  const Icon = hasIcon(name) ? getIcon(name) : null;
  return Icon ? <Icon /> : null;
}

export function IconPicker({ label, value, onChange, hint }: IconPickerProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ICON_NAMES;
    return ICON_NAMES.filter((n) => n.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="dash-field">
      <TextField
        label={label}
        value={value}
        onChange={onChange}
        hint={hint}
        mono
        placeholder="e.g. FaGithub"
        rightHint={hasIcon(value) ? "valid" : "unknown"}
      />
      {hasIcon(value) ? (
        <div className="dash-hint" style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <PreviewIcon name={value} /> Render check: <strong>{value}</strong>
        </div>
      ) : null}
      <input
        type="text"
        className="dash-input dash-icon-search"
        placeholder={`Search ${ICON_NAMES.length} icons…`}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="dash-icon-grid" role="listbox" aria-label="Icon picker">
        {filtered.map((name) => {
          const CellIcon = getIcon(name);
          if (!CellIcon) return null;
          return (
            <button
              key={name}
              type="button"
              className={`dash-icon-cell${name === value ? " is-selected" : ""}`}
              onClick={() => onChange(name)}
              title={name}
              role="option"
              aria-selected={name === value}
            >
              <CellIcon />
              <span className="dash-icon-name">{name.replace(/^(Si|Fi|Fa|Ai|Bi|Hi|Md|Tb|Ri)/, "")}</span>
            </button>
          );
        })}
        {filtered.length === 0 ? (
          <div className="dash-hint" style={{ padding: 12, gridColumn: "1 / -1" }}>
            No icons match “{query}”.
          </div>
        ) : null}
      </div>
    </div>
  );
}
