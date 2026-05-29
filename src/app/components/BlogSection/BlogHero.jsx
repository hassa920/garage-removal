"use client";

const HERO_BG =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954eee5a1dffcde51e1b015.png";

export default function BlogHero({ title = "Blogs" }) {
  return (
    <section
      className="relative min-h-[280px] sm:min-h-[320px] flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url('${HERO_BG}')` }}
    >
      <div className="absolute inset-0 bg-navy/80" />
      <div className="relative z-10 text-center px-5 py-16">
        <h1 className="text-white font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight drop-shadow-lg">
          {title}
        </h1>
      </div>
    </section>
  );
}