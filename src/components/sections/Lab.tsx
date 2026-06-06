"use client";

import { useMemo } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import { getLab } from "@/lib/data";
import type { BlogPost } from "@/types";

export default function Lab() {
  const data = getLab();
  const sortedPosts = useMemo(
    () => [...data.posts].sort((a, b) => a.order - b.order),
    [data.posts],
  );

  return (
    <section className="flex flex-col" id="lab">
      <SectionHeader pill={data.pill} className="!mb-[14px]">
        <h2
          className="font-headline text-4xl sm:text-5xl lg:text-6xl font-bold"
          style={{ color: "var(--color-on-surface)" }}>
          {data.heading}
        </h2>
      </SectionHeader>

      <div className="relative w-full mb-0 flex justify-center">
        <div
          className="absolute left-0 right-0 h-px pointer-events-none"
          style={{ top: 0, background: "#2A3140" }}
        />
        <div
          className="absolute left-0 right-0 h-px hidden sm:block pointer-events-none"
          style={{ top: "calc(50% - 14px)", background: "#2A3140" }}
        />
        <div
          className="absolute left-0 right-0 h-px hidden sm:block pointer-events-none"
          style={{ top: "50.5%", background: "#2A3140" }}
        />
        <div
          className="absolute left-0 right-0 h-px pointer-events-none"
          style={{ bottom: "14px", background: "#2A3140" }}
        />

        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[1024px] pointer-events-none hidden sm:block z-0">
          <div
            className="absolute w-px -top-[14px] bottom-0"
            style={{ left: "calc(50% - 7px)", background: "#2A3140" }}
          />
          <div
            className="absolute w-px -top-[14px] bottom-0"
            style={{ left: "calc(50% + 7px)", background: "#2A3140" }}
          />
        </div>

        <div className="max-w-[1024px]  w-full px-[39px] pb-[14px] relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[14px] ">
            {sortedPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <a
      href={post.slug ? `/blog/${post.slug}` : "#"}
      key={post.id}
      className={`group flex flex-col transition-colors hover:bg-white/[0.02] p-[14px] pb-[60px] sm:pb-[100px] ${index > 1 ? "h-[100%]" : "h-[96%]"}`}>
      <div className="w-full aspect-[1.6] bg-[#090A0D] border border-[#1A1E28] rounded-2xl mb-6 relative overflow-hidden flex items-center justify-center transition-colors group-hover:border-[#2A3140]">
        <BlogCover post={post} />
      </div>
      <h3 className="text-white text-lg sm:text-xl font-medium tracking-tight mb-2 flex items-center gap-3">
        {post.title}
        {post.isNew && (
          <span className="w-2.5 h-2.5 rounded-full bg-[#00A3FF]" />
        )}
      </h3>
      <p className="text-[#888] text-sm">{post.date}</p>
    </a>
  );
}

function BlogCover({ post }: { post: BlogPost }) {
  const cover = post.cover;
  if (!cover) return null;

  switch (cover.type) {
    case "vercel":
      return <VercelCover label={cover.iconLabel} />;
    case "twitter":
      return <TwitterCover title={post.title} />;
    case "icon-svg":
      return <SvgIconCover d={cover.iconSvg} />;
    case "image":
      return cover.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={cover.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      ) : null;
    case "icon-box":
      return <IconBoxCover label={cover.iconLabel} />;
    case "none":
    default:
      return null;
  }
}

function VercelCover({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-center h-full w-full text-xs font-mono tracking-widest text-[#888]">
      <div className="flex items-center gap-4">
        <span className="w-6 h-6 rounded-full border border-[#888] flex items-center justify-center shrink-0">
          ↕
        </span>
        <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[10px] border-x-transparent border-b-[#888] shrink-0" />
        <div className="flex flex-col text-[8px] sm:text-[10px] leading-tight">
          <span>
            {(label ?? "VERCEL INC.").toUpperCase()} {"//"} 2025
          </span>
          <span>OPEN SOURCE SOFTWARE PROGRAM</span>
        </div>
      </div>
    </div>
  );
}

function TwitterCover({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-center h-full w-full">
      <div className="w-[85%] max-w-[280px] aspect-[2/1] bg-[#16181D] rounded-xl border border-[#2A3140] flex items-center px-4 md:px-6 shadow-xl">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 mr-4 flex-shrink-0" />
        <div className="flex flex-col">
          <span className="text-white text-sm font-semibold flex items-center gap-1.5">
            {title.replace(/^Followed by\s+/i, "")}
            <span className="w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center shadow-md">
              <svg
                width="8"
                height="8"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
          </span>
          <span className="text-[#888] text-xs">
            @{title.replace(/^Followed by\s+/i, "")}
          </span>
          <div className="mt-1.5 text-[10px] text-[#888]">Follows you</div>
        </div>
      </div>
    </div>
  );
}

function SvgIconCover({ d }: { d?: string }) {
  if (!d) return null;
  return (
    <div className="flex items-center justify-center h-full w-full text-white">
      <svg
        width="64"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round">
        <path d={d} />
      </svg>
    </div>
  );
}

function IconBoxCover({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-center h-full w-full">
      <div className="w-14 h-14 rounded-xl bg-[#131720] border border-[#1A1E28] flex items-center justify-center text-white shadow-lg">
        <span className="text-sm font-semibold">{label ?? ""}</span>
      </div>
    </div>
  );
}
