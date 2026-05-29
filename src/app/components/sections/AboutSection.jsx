"use client";
import Link from "next/link";

const ABOUT_IMG =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954ee91edb8a2a989013e4c.png";
const BOX_ICON =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/bd82db92-a2c3-4c1e-8ac4-207d7ec7bbec.png";

export default function AboutSection() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-site mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

        {/* ── Left — Image ────────────────────────────────────── */}
        <div className="w-full">
          <img
            src={ABOUT_IMG}
            alt="Asbestos removal workers in protective gear"
            className="w-full h-auto max-h-[500px] object-cover rounded-xl shadow-lg"
          />
        </div>

        {/* ── Right — Content ─────────────────────────────────── */}
        <div className="flex flex-col">

          {/* Heading + CTA row */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
            <h2 className="text-navy font-extrabold leading-tight text-xl sm:text-2xl lg:text-[22px] max-w-[480px]">
              Providing Trusted, Competitive And Reliable Business for your Asbestos requirement On A
              Scheduled Time Or Call In Service.
            </h2>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-1.5 bg-green text-white text-sm font-bold px-5 py-2.5 rounded-md hover:bg-green-dark transition-colors duration-200 flex-shrink-0"
            >
              Contact us →
            </Link>
          </div>

          {/* Body text */}
          <p className="text-muted text-[13.5px] leading-relaxed mb-3">
            We are a Licenced Health &amp; Safety Nationwide with offices in Halifax, St. Helensshire,
            London, Scotland, Wales and the Midlands.
          </p>
          <p className="text-muted text-[13.5px] leading-relaxed mb-6">
            Your one-stop destination for safe asbestos removal and disposal in UK. We provide a
            comprehensive range of asbestos removal services in UK for domestic, industrial and
            commercial properties.
          </p>

          {/* Info box */}
          <div className="flex gap-4 items-start bg-gray-50 border-l-4 border-green rounded-lg p-4 mb-5">
            <img
              src={BOX_ICON}
              alt="Survey icon"
              className="w-12 h-12 object-contain flex-shrink-0"
            />
            <p className="text-[13px] text-muted leading-relaxed">
              If you need a Survey or advice relating to your asbestos-related problems, we can provide
              you with packages that are customised to cater to your specific requirements. We apply the
              most effective and current techniques for removing asbestos quickly and safely.
            </p>
          </div>

          {/* Quote CTA */}
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 border-2 border-green text-green text-[13.5px] font-bold px-5 py-2.5 rounded-full hover:bg-green hover:text-white transition-colors duration-200 mb-4 self-start"
          >
            Request a quote ⊕
          </Link>

          <p className="text-muted text-[13px] leading-relaxed mb-6">
            Detailed method statements are designed to make sure that best practices are implemented at
            all times and they are compliant with UK&apos;s rules and regulations.
          </p>

          {/* Buttons row */}
          <div className="flex flex-wrap gap-3 mb-6">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 border-2 border-amber text-navy text-sm font-bold px-5 py-2.5 rounded-md hover:bg-amber transition-colors duration-200"
            >
              Explore Services →
            </Link>
            <Link
              href="/about-us"
              className="inline-flex items-center bg-amber text-navy text-sm font-bold px-5 py-2.5 rounded-md hover:bg-amber-dark transition-colors duration-200"
            >
              About us
            </Link>
          </div>

          {/* Bullet list */}
          <ul className="flex flex-col gap-3">
            {[
              "Commercial & Business Asbestos Removal Services Experts",
              "Provide Regular, Reliable and Convenient Services",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-[13.5px] font-semibold text-navy">
                <span className="text-green mt-0.5">✅</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}