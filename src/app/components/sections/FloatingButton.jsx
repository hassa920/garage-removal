"use client";
import Link from "next/link";

export default function FloatingButtons() {
  return (
    <div className="fixed right-4 bottom-4 z-[900] flex flex-col gap-2.5">
      {/* Phone */}
      <a
        href="tel:+441615244765"
        aria-label="Call us"
        title="Call us"
        className="w-11 h-11 rounded-full bg-green text-white flex items-center justify-center shadow-[0_4px_16px_rgba(0,0,0,0.28)] hover:bg-green-dark transition-colors duration-200 text-lg"
      >
        📞
      </a>

      {/* Chat */}
      <Link
        href="/contact-us"
        aria-label="Contact us"
        title="Contact us"
        className="w-11 h-11 rounded-full bg-amber text-navy flex items-center justify-center shadow-[0_4px_16px_rgba(0,0,0,0.28)] hover:bg-amber-dark transition-colors duration-200 text-lg"
      >
        💬
      </Link>
    </div>
  );
}
