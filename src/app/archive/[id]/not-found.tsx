import Link from "next/link";
import { HiOutlineArrowLeft } from "react-icons/hi2";

export default function ProjectNotFound() {
  return (
    <main
      className="project-page"
      style={{ minHeight: "70vh", display: "grid", placeItems: "center" }}
    >
      <div className="project-shell" style={{ textAlign: "center" }}>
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
          Project not found
        </h1>
        <p
          style={{
            color: "var(--color-on-surface-variant)",
            marginTop: 8,
          }}
        >
          The project you’re looking for doesn’t exist (or has been archived).
        </p>
        <Link
          href="/archive"
          className="project-back"
          style={{ display: "inline-flex", marginTop: 24 }}
        >
          <HiOutlineArrowLeft className="text-base" />
          <span>Back to the archive</span>
        </Link>
      </div>
    </main>
  );
}
