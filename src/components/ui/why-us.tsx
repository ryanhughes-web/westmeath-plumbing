"use client";
import * as React from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { ShieldCheck, Lock, DollarSign, Clock, Star } from "lucide-react";
import { WhyUsShaderBg } from "@/components/ui/why-us-shader-bg";
import Image from "next/image";

const points = [
  { icon: ShieldCheck, title: "RGI Registered",       desc: "Fully registered with the Register of Gas Installers of Ireland — required for all gas and boiler work." },
  { icon: Lock,        title: "Fully Insured",        desc: "Public liability insurance in place for every job — protecting you and your property at all times." },
  { icon: DollarSign,  title: "Transparent Pricing",  desc: "You'll get a clear quote before any work begins. No surprise charges, no hidden extras." },
  { icon: Clock,       title: "Fast Response",        desc: "Emergency or routine, we aim to be with you within 60 minutes anywhere in Westmeath." },
];

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));

  React.useEffect(() => {
    if (!inView) return;
    const controls = animate(count, to, { duration: 1.6, ease: "easeOut" });
    return controls.stop;
  }, [inView, count, to]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>{suffix}
    </span>
  );
}

export function WhyUs() {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const cardRef = React.useRef(null);
  const cardInView = useInView(cardRef, { once: true, margin: "-80px" });

  return (
    <>
      <hr className="section-rule mx-8" />
      <section
        id="why-us"
        className="relative overflow-hidden py-24"
        aria-labelledby="why-heading"
      >
        {/* WebGL blue-wave background — uses site palette, no dark colours */}
        <WhyUsShaderBg />
        {/* Soft top/bottom fade so it blends cleanly with adjacent sections */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent z-10" />

        <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">

            {/* Left */}
            <div ref={ref}>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
              >
                <span className="text-sm font-semibold uppercase tracking-widest text-orange-500">Why Choose Us</span>
                <h2 id="why-heading" className="mt-3 font-heading text-3xl font-bold leading-snug text-blue-900 sm:text-4xl">
                  Qualified. Trusted.<br />Local to Westmeath.
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-slate-500">
                  We&apos;re not a national franchise — we&apos;re a local Westmeath business that lives and works in the same community as our customers.
                </p>
              </motion.div>

              <div className="mt-10 space-y-6">
                {points.map((p, i) => (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                    className="group relative flex gap-4 pl-4"
                  >
                    {/* Animated left border */}
                    <motion.div
                      className="absolute left-0 top-0 w-0.5 rounded-full bg-blue-600"
                      initial={{ height: 0 }}
                      animate={inView ? { height: "100%" } : {}}
                      transition={{ duration: 0.4, delay: 0.35 + i * 0.1 }}
                    />
                    <div className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-blue-50 transition-colors duration-200 group-hover:bg-blue-100">
                      <p.icon className="h-5 w-5 text-blue-700" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-sans font-semibold text-blue-900">{p.title}</h3>
                      <p className="text-sm leading-relaxed text-slate-500">{p.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: real photo with stats overlaid */}
            <motion.div
              ref={cardRef}
              initial={{ opacity: 0, y: 32 }}
              animate={cardInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative overflow-hidden rounded-3xl shadow-xl"
            >
              {/* Photo — completed modern bathroom showing quality of work */}
              <div className="relative h-[420px] w-full lg:h-full lg:min-h-[480px]">
                <Image
                  src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=900&q=85&fit=crop"
                  alt="Modern bathroom renovation completed by Westmeath Plumbing"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                {/* Gradient overlay — dark at bottom for legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-900/30 to-transparent" />
              </div>

              {/* Stats overlaid at the bottom of the photo */}
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-2xl bg-white/10 px-3 py-4 backdrop-blur-sm border border-white/15">
                    <div className="font-heading text-3xl font-bold text-white">
                      <CountUp to={10} suffix="+" />
                    </div>
                    <div className="mt-1 text-xs text-blue-200">Years</div>
                  </div>
                  <div className="rounded-2xl bg-white/10 px-3 py-4 backdrop-blur-sm border border-white/15">
                    <div className="font-heading text-3xl font-bold text-white">
                      <CountUp to={500} suffix="+" />
                    </div>
                    <div className="mt-1 text-xs text-blue-200">Customers</div>
                  </div>
                  <div className="rounded-2xl bg-white/10 px-3 py-4 backdrop-blur-sm border border-white/15">
                    <div className="font-heading text-3xl font-bold text-white">5★</div>
                    <div className="mt-1 text-xs text-blue-200">Rating</div>
                  </div>
                </div>

                {/* RGI badge row */}
                <div className="mt-3 flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm border border-white/15">
                  <ShieldCheck className="h-5 w-5 flex-shrink-0 text-green-400" aria-hidden="true" />
                  <div>
                    <span className="text-sm font-semibold text-white">RGI Registered & Fully Insured</span>
                    <span className="ml-2 text-xs text-blue-200">— Register of Gas Installers of Ireland</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}
