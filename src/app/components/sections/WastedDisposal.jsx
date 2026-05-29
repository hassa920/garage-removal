"use client";

const WORKERS_IMG =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954ee91edb8a2a989013e4c.png";
const ICON_SATISFACTION =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/52060816-d0b4-4b35-890c-31110cdf2f88.png";
const ICON_MANAGEMENT =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/9317f232-b4b4-4b44-b8ed-fe216a0f4b70.png";

const features = [
  {
    icon: ICON_SATISFACTION,
    title: "Trusted 97% Satisfaction",
    desc: "We understand that we must lead by example are committed to further improving health & safety.",
  },
  {
    icon: ICON_MANAGEMENT,
    title: "Sustainable Management",
    desc: "Our team of more than 80 employees carry out all essential operations to support economy. collection.",
  },
];

export default function WasteDisposal() {
  return (
    <section className="bg-green-bg py-16 lg:py-20">
      <div className="max-w-site mx-auto px-5 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-16 items-center">

        {/* ── Left — Text ─────────────────────────────────────── */}
        <div>
          <p className="text-amber text-[11px] font-black uppercase tracking-[3px] mb-5">
            SAFE AND COMPLIANT ASBESTOS WASTE DISPOSAL
          </p>

          <p className="text-white/80 text-sm leading-relaxed mb-10">
            Our fully sealed, enclosed skips are collected by our inhouse team of ADR trained drivers,
            with asbestos waste loads overseen by a qualified DGSA. We also accept waste asbestos tipped
            by specialist contractors at our Willesden Junction site. Full compliance documentation is
            required and all asbestos waste tipped must be double-wrapped or bagged with correct packaging
            symbols in line with legislation.
          </p>

          {/* Feature list */}
          <div className="flex flex-col gap-7">
            {features.map((f) => (
              <div key={f.title} className="flex gap-4 items-start">
                <img
                  src={f.icon}
                  alt={f.title}
                  className="w-12 h-12 object-contain flex-shrink-0"
                  style={{ filter: "brightness(0) saturate(100%) invert(72%) sepia(84%) saturate(500%) hue-rotate(5deg)" }}
                />
                <div>
                  <p className="text-white font-bold text-[15px] mb-1.5">{f.title}</p>
                  <p className="text-white/70 text-[13.5px] leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right — Image ────────────────────────────────────── */}
        <div>
          <img
            src={WORKERS_IMG}
            alt="Safe asbestos waste disposal workers"
            className="w-full h-auto max-h-[420px] object-cover rounded-xl shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}