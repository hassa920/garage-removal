"use client";
import Link from "next/link";

const ABOUT_IMG =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954f765edb8a2657d02160d.png";

export default function AboutIntro() {
  return (
    <section className="bg-white py-14 lg:py-18">
      <div className="max-w-site mx-auto px-5">

        {/* ── Top heading + CTA row ─────────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5 mb-10">
          <h2 className="text-navy font-extrabold text-2xl sm:text-3xl lg:text-[28px] leading-tight max-w-[600px]">
            Axel Asbestos Removal Manchester Ltd, Is One Of The Leading Asbestos Survey And Removal
            Companies In England.
          </h2>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 bg-green text-white font-bold text-sm px-6 py-3 rounded-md hover:bg-green-dark transition-colors duration-200 flex-shrink-0 self-start"
          >
            Contact Us →
          </Link>
        </div>

        {/* ── Image + body text ────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">

          {/* Left — image */}
          <div>
            <img
              src={ABOUT_IMG}
              alt="Asbestos removal technicians at work"
              className="w-full h-auto max-h-[380px] object-cover rounded-xl shadow-lg"
            />
          </div>

          {/* Right — body */}
          <div className="flex flex-col justify-between gap-6">
            <p className="text-muted text-[14px] leading-[1.85] ">
              We have more than 20 years of experience in the asbestos industry and work with a
              hand-picked team of technicians who are trained, knowledgeable and licensed. No project
              is too big or small for us and we undertake asbestos removal in England ranging from
              commercial and industrial properties to domestic buildings. We provide our clients with
              bespoke asbestos survey and offer advice on how best to manage any asbestos found at
              their premises. Utilising cutting-edge tools and the latest techniques allows us to
              assess properties with precision. Our team of experts ensure the highest level of
              protection for your assets whilst making sure that you are compliant with the HSE
              legislation and maintaining a healthy and safe environment. We discreetly conduct
              inspections to relieve any concerns relating to the possible existence of asbestos
              within your premises.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-green text-white font-bold text-sm px-6 py-3 rounded-md hover:bg-green-dark transition-colors duration-200"
              >
                Our Services ⊕
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-amber text-navy font-bold text-sm px-6 py-3 rounded-md hover:bg-amber-dark transition-colors duration-200"
              >
                Contact Us
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}