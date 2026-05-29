"use client";
import Link from "next/link";

const LOGO =
  "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6989757338f77a1379f43608.png";

const companyLinks = [
  { label: "Home",       href: "/" },
  { label: "About us",   href: "/about-us" },
  { label: "Services",   href: "/services" },
  { label: "FAQs",       href: "/faqs" },
  { label: "Contact Us", href: "/contact-us" },
];

const serviceLinks = [
  { label: "Asbestos Testing and survey",  href: "/asbestos-testing-and-survey" },
  { label: "Asbestos Roof Removal",         href: "/asbestos-roof-removal" },
  { label: "Asbestos Garage Removal",       href: "/asbestos-garage-removal" },
  { label: "Industrial Asbestos Removal",   href: "/blogs/industrial-asbestos-blogs" },
  { label: "Commercial Asbestos Removal",   href: "/blogs/commercial-asbestos-blogs" },
  { label: "Domestic Asbestos Removal",     href: "/blogs/domestic-asbestos-blogs" },
];

function FooterHeading({ children }) {
  return (
    <h4 className="text-white font-bold text-[15px] mb-4 pb-2 border-b-2 border-green inline-block">
      {children}
    </h4>
  );
}

function FooterLink({ href, children, external }) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer"
        className="text-white/60 text-[13.5px] hover:text-amber transition-colors duration-150 leading-relaxed">
        {children}
      </a>
    );
  }
  return (
    <Link href={href}
      className="text-white/60 text-[13.5px] hover:text-amber transition-colors duration-150 leading-relaxed">
      {children}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="bg-footer">

      {/* ── Main grid ───────────────────────────────────────── */}
      <div className="max-w-site mx-auto px-5 pt-14 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <img src={LOGO} alt="Axel Asbestos Removal" className="h-14 w-auto object-contain mb-4" />
          <p className="text-white/60 text-[13px] leading-relaxed">
            Safe, licensed asbestos removal services protecting health, property, and the environment
            through strict compliance and expertise.
          </p>
        </div>

        {/* Company */}
        <div>
          <FooterHeading>Company</FooterHeading>
          <ul className="flex flex-col gap-2.5">
            {companyLinks.map((l) => (
              <li key={l.href}><FooterLink href={l.href}>{l.label}</FooterLink></li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <FooterHeading>Services</FooterHeading>
          <ul className="flex flex-col gap-2.5">
            {serviceLinks.map((l) => (
              <li key={l.href}><FooterLink href={l.href}>{l.label}</FooterLink></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <FooterHeading>Contact Us</FooterHeading>
          <ul className="flex flex-col gap-3">
            <li className="text-white/60 text-[13.5px] leading-relaxed flex items-start gap-2">
              <span className="mt-0.5 text-amber flex-shrink-0">📍</span>
              153B Princess Rd, Manchester M14 4RE, United Kingdom
            </li>
            <li>
              <a href="mailto:info@garageremovalsmanchester.com"
                className="text-white/60 text-[13.5px] hover:text-amber transition-colors break-all">
                info@garageremovalsmanchester.com
              </a>
            </li>
            <li>
              <a href="tel:+441615244765"
                className="text-white/60 text-[13.5px] hover:text-amber transition-colors font-semibold">
                +441615244765
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* ── Bottom bar ──────────────────────────────────────── */}
      <div className="bg-[#0d1520] border-t border-white/10">
        <div className="max-w-site mx-auto px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 flex-wrap">

          <p className="text-white/45 text-[12.5px] text-center sm:text-left">
            ©2025 Axel Asbestos Removal Manchester Ltd, All Rights Reserved.
          </p>

          {/* Socials */}
          <div className="flex gap-3 items-center">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-white/45 hover:text-amber transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer"
              aria-label="X (Twitter)"
              className="text-white/45 hover:text-amber transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-white/45 hover:text-amber transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
          </div>

          {/* Legal links */}
          <div className="flex items-center gap-2 text-[12.5px]">
            <Link href="/term-and-condition" className="text-white/45 hover:text-amber transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="text-white/25">|</span>
            <Link href="/privacy-policy" className="text-white/45 hover:text-amber transition-colors">
              Privacy Policy
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
}