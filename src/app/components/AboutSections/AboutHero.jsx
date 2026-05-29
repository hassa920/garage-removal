"use client";

const HERO_BG =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954f765edb8a2657d02160d.png";

export default function AboutHero() {
  return (
    <section
      className="relative min-h-[280px] sm:min-h-[340px] flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url('${HERO_BG}')` }}
    >
      {/* Dark overlay — matches reference: deep navy ~85% */}
      <div className="absolute inset-0 bg-navy/50" />

      {/* Centered heading */}
      <div className="relative z-10 text-center px-5 py-16">
        <h1 className="text-white font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight drop-shadow-lg">
          About Us
        </h1>
      </div>
    </section>
  );
}