"use client";
import { useState } from "react";

const FORM_BG =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6954eeed748303d57862f5aa.png";
const ICON_SURVEY =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6986dd0ad017c31d2002a579.png";
const ICON_SAFE =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6986dd0a0a7fd1082cda1736.png";

const SERVICES = [
  "Domestic Asbestos Removal",
  "Commercial Asbestos Removal",
  "Industrial Asbestos Removal",
  "Asbestos Garage Removal",
  "Asbestos Roof Removal",
  "Asbestos Testing and Survey",
];

const inputClass =
  "w-full border border-gray-300 rounded-md px-3.5 py-3 text-sm text-navy placeholder-gray-400 focus:outline-none focus:border-green transition-colors duration-200 bg-white";

export default function AppointmentForm() {
  const [form, setForm] = useState({
    fullName: "", phone: "", email: "", service: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      className="relative py-20 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url('${FORM_BG}')` }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-navy/83" />

      <div className="relative z-10 max-w-site mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* ── Left — Text ───────────────────────────────────────── */}
        <div>
          <span className="inline-block text-amber text-[11px] font-black uppercase tracking-[3px] mb-4">
            Request Pickup
          </span>

          <h2 className="text-white font-extrabold leading-tight mb-5 text-2xl sm:text-3xl lg:text-[30px]">
            Safeguard Your Environment: Expert Asbestos Removal Services at Your Doorstep!
          </h2>

          <p className="text-white/80 text-sm leading-relaxed mb-10">
            Please complete the form to request a quote, and we&apos;ll get in touch with you.
            Alternatively, you can call us, and our specialists will be happy to assist you!
          </p>

          {/* Feature 1 */}
          <div className="flex gap-4 items-start mb-7">
            <img
              src={ICON_SURVEY}
              alt="Survey Specialists"
              className="w-12 h-12 object-contain flex-shrink-0 brightness-0 invert"
            />
            <div>
              <p className="text-white font-bold text-sm mb-1">Trusted Survey Specialists</p>
              <p className="text-white/70 text-[13px] leading-relaxed">
                Trusted experts delivering safe asbestos surveys and removal services.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex gap-4 items-start">
            <img
              src={ICON_SAFE}
              alt="Safe Removal"
              className="w-12 h-12 object-contain flex-shrink-0 brightness-0 invert"
            />
            <div>
              <p className="text-white font-bold text-sm mb-1">Safe Asbestos Removal</p>
              <p className="text-white/70 text-[13px] leading-relaxed">
                Reliable asbestos inspection, surveying, and safe removal services.
              </p>
            </div>
          </div>
        </div>

        {/* ── Right — Form ──────────────────────────────────────── */}
        <div className="bg-white rounded-xl shadow-[0_8px_50px_rgba(0,0,0,0.28)] p-8 md:p-9">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-10 gap-4 text-center">
              <div className="w-14 h-14 rounded-full bg-green/10 flex items-center justify-center text-green text-3xl">✓</div>
              <p className="text-navy font-bold text-lg">Thank you!</p>
              <p className="text-muted text-sm">We&apos;ll get in touch with you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-navy">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-navy">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+44"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-navy">Email *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              {/* Service */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-navy">Select Service *</label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  required
                  className={inputClass}
                >
                  <option value="">Select Service</option>
                  {SERVICES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-navy">Message</label>
                <textarea
                  name="message"
                  placeholder="Message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green text-white font-bold text-[15px] py-3.5 rounded-md hover:bg-green-dark transition-colors duration-200 tracking-wide mt-1"
              >
                Make An Appointment
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}