"use client";
import * as React from "react";
import { Phone } from "lucide-react";

export function StickyMobileBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 flex gap-3 border-t border-blue-100 bg-white px-4 py-3 shadow-lg md:hidden"
      role="complementary"
      aria-label="Quick contact"
    >
      <a
        href="tel:+353857654321"
        className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 text-sm font-semibold text-white transition-all duration-200 active:bg-orange-600"
        aria-label="Call now"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call Now
      </a>
      <a
        href="#contact"
        className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-700 py-3 text-sm font-semibold text-white transition-all duration-200 active:bg-blue-800"
        aria-label="Get a quote"
      >
        Get a Quote
      </a>
    </div>
  );
}
