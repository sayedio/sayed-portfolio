"use client";

import { useMemo } from "react";
import { useEditor, deepEqual, sliceKeyForKind, type SaveableSlice } from "@/lib/admin/editor";
import { getIcon } from "@/lib/icon-registry";

const ResetIcon = getIcon("HiOutlineArrowPath");

interface SaveBarProps {
  slice: SaveableSlice;
  resetLabel?: string;
  onReset?: () => void;
}

export function SaveBar({ slice, resetLabel, onReset }: SaveBarProps) {
  const { snapshot, status, save } = useEditor();
  const saving = status.state === "saving";

  const baseline = snapshot[sliceKeyForKind(slice.kind)];
  const dirty = useMemo(() => !deepEqual(slice.data, baseline), [slice.data, baseline]);

  return (
    <div className="dash-savebar">
      <div className="dash-savebar-left">
        {dirty ? (
          <>
            <span
              className="dashboard-save-dot"
              style={{ background: "#fbbf24", boxShadow: "0 0 8px #fbbf24" }}
            />
            <span>You have unsaved changes{resetLabel ? ` in ${resetLabel}` : ""}.</span>
          </>
        ) : (
          <>
            <span
              className="dashboard-save-dot"
              style={{ background: "#34d399", boxShadow: "0 0 8px #34d399" }}
            />
            <span>All changes saved{resetLabel ? ` for ${resetLabel}` : ""}.</span>
          </>
        )}
      </div>
      <div className="dash-savebar-right">
        <button
          type="button"
          className="dash-btn"
          onClick={onReset}
          disabled={saving || !dirty}
        >
          {ResetIcon ? <ResetIcon /> : null} Reset
        </button>
        <button
          type="button"
          className="dash-btn dash-btn--primary"
          onClick={() => save(slice)}
          disabled={saving || !dirty}
        >
          {saving ? "Saving…" : "Save changes"}
        </button>
      </div>
    </div>
  );
}
