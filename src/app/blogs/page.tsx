import type { Metadata } from "next";
import Link from "next/link";
import { HiOutlineArrowLeft, HiOutlineArrowUpRight } from "react-icons/hi2";
import { getLab } from "@/lib/data";
import { BlogIndex } from "@/components/sections/BlogIndex";
import { PageBrand } from "@/components/PageBrand";
import PageFrame from "@/components/PageFrame";
import "./blogs.css";

export const metadata: Metadata = {
  title: "Blog",
  description: "Long-form writing, release notes, and other posts.",
};

export default async function BlogsPage() {
  const lab = await getLab();
  const allPosts = [...lab.posts].sort((a, b) => a.order - b.order);
  const featuredCount = allPosts.filter((p) => p.featured).length;
  const totalMinutes = allPosts.reduce(
    (sum, p) => sum + (p.readMinutes ?? 0),
    0,
  );
  const topicCount = new Set(allPosts.flatMap((p) => p.tags ?? [])).size;

  return (
    <main className="blogs-page">
      <PageBrand />
      <PageFrame width={1180}>
        <div className="blogs-shell">
          <div className="blogs-topbar">
            <Link href="/" className="blogs-back">
              <HiOutlineArrowLeft className="text-base" />
              <span>Back home</span>
            </Link>
            <Link href="/archive" className="blogs-switch-link">
              <span>Projects Archive</span>
              <HiOutlineArrowUpRight className="text-sm" />
            </Link>
          </div>

          <div className="blogs-hero">
            <div className="blogs-hero-copy">
              <span className="blogs-eyebrow">{lab.pill}</span>
              <h1 className="blogs-title">{lab.heading}</h1>
              <p className="blogs-lede">
                {allPosts.length} {allPosts.length === 1 ? "post" : "posts"} -
                {featuredCount > 0
                  ? ` ${featuredCount} featured on the home page.`
                  : " none featured on the home page yet."}
              </p>
            </div>

            <div className="blogs-hero-stats" aria-label="Blog overview">
              <div className="blogs-hero-stat">
                <span className="blogs-hero-stat-lbl">Articles</span>
                <span className="blogs-hero-stat-val">Published</span>
                <span className="blogs-hero-stat-num" aria-hidden="true">
                  {String(allPosts.length).padStart(2, "0")}
                </span>
              </div>
              <div className="blogs-hero-stat">
                <span className="blogs-hero-stat-lbl">Topics</span>
                <span className="blogs-hero-stat-val">Covered</span>
                <span className="blogs-hero-stat-num" aria-hidden="true">
                  {String(topicCount).padStart(2, "0")}
                </span>
              </div>
              <div className="blogs-hero-stat">
                <span className="blogs-hero-stat-lbl">Reading</span>
                <span className="blogs-hero-stat-val">Min read</span>
                <span className="blogs-hero-stat-num" aria-hidden="true">
                  {String(totalMinutes).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>

          <BlogIndex posts={allPosts} />
        </div>
      </PageFrame>
    </main>
  );
}
