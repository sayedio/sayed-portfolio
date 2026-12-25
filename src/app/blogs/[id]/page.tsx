import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  HiOutlineArrowLeft,
  HiOutlineArrowUpRight,
  HiOutlineCalendarDays,
  HiOutlineClock,
} from "react-icons/hi2";
import { getBlogById, getLab, getSite } from "@/lib/data";
import { BlogBody } from "@/components/sections/BlogBody";
import { BlogCard } from "@/components/sections/BlogCard";
import { BlogCover } from "@/components/sections/BlogCover";
import { PageBrand } from "@/components/PageBrand";
import PageFrame from "@/components/PageFrame";
import "../blogs.css";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const post = await getBlogById(id);
  if (!post) {
    return { title: "Post not found" };
  }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      ...(post.date ? { publishedTime: post.date } : {}),
      ...(post.tags ? { tags: post.tags } : {}),
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { id } = await params;
  const [post, lab, site] = await Promise.all([
    getBlogById(id),
    getLab(),
    getSite(),
  ]);

  if (!post) notFound();

  const related = lab.posts
    .filter((p) => p.id !== post.id)
    .sort((a, b) => a.order - b.order)
    .slice(0, 2);

  const authorInitial = (site.author.name?.trim()[0] ?? "S").toUpperCase();

  return (
    <main className="blog-page">
      <PageBrand />
      <PageFrame width={1180}>
        <div className="blog-shell">
          <div className="blog-reading-column">
            <Link href="/blogs" className="blog-back">
              <HiOutlineArrowLeft className="text-base" />
              <span>All posts</span>
            </Link>

            <header className="blog-hero">
              <div className="blog-hero-meta">
                <span className="blog-hero-date">
                  <HiOutlineCalendarDays className="text-sm" />
                  {post.date}
                </span>
                {post.readMinutes ? (
                  <span className="blog-hero-read">
                    <HiOutlineClock className="text-sm" />
                    {post.readMinutes} min read
                  </span>
                ) : null}
                {post.featured ? (
                  <span className="blog-hero-featured">Featured</span>
                ) : null}
              </div>
              <h1 className="blog-hero-title">{post.title}</h1>
              {post.excerpt ? (
                <p className="blog-hero-excerpt">{post.excerpt}</p>
              ) : null}
              <div className="blog-hero-byline">
                <span className="blog-hero-avatar" aria-hidden="true">
                  {authorInitial}
                </span>
                <div className="blog-hero-byline-text">
                  <span className="blog-hero-byline-name">
                    {site.author.name}
                  </span>
                  <span className="blog-hero-byline-sub">
                    {site.author.role}
                  </span>
                </div>
              </div>
            </header>

            {post.cover && post.cover.type !== "none" ? (
              <div className="blog-cover">
                <BlogCover post={post} large />
              </div>
            ) : null}

            <article className="blog-article">
              <BlogBody blocks={post.body} />
            </article>

            {post.tags && post.tags.length > 0 ? (
              <div className="blog-tags">
                <span className="blog-tags-label">Tags</span>
                <ul className="blog-tags-list">
                  {post.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          {related.length > 0 ? (
            <section className="blog-related" aria-label="Related posts">
              <header className="blog-related-head">
                <h2>Keep reading</h2>
                <Link href="/blogs" className="blog-related-all">
                  All posts <HiOutlineArrowUpRight className="text-base" />
                </Link>
              </header>
              <div className="blog-related-grid">
                {related.map((p) => (
                  <BlogCard key={p.id} post={p} variant="full" />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </PageFrame>
    </main>
  );
}
