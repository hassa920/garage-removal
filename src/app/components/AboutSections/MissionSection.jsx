"use client";

const MISSION_IMG =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954eee5a1dffcde51e1b015.png";
const ICON_SATISFACTION =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/951ba665-215e-48f8-a7ab-d76534049817.png";
const ICON_MANAGEMENT =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/8b4bea39-23e2-4974-908c-6b447e337b32.png";

export default function MissionSection() {
  return (
    <section className="bg-white pt-16 lg:pt-20 pb-16 lg:pb-20">
      <div className="max-w-site mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

        {/* ── Left — text ─────────────────────────────────── */}
        <div>
          <h2 className="text-navy font-extrabold text-2xl sm:text-3xl mb-5">Our Mission</h2>

          <p className="text-muted text-[14px] leading-[1.85] mb-10">
            Our mission is to provide safe, reliable, and fully compliant asbestos removal services
            that protect people, property, and the environment. We are committed to using
            industry-approved methods, highly trained professionals, and strict safety standards to
            minimise risk and ensure peace of mind. Through transparency, responsibility, and care,
            we aim to create healthier spaces for homes, businesses, and communities.
          </p>

          {/* Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            {/* Card 1 */}
            <div className="flex flex-col gap-3 p-5 border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <img
                src={ICON_SATISFACTION}
                alt="Trusted 97% Satisfaction"
                className="w-14 h-14 object-contain"
              />
              <h3 className="text-navy font-bold text-[15px]">Trusted 97% Satisfaction</h3>
              <p className="text-muted text-[13px] leading-relaxed">
                We understand that we must lead by example are committed to further improving health.
              </p>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col gap-3 p-5 border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <img
                src={ICON_MANAGEMENT}
                alt="Sustainable Management"
                className="w-14 h-14 object-contain"
              />
              <h3 className="text-navy font-bold text-[15px]">Sustainable Management</h3>
              <p className="text-muted text-[13px] leading-relaxed">
                Our team of more than 80 employees carry out all essential operations to support economy.
              </p>
            </div>

          </div>
        </div>

        {/* ── Right — image ────────────────────────────────── */}
        <div>
          <img
            src={MISSION_IMG}
            alt="Asbestos removal professionals at work"
            className="w-full h-auto max-h-[460px] object-cover rounded-xl shadow-lg"
          />
        </div>

      </div>
    </section>
  );
}