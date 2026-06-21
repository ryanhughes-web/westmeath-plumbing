"use client";
import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, ShieldCheck, Clock, Star, ChevronDown } from "lucide-react";
import { SmoothScrollHeroBackground } from "@/components/ui/smooth-scroll-hero";

// Shorter tunnel on mobile (detected client-side; SSR defaults to desktop value)
const SCROLL_HEIGHT = typeof window !== "undefined" && window.innerWidth < 768 ? 800 : 1500;
const DESKTOP_IMAGE = "/hero-plumber.png";
const MOBILE_IMAGE = "/hero-plumber.png";

const trustBadges = [
  { icon: ShieldCheck, label: "RGI Registered" },
  { icon: ShieldCheck, label: "Fully Insured" },
  { icon: Clock,       label: "24/7 Emergency" },
  { icon: Star,        label: "5★ Google Rating" },
];

export function PlumbingHero() {
  const { scrollY } = useScroll();

  const contentOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const contentY       = useTransform(scrollY, [0, 400], [0, -60]);

  return (
    <section aria-label="Hero">
      {/*
        Single wrapper with the same height as the scroll tunnel.
        Both the background AND the overlay live inside here so
        neither adds extra height outside this container.
      */}
      <div
        style={{ height: `calc(${SCROLL_HEIGHT}px + 100vh)`, backgroundColor: "#ffffff" }}
        className="relative w-full"
      >
        {/* Parallax background */}
        <SmoothScrollHeroBackground
          scrollHeight={SCROLL_HEIGHT}
          desktopImage={DESKTOP_IMAGE}
          mobileImage={MOBILE_IMAGE}
          initialClipPercentage={20}
          finalClipPercentage={80}
          imageAlt="Professional plumber at work in Westmeath, Ireland"
        />

        {/* Overlay content — sticky inside the same container */}
        <motion.div
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            opacity: contentOpacity,
            y: contentY,
            // pull it up so it overlaps the background, not stacks after it
            marginTop: `calc(-${SCROLL_HEIGHT}px - 100vh)`,
          }}
          className="pointer-events-none flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

          <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-white">
            {/* Live badge */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="pointer-events-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              Available Now — Emergency Callouts Westmeath
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-7xl"
            >
              Westmeath&apos;s
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
                Trusted Plumber
              </span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-blue-100 sm:text-xl"
            >
              Emergency leaks, boiler breakdowns, central heating installs —
              we&apos;re on the road in minutes, anywhere in County Westmeath.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.7 }}
              className="pointer-events-auto mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <a
                href="tel:+353857654321"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/15 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50"
                aria-label="Call Westmeath Plumbing now"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call Now — Free Quote
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20"
              >
                Get a Quote Online
              </a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.7 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-4"
            >
              {trustBadges.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm text-white backdrop-blur-sm"
                >
                  <Icon className="h-3.5 w-3.5 text-green-400" aria-hidden="true" />
                  {label}
                </div>
              ))}
            </motion.div>

            {/* Scroll cue */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.7 }}
              className="mt-14 flex flex-col items-center gap-1 text-xs text-white/50"
            >
              <span>Scroll to explore</span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
              >
                <ChevronDown className="h-5 w-5" aria-hidden="true" />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
