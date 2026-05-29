"use client";
import Link from "next/link";

// Image URLs from reference CDN
const HERO_BG =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954ee91edb8a2a989013e4c.png";
const TEAM_IMG =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/b589f2dd-ef25-4a86-98f7-3c00dfc73d71.jpeg";
const GOOGLE_IMG =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/62ee98f5-9301-4899-88fa-65afad2c2129.png";
const TRUSTPILOT_IMG =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/ff068a30-1602-4538-ad54-a210ba89260b.png";

export default function HeroSection() {
  return (
    <>
      {/* ── Hero Banner ─────────────────────────────────────────── */}
      <section
        className="relative min-h-[560px] md:min-h-[620px] flex flex-col justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${HERO_BG}')` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy/50 via-navy/80 to-navy/40" />

        {/* Hero content */}
        <div className="relative z-10 max-w-site mx-auto px-6 pt-20 pb-16 w-full">
          <p className="text-amber text-xs sm:text-sm font-bold uppercase tracking-widest mb-4">
            We specialize in surveys, testing, collection, and safe &amp; Removal of Asbestos
          </p>

          <h1 className="text-white font-extrabold leading-tight mb-5 text-3xl sm:text-4xl md:text-5xl lg:text-[52px] max-w-[700px]">
            Axel Asbestos Removal Manchester Ltd
          </h1>

          <h2 className="text-white/85 font-normal text-base sm:text-lg md:text-xl mb-9 max-w-[540px]">
            Are you looking for an economical and safe solution for your asbestos needs?
          </h2>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-amber text-navy font-bold text-sm px-6 py-3.5 rounded-md hover:bg-amber-dark transition-colors duration-200"
            >
              Explore Our Services ▾
            </Link>
            <Link
              href="/about-us"
              className="inline-flex items-center border-2 border-white/60 text-white font-semibold text-sm px-6 py-3.5 rounded-md hover:border-amber hover:text-amber transition-colors duration-200"
            >
              More About Us!
            </Link>
          </div>
        </div>
      </section>

      {/* ── Trust Bar ──────────────────────────────────────────────── */}
      <section className="relative z-20 bg-white shadow-[0_4px_28px_rgba(0,0,0,0.12)]">
        <div className="max-w-site mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">

          {/* Card 1 — team photo + text */}
          <div className="flex gap-4 p-6 md:p-7 items-start">
            <img
              src={TEAM_IMG}
              alt="Asbestos removal team"
              className="w-[90px] h-[75px] object-cover rounded-lg flex-shrink-0"
            />
            <div>
              <p className="text-[13px] text-muted leading-relaxed mb-3">
                Reliable and trusted services to meet all your Asbestos Removal Services, feel free to
                request a free quote today!!
              </p>
              <Link
                href="/contact-us"
                className="inline-block border-2 border-green text-green text-[13px] font-bold px-4 py-2 rounded hover:bg-green hover:text-white transition-colors duration-200"
              >
                Contact Us Now
              </Link>
            </div>
          </div>

          {/* Card 2 — Google */}
          <div className="p-6 md:p-7 flex flex-col gap-2">
            <img src={GOOGLE_IMG} alt="Google 5 stars" className="h-14 w-auto object-contain" />
            <p className="text-[13.5px] font-bold text-navy">Trusted 97% Satisfaction</p>
            <p className="text-[13px] text-muted leading-relaxed">
              We understand that we must lead by example and are committed to further improving service.
            </p>
          </div>

          {/* Card 3 — Trustpilot */}
          <div className="p-6 md:p-7 bg-[#f5a623]/5 flex flex-col gap-2">
            <img src={TRUSTPILOT_IMG} alt="Trustpilot" className="h-14 w-auto object-contain" />
            <p className="text-[13.5px] font-bold text-navy">Sustainable Management</p>
            <p className="text-[13px] text-muted leading-relaxed">
              Almost 80 employees to carry out all essential operations daily to support our economy.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}