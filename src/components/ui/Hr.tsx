/**
 * Hr
 * Full-viewport 1px horizontal divider.
 *
 * Used between major page sections to match the same hairline
 * treatment that SectionHeader renders around its pill + heading.
 * The color is theme-aware via `var(--lab-grid-line)`
 * (dark `#2A3140`, light `#d1d5db`).
 *
 * Uses the 100vw + `calc(50% - 50vw)` trick so the line escapes
 * any parent `max-width` constraint and spans the full viewport.
 */
export default function Hr() {
  return (
    <hr
      className="border-0 border-t w-full"
      style={{
        borderColor: "var(--hr-line-custom, var(--lab-grid-line))",
        borderTopWidth: "var(--hr-line-width, 1px)",
        opacity: "var(--hr-line-opacity, 1)",
        width: "100vw",
        marginLeft: "calc(50% - 50vw)",
        marginRight: "calc(50% - 50vw)",
      }}
    />
  );
}
