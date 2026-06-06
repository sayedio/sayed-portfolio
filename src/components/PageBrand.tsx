import Link from "next/link";
import Image from "next/image";
import { getHeader } from "@/lib/data";
import "./page-brand.css";

/**
 * Floating brand mark for routes that don't render the home-page Header
 * (e.g. /blogs, /blogs/[id], /archive, /archive/[id]). Links to the home
 * page so the user always has a one-click path back from anywhere.
 *
 * Fetches the site header itself (it's a server component) so consumers
 * just render `<PageBrand />` and don't need to wire the data through.
 */
export async function PageBrand() {
  const header = await getHeader();
  return (
    <Link href="/" className="page-brand" aria-label={`${header.logo} — Home`}>
      <Image
        src="/S-logo.png"
        alt=""
        width={28}
        height={28}
        className="page-brand-mark"
        priority
      />
      <span className="page-brand-text">{header.logo}</span>
    </Link>
  );
}
