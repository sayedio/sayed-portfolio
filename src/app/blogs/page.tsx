import type { Metadata } from "next";
import Link from "next/link";
import { HiOutlineArrowLeft } from "react-icons/hi2";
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

  return (
    <main className="blogs-page">
      <PageBrand />
      <PageFrame width={1180}>
        <div className="blogs-shell">
          <Link href="/" className="blogs-back">
            <HiOutlineArrowLeft className="text-base" />
            <span>Back home</span>
          </Link>

          <div className="blogs-hero">
            <span className="blogs-eyebrow">{lab.pill}</span>
            <h1 className="blogs-title">{lab.heading}</h1>
            <p className="blogs-lede">
              {allPosts.length} {allPosts.length === 1 ? "post" : "posts"} —
              {featuredCount > 0
                ? ` ${featuredCount} featured on the home page.`
                : " none featured on the home page yet."}
            </p>
          </div>

          <BlogIndex posts={allPosts} />
        </div>
      </PageFrame>
    </main>
  );
}
