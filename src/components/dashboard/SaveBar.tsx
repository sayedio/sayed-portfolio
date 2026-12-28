"use client";

import { useCallback, useMemo, useState } from "react";
import { useEditor, deepEqual, sliceKeyForKind, type SaveableSlice } from "@/lib/admin/editor";
import { getIcon } from "@/lib/icon-registry";
import { ConfirmDialog } from "@/components/dashboard/ConfirmDialog";

const ResetIcon = getIcon("HiOutlineArrowPath");
const CheckIcon = getIcon("HiOutlineCheckCircle");
const ExclamationIcon = getIcon("HiOutlineExclamationCircle");

interface SaveBarProps {
  slice: SaveableSlice;
  /** Friendly section name shown in the status text and the confirm modal. */
  resetLabel?: string;
  onReset?: () => void;
  /** Skip the confirmation modal and save in one click. */
  instant?: boolean;
  /** Optional callback fired right before / after an instant save (e.g. cross-tab broadcast). */
  onSaveClick?: () => void;
  /** Extra className applied to the bar element. Use `dash-savebar--floating`
   *  to pin the bar to the viewport (e.g. on the theme picker, where the
   *  content is much taller than the screen and the user needs the
   *  save action reachable from any scroll position). */
  className?: string;
}

const KIND_TO_LABEL: Record<SaveableSlice["kind"], string> = {
  site: "Site settings",
  header: "Header",
  hero: "Hero",
  sideNav: "Side nav",
  socials: "Social links",
  journey: "Journey",
  work: "Projects",
  about: "About",
  techStack: "Tech stack",
  lab: "Lab / blog",
  contact: "Contact",
  footer: "Footer",
};

export function SaveBar({
  slice,
  resetLabel,
  onReset,
  instant = false,
  onSaveClick,
  className,
}: SaveBarProps) {
  const { snapshot, status, save } = useEditor();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmError, setConfirmError] = useState<string | null>(null);

  const baseline = snapshot[sliceKeyForKind(slice.kind)];
  const dirty = useMemo(
    () => !deepEqual(slice.data, baseline),
    [slice.data, baseline],
  );

  const handleConfirm = useCallback(async () => {
    setConfirmError(null);
    onSaveClick?.();
    const result = await save(slice);
    if (result.ok) {
      setConfirmOpen(false);
    } else {
      setConfirmError(result.error);
    }
  }, [onSaveClick, save, slice]);

  const handleCancel = useCallback(() => {
    if (status.state === "saving") return;
    setConfirmOpen(false);
    setConfirmError(null);
  }, [status.state]);

  const sectionLabel = resetLabel ?? KIND_TO_LABEL[slice.kind];

  return (
    <>
      <div className={`dash-savebar${className ? ` ${className}` : ""}`}>
        <div className="dash-savebar-left">
          {status.state === "error" && !confirmOpen ? (
            <>
              {ExclamationIcon ? (
                <ExclamationIcon
                  style={{
                    color: "var(--color-error)",
                    fontSize: 16,
                    flexShrink: 0,
                  }}
                />
              ) : (
                <span
                  className="dashboard-save-dot"
                  style={{ background: "var(--color-error)" }}
                />
              )}
              <span style={{ color: "var(--color-error)" }}>
                Save failed - try again.
              </span>
            </>
          ) : status.state === "saving" ? (
            <>
              <span
                className="dashboard-save-dot"
                style={{
                  background: "var(--color-primary)",
                  boxShadow: "0 0 8px var(--color-primary)",
                }}
              />
              <span>Saving {sectionLabel.toLowerCase()}…</span>
            </>
          ) : status.state === "saved" && !dirty ? (
            <>
              {CheckIcon ? (
                <CheckIcon
                  style={{ color: "#34d399", fontSize: 16, flexShrink: 0 }}
                />
              ) : (
                <span
                  className="dashboard-save-dot"
                  style={{ background: "#34d399", boxShadow: "0 0 8px #34d399" }}
                />
              )}
              <span>Saved{resetLabel ? ` ${resetLabel}` : ""}.</span>
            </>
          ) : dirty ? (
            <>
              <span
                className="dashboard-save-dot"
                style={{ background: "#fbbf24", boxShadow: "0 0 8px #fbbf24" }}
              />
              <span>
                You have unsaved changes{resetLabel ? ` in ${resetLabel}` : ""}.
              </span>
            </>
          ) : (
            <>
              <span
                className="dashboard-save-dot"
                style={{ background: "#34d399", boxShadow: "0 0 8px #34d399" }}
              />
              <span>
                All changes saved{resetLabel ? ` for ${resetLabel}` : ""}.
              </span>
            </>
          )}
        </div>
        <div className="dash-savebar-right">
          <button
            type="button"
            className="dash-btn"
            onClick={onReset}
            disabled={status.state === "saving" || !dirty}
          >
            {ResetIcon ? <ResetIcon /> : null} Reset
          </button>
          <button
            type="button"
            className="dash-btn dash-btn--primary"
            onClick={() => {
              setConfirmError(null);
              if (instant) {
                void handleConfirm();
              } else {
                setConfirmOpen(true);
              }
            }}
            disabled={status.state === "saving" || !dirty}
          >
            Save changes
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title={`Save ${sectionLabel.toLowerCase()}?`}
        description={
          <p>
            These edits will overwrite the saved {sectionLabel.toLowerCase()}{" "}
            JSON on disk. Other open tabs will pick up the new value the next
            time they read it - this page updates in place with no reload.
          </p>
        }
        confirmLabel="Save changes"
        cancelLabel="Keep editing"
        busy={status.state === "saving"}
        busyLabel="Saving…"
        error={confirmError}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </>
  );
}
