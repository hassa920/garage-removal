"use client";
import { useState } from "react";
import Link from "next/link";

const companyLinks = [
  { label: "Asbestos Survey",   href: "/asbestos-survey" },
  { label: "Asbestos Testing",  href: "/asbestos-testing" },
  { label: "Asbestos Removal",  href: "/asbestos-removal" },
];

const serviceLinks = [
  { label: "Domestic Asbestos Removal",       href: "/blogs/domestic-asbestos-blogs" },
  { label: "Commercial Asbestos Removal",     href: "/blogs/commercial-asbestos-blogs" },
  { label: "Industrial Asbestos Removal",     href: "/blogs/industrial-asbestos-blogs" },
  { label: "Asbestos Garage Removal",         href: "/asbestos-garage-removal" },
  { label: "Asbestos Roof Removal",           href: "/asbestos-roof-removal" },
  { label: "Asbestos Testing and Survey",     href: "/asbestos-testing-and-survey" },
];

function DropdownMenu({ items, onClose }) {
  return (
    <ul className="absolute top-full left-0 mt-0 min-w-[220px] bg-navy border border-white/10 rounded-md shadow-2xl z-50 py-2">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            onClick={onClose}
            className="block px-5 py-2.5 text-white text-[13px] hover:bg-amber/10 hover:text-amber transition-colors duration-150"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [companyOpen, setCompanyOpen]   = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <nav className="sticky top-0 z-[1000] bg-navy shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
      <div className="max-w-site mx-auto px-5 flex items-center justify-between h-[68px] gap-3">

        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <img
            src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/llvXN95MaNBo159EkGS5/media/6989757338f77a1379f43608.png"
            alt="Axel Asbestos Removal"
            className="h-[46px] w-auto object-contain"
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">
          {/* Home */}
          <li>
            <Link href="/" className="text-white text-[13.5px] font-semibold px-3 py-2 rounded hover:text-amber transition-colors">
              Home
            </Link>
          </li>

          {/* About */}
          <li>
            <Link href="/about-us" className="text-white text-[13.5px] font-semibold px-3 py-2 rounded hover:text-amber transition-colors">
              About us
            </Link>
          </li>

          {/* Company dropdown */}
          <li
            className="relative"
            onMouseEnter={() => setCompanyOpen(true)}
            onMouseLeave={() => setCompanyOpen(false)}
          >
            <button className="text-white text-[13.5px] font-semibold px-3 py-2 rounded hover:text-amber transition-colors flex items-center gap-1 cursor-pointer bg-transparent border-none">
              Company <span className="text-[10px] mt-[1px]">▾</span>
            </button>
            {companyOpen && (
              <DropdownMenu items={companyLinks} onClose={() => setCompanyOpen(false)} />
            )}
          </li>

          {/* Services dropdown */}
          <li
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button className="text-white text-[13.5px] font-semibold px-3 py-2 rounded hover:text-amber transition-colors flex items-center gap-1 cursor-pointer bg-transparent border-none">
              Services <span className="text-[10px] mt-[1px]">▾</span>
            </button>
            {servicesOpen && (
              <DropdownMenu items={serviceLinks} onClose={() => setServicesOpen(false)} />
            )}
          </li>

          <li>
            <Link href="/blogs" className="text-white text-[13.5px] font-semibold px-3 py-2 rounded hover:text-amber transition-colors">
              Blogs
            </Link>
          </li>
          <li>
            <Link href="/faqs" className="text-white text-[13.5px] font-semibold px-3 py-2 rounded hover:text-amber transition-colors">
              FAQs
            </Link>
          </li>
          <li>
            <Link href="/contact-us" className="text-white text-[13.5px] font-semibold px-3 py-2 rounded hover:text-amber transition-colors">
              Contact us
            </Link>
          </li>
        </ul>

        {/* Phone CTA */}
        <a
          href="tel:+441615244765"
          className="hidden sm:inline-flex items-center bg-green text-white text-[13px] font-bold px-4 py-2.5 rounded-md hover:bg-green-dark transition-colors flex-shrink-0"
        >
          +441615244765
        </a>

        {/* Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden flex flex-col gap-[5px] p-1.5 bg-transparent border-none cursor-pointer"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-white rounded transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white rounded transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white rounded transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy border-t border-white/10 px-5 py-4 flex flex-col gap-1">
          <Link href="/" onClick={closeMobile} className="text-white text-sm font-semibold py-2.5 border-b border-white/5 hover:text-amber transition-colors">Home</Link>
          <Link href="/about-us" onClick={closeMobile} className="text-white text-sm font-semibold py-2.5 border-b border-white/5 hover:text-amber transition-colors">About us</Link>

          {/* Company accordion */}
          <div>
            <button
              onClick={() => setCompanyOpen(!companyOpen)}
              className="text-white text-sm font-semibold py-2.5 border-b border-white/5 w-full text-left flex justify-between items-center hover:text-amber transition-colors bg-transparent border-x-0 border-t-0 cursor-pointer"
            >
              Company <span>{companyOpen ? "▴" : "▾"}</span>
            </button>
            {companyOpen && (
              <div className="pl-4 bg-white/5 rounded-md my-1">
                {companyLinks.map((l) => (
                  <Link key={l.href} href={l.href} onClick={closeMobile}
                    className="block text-white/80 text-[13px] py-2 hover:text-amber transition-colors">
                    {l.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Services accordion */}
          <div>
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="text-white text-sm font-semibold py-2.5 border-b border-white/5 w-full text-left flex justify-between items-center hover:text-amber transition-colors bg-transparent border-x-0 border-t-0 cursor-pointer"
            >
              Services <span>{servicesOpen ? "▴" : "▾"}</span>
            </button>
            {servicesOpen && (
              <div className="pl-4 bg-white/5 rounded-md my-1">
                {serviceLinks.map((l) => (
                  <Link key={l.href} href={l.href} onClick={closeMobile}
                    className="block text-white/80 text-[13px] py-2 hover:text-amber transition-colors">
                    {l.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/blogs"      onClick={closeMobile} className="text-white text-sm font-semibold py-2.5 border-b border-white/5 hover:text-amber transition-colors">Blogs</Link>
          <Link href="/faqs"       onClick={closeMobile} className="text-white text-sm font-semibold py-2.5 border-b border-white/5 hover:text-amber transition-colors">FAQs</Link>
          <Link href="/contact-us" onClick={closeMobile} className="text-white text-sm font-semibold py-2.5 border-b border-white/5 hover:text-amber transition-colors">Contact us</Link>

          <a href="tel:+441615244765"
            className="mt-3 inline-flex justify-center bg-green text-white text-sm font-bold px-4 py-3 rounded-md hover:bg-green-dark transition-colors">
            +441615244765
          </a>
        </div>
      )}
    </nav>
  );
}