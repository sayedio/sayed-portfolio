"use client";

interface ChipGroupProps<T extends string> {
  label: string;
  options: readonly T[];
  value: readonly T[];
  onChange: (next: T[]) => void;
  hint?: string;
}

export function ChipGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  hint,
}: ChipGroupProps<T>) {
  const toggle = (opt: T) => {
    if (value.includes(opt)) onChange(value.filter((v) => v !== opt));
    else onChange([...value, opt]);
  };
  return (
    <div className="dash-field">
      <div className="dash-label">
        <span>{label}</span>
      </div>
      <div className="dash-chip-group">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            className={`dash-chip${value.includes(opt) ? " is-on" : ""}`}
            onClick={() => toggle(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
      {hint ? <div className="dash-hint">{hint}</div> : null}
    </div>
  );
}
