import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function CTASection() {
  return (
    <section className="pb-24 bg-[#f4f5fb]">
      <div className="max-w-[1280px] mx-auto px-4 xl:px-6">
        <div className="grid lg:grid-cols-2 overflow-hidden rounded-sm">
          {/* Left */}
          <div className="bg-[var(--color-amber)] px-10 md:px-14 py-12 md:py-14 text-white">
            <p className="font-extrabold text-sm mb-5">
              Providing Services For 10, 000 Customers!
            </p>

            <h2 className="text-[42px] md:text-[54px] font-black leading-tight mb-5">
              How do we work?
            </h2>

            <p className="text-[16px] leading-8 text-white/95">
              We specialize in roof removal and make sure that your
              building is safe and free of asbestos. The process
              of asbestos removal is fairly straightforward.
            </p>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-extrabold mt-8"
            >
              Our Specialty Areas
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Right */}
          <div className="bg-[var(--color-green)] px-10 md:px-14 py-12 md:py-14 text-white">
            <h2 className="text-[42px] md:text-[58px] font-black leading-tight mb-5">
              A leading Commercial And Residential Asbestos Removal
              Services Provider For 26 Years!!
            </h2>

            <p className="text-white/90 leading-8">
              Asbestos has fantastic thermal qualities and it is
              fire-retardant.
            </p>

            <div className="flex flex-wrap gap-8 items-center mt-10">
              <Link
                href="/contact-us"
                className="font-extrabold flex items-center gap-2"
              >
                Get Started Now
                <ArrowRight size={18} />
              </Link>

              <a
                href="tel:+441615244765"
                className="font-extrabold flex items-center gap-2"
              >
                <Phone size={18} />
                +441615244765
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}