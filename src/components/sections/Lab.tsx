"use client";

import Link from "next/link";
import { Fragment, useMemo } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import SectionHeader from "@/components/ui/SectionHeader";
import { BlogCard } from "@/components/sections/BlogCard";
import type { BlogPost, LabData } from "@/types";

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

  const rows = useMemo(() => {
    const out: BlogPost[][] = [];
    for (let i = 0; i < featuredPosts.length; i += 2) {
      out.push(featuredPosts.slice(i, i + 2));
    }
    return out;
  }, [featuredPosts]);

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

      <div className="relative w-full mb-[14px]">
        <div
          className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[1024px] pointer-events-none hidden sm:block z-0"
          aria-hidden
        >
          <div
            className="absolute"
            style={{
              top: -14,
              bottom: -14,
              left: "calc(50% - 8px)",
              width: "var(--hr-line-width, 1px)",
              background: "var(--hr-line-custom, var(--lab-grid-line))",
              opacity: "var(--hr-line-opacity, 1)",
            }}
          />
          <div
            className="absolute"
            style={{
              top: -14,
              bottom: -14,
              left: "calc(50% + 7px)",
              width: "var(--hr-line-width, 1px)",
              background: "var(--hr-line-custom, var(--lab-grid-line))",
              opacity: "var(--hr-line-opacity, 1)",
            }}
          />
        </div>

        <div
          className="w-full"
          style={{
            height: "var(--hr-line-width, 1px)",
            background: "var(--hr-line-custom, var(--lab-grid-line))",
            opacity: "var(--hr-line-opacity, 1)",
          }}
          aria-hidden
        />

        {rows.map((row, rowIdx) => (
          <Fragment key={row[0]?.id ?? rowIdx}>
            {rowIdx > 0 ? (
              <div aria-hidden>
                <div
                  className="w-full"
                  style={{
                    height: "var(--hr-line-width, 1px)",
                    background: "var(--hr-line-custom, var(--lab-grid-line))",
                    opacity: "var(--hr-line-opacity, 1)",
                  }}
                />
                <div className="hidden sm:block h-[14px]" />
                <div
                  className="hidden sm:block w-full"
                  style={{
                    height: "var(--hr-line-width, 1px)",
                    background: "var(--hr-line-custom, var(--lab-grid-line))",
                    opacity: "var(--hr-line-opacity, 1)",
                  }}
                />
              </div>
            ) : null}

            <div
              className="max-w-[1024px] w-full mx-auto relative z-10"
              style={{ paddingInline: "calc(var(--frame-rail, 40px) + 1px)" }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-[16px]">
                {row.map((post, colIdx) => (
                  <Fragment key={post.id}>
                    {colIdx > 0 ? (
                      <div
                        className="sm:hidden w-full"
                        style={{
                          height: "var(--hr-line-width, 1px)",
                          background: "var(--hr-line-custom, var(--lab-grid-line))",
                          opacity: "var(--hr-line-opacity, 1)",
                        }}
                        aria-hidden
                      />
                    ) : null}
                    <BlogCard post={post} variant="compact" />
                  </Fragment>
                ))}
              </div>
            </div>
          </Fragment>
        ))}

        <div
          className="w-full"
          style={{
            height: "var(--hr-line-width, 1px)",
            background: "var(--hr-line-custom, var(--lab-grid-line))",
            opacity: "var(--hr-line-opacity, 1)",
          }}
          aria-hidden
        />
      </div>
    </section>
  );
}
