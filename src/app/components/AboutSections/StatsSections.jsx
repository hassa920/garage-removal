"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const BANNER_BG =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954ee91edb8a2a989013e4c.png";

const ICON_EMPLOYEES =
  "https://storage.googleapis.com/msgsndr/DWO79D5iczhTKL6AxRzY/media/68baf6472398effb61ca0c19.png";
const ICON_VEHICLES =
  "https://storage.googleapis.com/msgsndr/DWO79D5iczhTKL6AxRzY/media/68baf649561de179f6f96a13.png";
const ICON_COVERAGE =
  "https://storage.googleapis.com/msgsndr/DWO79D5iczhTKL6AxRzY/media/68baf64a22e8c7acf7db9086.png";

/* ── Animated counter hook ─────────────────────────── */
function useCounter(target, duration = 1800, startOnView = true) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    if (!startOnView) { animateCount(); return; }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          animateCount();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
    // eslint-disable-next-line
  }, []);

  function animateCount() {
    const isPercent = typeof target === "string" && target.includes("%");
    const numericTarget = parseInt(target);
    const startTime = performance.now();
    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * numericTarget);
      setCount(current);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  return { count, ref };
}

/* ── Single stat card ──────────────────────────────── */
function StatCard({ icon, targetNum, suffix = "", label }) {
  const { count, ref } = useCounter(targetNum);
  return (
    <div ref={ref} className="flex flex-col items-center gap-3 text-center">
      <img src={icon} alt={label} className="w-14 h-14 object-contain brightness-0 invert" />
      <p className="text-white font-black text-4xl sm:text-5xl leading-none">
        {count}{suffix}
      </p>
      <p className="text-white/80 text-sm font-semibold leading-snug max-w-[130px]">{label}</p>
    </div>
  );
}

export default function StatsSection() {
  /* satisfaction counter */
  const { count: satCount, ref: satRef } = useCounter(97);

  return (
    <div>

      {/* ── Dark full-width banner ─────────────────────────────
           pb-20 gives the banner its own natural bottom space so
           buttons are fully visible BEFORE the stats grid starts. */}
      <section
        className="relative bg-cover bg-center bg-no-repeat pt-16 pb-20"
        style={{ backgroundImage: `url('${BANNER_BG}')` }}
      >
        {/* dark overlay */}
        <div className="absolute inset-0 bg-navy/85" />

        {/* text + buttons — z-10 keeps them above overlay, never clipped */}
        <div className="relative z-10 max-w-[780px] mx-auto px-5 text-center">
          <p className="text-amber text-[11px] font-black uppercase tracking-[3px] mb-4">
            We Provide Commercial Asbestos Removal Services For A Range Of Industries
          </p>
          <h2 className="text-white font-extrabold text-3xl sm:text-4xl md:text-[42px] leading-tight mb-8">
            A Leading Commercial And
            <br className="hidden sm:block" /> Residential Asbestos
            <br className="hidden sm:block" /> Removal Services Provider
            <br className="hidden sm:block" /> For 26 Years
          </h2>

          {/* Buttons — always fully visible, never overlapped */}
          <div className="flex flex-wrap gap-4 justify-center pb-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-amber text-navy font-bold text-sm px-7 py-3.5 rounded-md hover:bg-amber-dark transition-colors duration-200"
            >
              Get Started Now ⊕
            </Link>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 border-2 border-white text-white font-bold text-sm px-7 py-3.5 rounded-md hover:bg-white/10 transition-colors duration-200"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats grid ─────────────────────────────────────────
           -mt-10 pulls the grid UP so it visually overlaps the
           banner's bottom edge (the dark bg peeks behind cards).
           relative + z-20 keeps it layered correctly.
           No absolute positioning → no content ever gets hidden. */}
      <div className="relative z-20 -mt-10 max-w-site mx-auto grid grid-cols-2 lg:grid-cols-4 shadow-[0_8px_40px_rgba(0,0,0,0.25)]">

        {/* Card 1 — Employees */}
        <div className="bg-green flex flex-col items-center justify-center gap-3 py-10 px-4 sm:px-6 text-center border-r border-green-dark/40">
          <img
            src={ICON_EMPLOYEES}
            alt="Qualified Employees"
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain brightness-0 invert"
          />
          <p className="text-white font-black text-4xl sm:text-5xl leading-none">52</p>
          <p className="text-white/85 text-xs sm:text-sm font-semibold leading-snug max-w-[120px]">
            Qualified Employees Work With Us
          </p>
        </div>

        {/* Card 2 — Vehicles */}
        <div className="bg-green flex flex-col items-center justify-center gap-3 py-10 px-4 sm:px-6 text-center border-r border-green-dark/40">
          <img
            src={ICON_VEHICLES}
            alt="Collection Vehicles"
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain brightness-0 invert"
          />
          <p className="text-white font-black text-4xl sm:text-5xl leading-none">16</p>
          <p className="text-white/85 text-xs sm:text-sm font-semibold leading-snug max-w-[120px]">
            Collection Vehicles In Our Fleet
          </p>
        </div>

        {/* Card 3 — Waste Coverage */}
        <div className="bg-green flex flex-col items-center justify-center gap-3 py-10 px-4 sm:px-6 text-center border-r border-green-dark/40">
          <img
            src={ICON_COVERAGE}
            alt="Geographical Waste Coverage"
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain brightness-0 invert"
          />
          <p className="text-white font-black text-4xl sm:text-5xl leading-none">65%</p>
          <p className="text-white/85 text-xs sm:text-sm font-semibold leading-snug max-w-[120px]">
            A True Geographical Waste Coverage
          </p>
        </div>

        {/* Card 4 — Customer Satisfaction (amber) */}
        <div
          ref={satRef}
          className="bg-amber flex flex-col items-center justify-center gap-2 py-10 px-4 sm:px-6 text-center"
        >
          <p className="text-navy font-black text-4xl sm:text-5xl leading-none">{satCount}%</p>
          <p className="text-navy font-extrabold text-sm sm:text-base leading-snug">
            Customer Satisfaction
          </p>
          <p className="text-navy/80 text-[11.5px] sm:text-[12.5px] leading-relaxed max-w-[170px] mt-1">
            Based on 750+ reviews of 6,154 works and Projects, with 2,194 Happy Clients who deeply
            trust our services.
          </p>
        </div>

      </div>

    </div>
  );
}