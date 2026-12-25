import Link from "next/link";
import { getHeader } from "@/lib/data";
import "./page-brand.css";

/**
 * Floating brand mark for routes that don't render the home-page Header
 * (e.g. /blogs, /blogs/[id], /archive, /archive/[id]). Links to the home
 * page so the user always has a one-click path back from anywhere.
 */
export async function PageBrand() {
  const header = await getHeader();
  return (
    <div className="page-brand-bar">
      <Link href="/" className="page-brand" aria-label={`${header.logo} - Home`}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="page-brand-mark"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sayed-brand-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--color-primary)" />
              <stop offset="100%" stopColor="var(--color-secondary)" />
            </linearGradient>
          </defs>
          <path
            d="M17.5 6.5C17.5 4.8 15.6 3.75 12.2 3.75C8.6 3.75 6.5 5.25 6.5 7.4C6.5 9.85 8.9 10.75 12.4 11.45C15.9 12.15 18 13.15 18 16.05C18 18.65 15.5 20.25 11.7 20.25C8.2 20.25 6 18.9 5.75 16.75"
            stroke="url(#sayed-brand-grad)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="18.25" cy="6.25" r="1.65" fill="var(--color-secondary)" />
        </svg>
        <span className="page-brand-text">{header.logo}</span>
      </Link>
    </div>
  );
}
