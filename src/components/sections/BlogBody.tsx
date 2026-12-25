"use client";

import {
  HiOutlineCheckCircle,
  HiOutlineExclamationCircle,
  HiOutlineInformationCircle,
} from "react-icons/hi";
import type { BlogBlock } from "@/types";

/**
 * Renders a `BlogBlock[]` body as clean, readable prose. Each block type
 * maps to a small component; the surrounding `BlogBody` keeps the spacing
 * rhythm consistent.
 */
export function BlogBody({ blocks }: { blocks: BlogBlock[] }) {
  if (!blocks || blocks.length === 0) {
    return (
      <p className="text-[#888] italic">This post doesn&apos;t have a body yet.</p>
    );
  }

  return (
    <div className="blog-prose">
      {blocks.map((block, i) => (
        <BlockRenderer key={i} block={block} />
      ))}
    </div>
  );
}

function BlockRenderer({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p className="blog-prose-p">{block.text}</p>;

    case "heading":
      return block.level === 3 ? (
        <h3 className="blog-prose-h3">{block.text}</h3>
      ) : (
        <h2 className="blog-prose-h2">{block.text}</h2>
      );

    case "image":
      return (
        <figure className="blog-prose-figure">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={block.src} alt={block.alt} className="blog-prose-img" />
          {block.caption ? (
            <figcaption className="blog-prose-caption">{block.caption}</figcaption>
          ) : null}
        </figure>
      );

    case "code":
      return (
        <pre className="blog-prose-pre" data-lang={block.language}>
          {block.language ? (
            <div className="blog-prose-pre-lang">{block.language}</div>
          ) : null}
          <code>{block.code}</code>
        </pre>
      );

    case "quote":
      return (
        <blockquote className="blog-prose-quote">
          <p>{block.text}</p>
          {block.cite ? <cite>,  {block.cite}</cite> : null}
        </blockquote>
      );

    case "list":
      return block.ordered ? (
        <ol className="blog-prose-ol">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      ) : (
        <ul className="blog-prose-ul">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );

    case "callout":
      return <Callout variant={block.variant} title={block.title} text={block.text} />;

    case "divider":
      return <hr className="blog-prose-divider" />;
  }
}

function Callout({
  variant,
  title,
  text,
}: {
  variant: "info" | "warning" | "success";
  title?: string;
  text: string;
}) {
  const Icon =
    variant === "success"
      ? HiOutlineCheckCircle
      : variant === "warning"
        ? HiOutlineExclamationCircle
        : HiOutlineInformationCircle;
  return (
    <aside className={`blog-callout blog-callout--${variant}`}>
      <Icon className="blog-callout-icon" aria-hidden />
      <div className="blog-callout-body">
        {title ? <div className="blog-callout-title">{title}</div> : null}
        <p className="blog-callout-text">{text}</p>
      </div>
    </aside>
  );
}
