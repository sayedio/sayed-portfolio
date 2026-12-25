"use client";

import Link from "next/link";
import { FiArrowLeft, FiDownload, FiMail, FiMapPin, FiPhone } from "react-icons/fi";

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#0a0e16] text-[#e8eaf7] py-10 px-4 sm:px-8 print:bg-white print:text-black print:p-0">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-8 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/15 bg-white/[0.03] text-xs font-medium text-[#a8abb6] hover:text-white transition-colors"
          >
            <FiArrowLeft />
            <span>Back to Portfolio</span>
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-br from-[#bd9dff] to-[#53ddfc] text-[#050811] text-xs font-bold cursor-pointer hover:opacity-95"
          >
            <FiDownload />
            <span>Download / Print PDF</span>
          </button>
        </div>

        <article className="rounded-2xl border border-white/10 bg-[#0f131d] p-8 sm:p-10 space-y-8 print:border-0 print:bg-white print:p-6">
          <header className="border-b border-white/10 pb-6 print:border-gray-300">
            <h1 className="font-headline text-3xl sm:text-4xl font-bold text-white print:text-black">
              Md. Sayed Sheikh
            </h1>
            <p className="text-base text-[#bd9dff] font-medium mt-1 print:text-gray-700">
              Full Stack Developer &amp; AI/ML Engineer
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-[#a8abb6] mt-4 print:text-gray-600">
              <span className="inline-flex items-center gap-1.5">
                <FiMail /> sayedsheikh9@gmail.com
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiPhone /> +880 1845868514
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiMapPin /> Uttara, Dhaka, Bangladesh
              </span>
            </div>
          </header>

          <section>
            <h2 className="font-headline text-sm font-bold uppercase tracking-widest text-[#53ddfc] mb-3 print:text-black">
              Summary
            </h2>
            <p className="text-sm text-[#c8ccd8] leading-relaxed print:text-gray-800">
              Full-Stack Developer and BSc CSE student at Daffodil International University (DIU). Started coding in 2025, earned the Best Student Black Belt from Programming Hero (Batch 11), interned at DIU CSE TECH Lab, and now build production Next.js, TypeScript, Node.js, and PostgreSQL applications.
            </p>
          </section>

          <section>
            <h2 className="font-headline text-sm font-bold uppercase tracking-widest text-[#53ddfc] mb-3 print:text-black">
              Key Projects
            </h2>
            <ul className="space-y-3 text-sm text-[#c8ccd8] print:text-gray-800">
              <li>
                <strong className="text-white print:text-black">Spectra (aq10spectra.vercel.app):</strong> Bilingual AQ-10 autism screening support web app for parents in Bangladesh.
              </li>
              <li>
                <strong className="text-white print:text-black">AinPath (ain-path.vercel.app):</strong> Bilingual consumer dispute and complaint preparation app using Next.js, Neon Postgres, OCR, and PDFKit.
              </li>
              <li>
                <strong className="text-white print:text-black">Crux (crux-client.vercel.app): </strong>Doctor &amp; patient care assignment portal with Next.js 16, TanStack Query, and Express API.
              </li>
              <li>
                <strong className="text-white print:text-black">ArcLane (arclane.web.app): </strong>Role-based building &amp; property management platform with Stripe payments and MERN stack.
              </li>
              <li>
                <strong className="text-white print:text-black">RuleKitX (npmjs.com/package/rulekitx):</strong> Open-source TypeScript CLI governance layer for AI coding agents.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-headline text-sm font-bold uppercase tracking-widest text-[#53ddfc] mb-3 print:text-black">
              Technical Skills
            </h2>
            <p className="text-sm text-[#c8ccd8] leading-relaxed print:text-gray-800">
              <strong>Frontend:</strong> Next.js, React, TypeScript, JavaScript, Tailwind CSS ·{" "}
              <strong>Backend:</strong> Node.js, Express, FastAPI, Python, PostgreSQL (Neon), MongoDB, Redis ·{" "}
              <strong>Tools:</strong> Git, Docker, Stripe, Firebase, Vercel, Resend
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
