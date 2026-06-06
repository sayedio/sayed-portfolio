import Link from "next/link";
import { HiOutlineArrowLeft } from "react-icons/hi";

export default function BlogNotFound() {
  return (
    <main
      className="blog-page"
      style={{ minHeight: "70vh", display: "grid", placeItems: "center" }}
    >
      <div className="blog-shell" style={{ textAlign: "center" }}>
        <p
          className="font-headline"
          style={{ fontSize: 72, lineHeight: 1, color: "var(--color-primary)" }}
        >
          404
        </p>
        <h1
          className="font-headline"
          style={{ fontSize: 28, fontWeight: 700, marginTop: 12 }}
        >
          Post not found
        </h1>
        <p
          style={{
            color: "var(--color-on-surface-variant)",
            marginTop: 8,
          }}
        >
          The post you’re looking for doesn’t exist (or has been removed).
        </p>
        <Link
          href="/blogs"
          className="blog-back"
          style={{ display: "inline-flex", marginTop: 24 }}
        >
          <HiOutlineArrowLeft className="text-base" />
          <span>Back to all posts</span>
        </Link>
      </div>
    </main>
  );
}
