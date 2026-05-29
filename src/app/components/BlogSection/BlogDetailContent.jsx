"use client";
import Link from "next/link";

export default function BlogDetailContent({ title, whatTitle, paragraphs, image, backHref = "/blogs" }) {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="max-w-site mx-auto px-5">

        {/* Back to blogs */}
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-green font-bold text-sm mb-8 hover:text-green-dark transition-colors duration-200 group"
        >
          <svg className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
          Back to Blogs
        </Link>

        {/* Two-column layout: text left, image right */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 lg:gap-16 items-start">

          {/* ── Left: article text ───────────────────────────── */}
          <div>
            <h2 className="text-navy font-extrabold text-2xl sm:text-3xl mb-2">{title}</h2>
            <h3 className="text-navy font-bold text-xl sm:text-2xl mb-6 border-b border-gray-100 pb-5">
              {whatTitle}
            </h3>

            <div className="flex flex-col gap-5">
              {paragraphs.map((para, i) => (
                <p key={i} className="text-muted text-[14px] leading-[1.9]">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* ── Right: image ─────────────────────────────────── */}
          <div className="lg:sticky lg:top-24">
            <img
              src={image}
              alt={title}
              className="w-full h-auto max-h-[460px] object-cover rounded-xl shadow-lg"
            />
          </div>

        </div>
      </div>
    </section>
  );
}