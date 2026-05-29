import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CommercialSection() {
  return (
    <section className="bg-[#f4f5fb] py-20 md:py-24 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 xl:px-6">
        <div className="grid lg:grid-cols-2 gap-14 xl:gap-24 items-center">
          
          {/* LEFT IMAGE */}
          <div className="relative w-full">
            <div className="overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.08)]">
              <img
                src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954f85d748303783d63da76.png"
                alt="Commercial Asbestos Removal"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex flex-col justify-center">
            {/* Top Small Heading */}
            <p className="text-[var(--color-green)] text-[15px] md:text-[16px] font-extrabold uppercase tracking-[2px] mb-4">
              Providing Services For 10, 000 Customers!
            </p>

            {/* Main Heading */}
            <h2 className="text-[#0f1736] text-[38px] sm:text-[48px] md:text-[58px] xl:text-[64px] leading-[1.08] font-black mb-7 max-w-[700px]">
              Safe removal of asbestos from Commercial Sites
            </h2>

            {/* Description */}
            <p className="text-[#666666] text-[16px] md:text-[17px] leading-[2] max-w-[620px]">
              As a professional asbestos removal company, we ensure
              safe and complete commercial asbestos removal through
              the use of a combination of cutting-edge equipment with
              approved procedures and techniques. We also follow a
              stringent set of asbestos removal processes that are
              compliant with the regulations of HSE. Our top priority
              is the health and safety of our clients.
            </p>

            {/* Button */}
            <div className="mt-10">
              <Link
                href="/services"
                className="
                  inline-flex
                  items-center
                  gap-2
                  bg-[var(--color-green)]
                  hover:bg-[var(--color-green-dark)]
                  text-white
                  font-extrabold
                  text-[16px]
                  px-8
                  py-4
                  rounded-md
                  shadow-lg
                  hover:shadow-xl
                  transition-all
                  duration-300
                "
              >
                Our Specialty Areas
                <ArrowRight size={18} strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}