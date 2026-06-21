"use client";
import * as React from "react";
import { ShieldCheck, Clock, Star, Wrench, Phone } from "lucide-react";

const items = [
  { icon: ShieldCheck, text: "RGI Registered" },
  { icon: Star,        text: "5★ Google Rating" },
  { icon: Clock,       text: "24/7 Emergency Response" },
  { icon: ShieldCheck, text: "Fully Insured" },
  { icon: Wrench,      text: "10+ Years Experience" },
  { icon: Phone,       text: "No Call-Out Fee" },
  { icon: Star,        text: "500+ Happy Customers" },
  { icon: ShieldCheck, text: "Westmeath's Trusted Plumber" },
];

// Duplicate for seamless infinite loop
const allItems = [...items, ...items];

export function MarqueeStrip() {
  return (
    <div className="relative overflow-hidden border-y border-blue-100 bg-white py-3.5" aria-hidden="true">
      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />

      <div
        className="flex w-max gap-10"
        style={{
          animation: "marquee 30s linear infinite",
        }}
      >
        {allItems.map((item, i) => (
          <div key={i} className="flex items-center gap-2.5 whitespace-nowrap">
            <item.icon className="h-3.5 w-3.5 flex-shrink-0 text-orange-500" />
            <span className="text-sm font-medium text-blue-900">{item.text}</span>
            <span className="ml-2 text-blue-200">·</span>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          div[style] { animation: none; }
        }
      `}</style>
    </div>
  );
}
