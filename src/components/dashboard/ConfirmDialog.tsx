"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Disables both buttons + the busy label while the action is in flight. */
  busy?: boolean;
  busyLabel?: string;
  /** Inline error message rendered below the description. */
  error?: string | null;
  onConfirm: () => void;
  onCancel: () => void;
  /** Visual emphasis of the confirm button. */
  variant?: "default" | "danger";
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  busy = false,
  busyLabel = "Working…",
  error = null,
  onConfirm,
  onCancel,
  variant = "default",
}: ConfirmDialogProps) {
  const confirmRef = useRef<HTMLButtonElement>(null);

  // Escape to cancel (ignored while busy so the user can't abort mid-save).
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && !busy) onCancel();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, busy, onCancel]);

  // Lock body scroll while open + auto-focus the confirm button.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    confirmRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) return null;

  const confirmClass =
    variant === "danger"
      ? "dash-btn dash-btn--danger"
      : "dash-btn dash-btn--primary";

  return (
    <div
      className="dash-modal-backdrop"
      onMouseDown={(e) => {
        // Backdrop click only when the mousedown started on the backdrop
        // itself (not inside the card) and the action isn't busy.
        if (e.target === e.currentTarget && !busy) onCancel();
      }}
    >
      <div
        className="dash-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dash-modal-title"
        aria-describedby={description ? "dash-modal-desc" : undefined}
      >
        <h2 id="dash-modal-title" className="dash-modal-title">
          {title}
        </h2>
        {description ? (
          <div id="dash-modal-desc" className="dash-modal-body">
            {description}
          </div>
        ) : null}

        {error ? (
          <div className="dash-modal-error" role="alert">
            {error}
          </div>
        ) : null}

        <div className="dash-modal-actions">
          <button
            type="button"
            className="dash-btn"
            onClick={onCancel}
            disabled={busy}
          >
            {cancelLabel}
          </button>
          <button
            ref={confirmRef}
            type="button"
            className={confirmClass}
            onClick={onConfirm}
            disabled={busy}
          >
            {busy ? busyLabel : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
