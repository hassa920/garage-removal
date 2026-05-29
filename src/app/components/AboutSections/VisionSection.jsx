"use client";

const VISION_IMG =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954eeed748303d57862f5aa.png";

export default function VisionSection() {
  return (
    <section className="bg-light py-16 lg:py-20">
      <div className="max-w-site mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

        {/* ── Left — Image ─────────────────────────────────── */}
        <div>
          <img
            src={VISION_IMG}
            alt="Asbestos removal team protective gear"
            className="w-full h-auto max-h-[480px] object-cover rounded-xl shadow-lg"
          />
        </div>

        {/* ── Right — Vision text ──────────────────────────── */}
        <div>
          <h2 className="text-navy font-extrabold text-2xl sm:text-3xl mb-6">Our Vision</h2>

          <div className="flex flex-col gap-5 text-muted text-[14px] leading-[1.9]">
            <p>
              Our vision is to be a trusted leader in asbestos removal services, recognised for
              setting the highest standards in safety, professionalism, and environmental
              responsibility. We strive to create a future where homes, workplaces, and public
              spaces are free from the dangers of asbestos, allowing people to live and work with
              confidence and peace of mind.
            </p>
            <p>
              We envision an organisation that consistently exceeds industry regulations by adopting
              best practices, advanced equipment, and innovative techniques that reduce risk and
              improve efficiency. Safety is at the core of everything we do—from initial inspection
              and risk assessment to final clearance and certification. By maintaining rigorous
              training programs, we ensure our team remains highly skilled, knowledgeable, and
              prepared to manage even the most complex asbestos challenges.
            </p>
            <p>
              Environmental responsibility is a key pillar of our vision. We aim to minimise
              environmental impact through responsible waste handling, secure transportation, and
              approved disposal methods. By working closely with regulatory bodies and licensed
              disposal facilities, we ensure asbestos materials are managed ethically and
              sustainably, protecting future generations.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}