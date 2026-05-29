"use client";
import Link from "next/link";

const BG_IMG =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954eeed748303d57862f5aa.png";

const services = [
  { label: "Asbestos Testing and survey",  href: "/asbestos-testing-and-survey" },
  { label: "Asbestos Roof Removal",         href: "/asbestos-roof-removal" },
  { label: "Asbestos Garage Removal",       href: "/asbestos-garage-removal" },
  { label: "Industrial Asbestos Removal",   href: "/industrial-asbestos-removal" },
  { label: "Commercial Asbestos Removal",   href: "/commercial-asbestos-removal" },
  { label: "Domestic Asbestos Removal",     href: "/domestic-asbestos-removal" },
];

export default function ServicesGrid() {
  return (
    <section className="bg-light pb-14">

      {/* ── Heading banner with bg image ─────────────────────── */}
      <div
        className="relative bg-cover bg-center bg-no-repeat h-[190px] flex items-center justify-center"
        style={{ backgroundImage: `url('${BG_IMG}')` }}
      >
        <div className="absolute inset-0 bg-navy/75" />
        <h2 className="relative z-10 text-white font-extrabold text-xl sm:text-2xl md:text-[26px] text-center px-6 max-w-[800px] leading-snug">
          We Have Experience In Handling All Kinds Of Asbestos Removal!
        </h2>
      </div>

      {/* ── Services grid ────────────────────────────────────── */}
      <div className="max-w-site mx-auto px-5 mt-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-l border-t border-gray-200 bg-white">
          {services.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group flex items-center gap-3 px-5 py-5 border-r border-b border-gray-200 font-semibold text-[14px] text-navy hover:bg-green hover:text-white transition-colors duration-200"
            >
              <span className="text-green group-hover:text-white transition-colors duration-200 text-base">✔</span>
              {s.label}
            </Link>
          ))}
        </div>
      </div>

      {/* ── Footer line ──────────────────────────────────────── */}
      <p className="text-center text-[13.5px] text-muted mt-8 px-4">
        A leading Commercial And Residential Asbestos Removal Services Provider{" "}
        <strong className="text-navy">For 30 Years.</strong>{" "}
        <Link href="/contact-us" className="text-amber font-bold hover:text-amber-dark transition-colors">
          Contact Now →
        </Link>
      </p>
    </section>
  );
}