import type { ReactNode } from "react";

interface SectionHeaderProps {
  pill?: string;
  children: ReactNode;
  className?: string;
  /** Optional action buttons / links rendered on the right side of the
   *  bottom row (e.g. a "View all" link). Kept narrow so it doesn't compete
   *  with the heading. */
  actions?: ReactNode;
}

export default function SectionHeader({
  pill,
  children,
  className = "",
  actions,
}: SectionHeaderProps) {
  return (
    <div className={`mb-6 sm:mb-8 lg:mb-10 ${className}`}>
      {pill && (
        <div className="max-w-[1024px] mx-auto px-10 sm:px-12 md:px-14">
          <div className="mb-4">
            <span className="inline-block px-3 py-1.5 rounded-full border border-[#1A1E28] text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-on-surface-variant)] font-body">
              {pill}
            </span>
          </div>
        </div>
      )}

      <hr className="border-0 border-t border-[#2A3140] mb-5" />

      <div className="max-w-[1024px] mx-auto px-10 sm:px-12 md:px-14">
        <div className="mb-5 sm:mb-6 flex items-end justify-between gap-4">
          <div className="min-w-0 flex-1">{children}</div>
          {actions ? <div className="shrink-0">{actions}</div> : null}
        </div>
      </div>

      <hr className="border-0 border-t border-[#2A3140]" />
    </div>
  );
}
