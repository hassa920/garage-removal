"use client";
import Link from "next/link";

const BG =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954ee91edb8a2a989013e4c.png";

export default function ServicesBanner() {
  return (
    <section
      className="relative py-24 bg-cover bg-center bg-no-repeat text-center"
      style={{ backgroundImage: `url('${BG}')` }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-navy/83" />

      <div className="relative z-10 max-w-[780px] mx-auto px-5">
        {/* Tag */}
        <p className="text-amber text-[11px] font-black uppercase tracking-[3px] mb-4">
          Safe And Trusted Asbestos Removal Service
        </p>

        {/* Titles */}
        <h2 className="text-white font-extrabold leading-tight text-3xl sm:text-4xl md:text-5xl mb-1">
          Devoted &amp; Trustworthy
        </h2>
        <h2 className="text-amber font-extrabold leading-tight text-3xl sm:text-4xl md:text-5xl mb-5">
          Asbestos Removal Services
        </h2>

        <p className="text-white/80 text-sm sm:text-base mb-9">
          Number One Asbestos Removal Service Provider!
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 border-2 border-amber text-white text-sm font-bold px-7 py-3.5 rounded-md hover:bg-amber/15 transition-colors duration-200"
          >
            Explore All Services ⊕
          </Link>
          <Link
            href="/contact-us"
            className="inline-flex items-center bg-green text-white text-sm font-bold px-7 py-3.5 rounded-md hover:bg-green-dark transition-colors duration-200"
          >
            Contact Now
          </Link>
        </div>
      </div>
    </section>
  );
}