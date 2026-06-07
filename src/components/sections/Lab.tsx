"use client";

import Link from "next/link";
import { useMemo } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import SectionHeader from "@/components/ui/SectionHeader";
import { BlogCard } from "@/components/sections/BlogCard";
import type { LabData } from "@/types";

export default function Lab({ data }: { data: LabData }) {
  // Home page only shows posts marked `featured` in the dashboard, capped at
  // 4 so the section stays compact. The dashboard enforces >= 4 total posts
  // and lets the user toggle `featured` per post.
  const featuredPosts = useMemo(
    () =>
      data.posts
        .filter((p) => p.featured)
        .sort((a, b) => a.order - b.order)
        .slice(0, 4),
    [data.posts],
  );

  return (
    <section className="flex flex-col" id="lab">
      <SectionHeader
        pill={data.pill}
        className="!mb-[14px]"
        actions={
          <Link
            href="/blogs"
            className="lab-view-all"
            aria-label="View all blog posts"
          >
            View all
            <FiArrowUpRight className="text-base" />
          </Link>
        }
      >
        <h2
          className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold"
          style={{ color: "var(--color-on-surface)" }}
        >
          {data.heading}
        </h2>
      </SectionHeader>

      <div className="relative w-full mb-0 flex justify-center">
        <div
          className="absolute left-0 right-0 h-px pointer-events-none"
          style={{ top: 0, background: "var(--lab-grid-line)" }}
        />
        <div
          className="absolute left-0 right-0 h-px hidden sm:block pointer-events-none"
          style={{ top: "calc(50% - 14px)", background: "var(--lab-grid-line)" }}
        />
        <div
          className="absolute left-0 right-0 h-px hidden sm:block pointer-events-none"
          style={{ top: "50.5%", background: "var(--lab-grid-line)" }}
        />
        <div
          className="absolute left-0 right-0 h-px pointer-events-none"
          style={{ bottom: "14px", background: "var(--lab-grid-line)" }}
        />

        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[1024px] pointer-events-none hidden sm:block z-0">
          <div
            className="absolute w-px -top-[14px] bottom-0"
            style={{ left: "calc(50% - 7px)", background: "var(--lab-grid-line)" }}
          />
          <div
            className="absolute w-px -top-[14px] bottom-0"
            style={{ left: "calc(50% + 7px)", background: "var(--lab-grid-line)" }}
          />
        </div>

        <div className="max-w-[1024px] w-full px-[39px] pb-[14px] relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[14px]">
            {featuredPosts.map((post) => (
              <BlogCard key={post.id} post={post} variant="compact" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
