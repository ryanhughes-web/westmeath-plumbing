"use client";
import * as React from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, Flame, Thermometer, Bath, Wrench, Phone, ArrowRight } from "lucide-react";

const services = [
  {
    icon: ShieldCheck,
    title: "Emergency Callouts",
    desc: "Burst pipes, major leaks, or flooding — we respond fast, day or night, 365 days a year across Westmeath.",
    tag: "Available 24/7",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-700",
  },
  {
    icon: Flame,
    title: "Boiler Servicing & Repair",
    desc: "Annual boiler service, fault diagnosis, part replacements on all major brands including Worcester Bosch, Vaillant & Viessmann.",
    tag: "All brands",
    iconBg: "bg-orange-50",
    iconColor: "text-orange-500",
  },
  {
    icon: Thermometer,
    title: "Central Heating",
    desc: "Full system design, supply and installation. Radiator upgrades, power flushing and system upgrades.",
    tag: "Free survey",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-700",
  },
  {
    icon: Bath,
    title: "Bathroom Fitting",
    desc: "Full bathroom renovations, en-suite installations, shower fitting, bath replacements and all associated plumbing.",
    tag: "Full fitting",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-700",
  },
  {
    icon: Wrench,
    title: "General Plumbing",
    desc: "Tap repairs, toilet fixes, pipe lagging, pressure issues, water cylinder replacements and all general household plumbing.",
    tag: "No job too small",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-700",
  },
];

// Cards slide in from alternating sides — left for even, right for odd
const getEntryDirection = (i: number) => (i % 2 === 0 ? -40 : 40);

interface ServiceCardProps {
  service: typeof services[0];
  index: number;
  groupHovered: boolean;
  isHovered: boolean;
  onHover: (i: number | null) => void;
}

function ServiceCard({ service, index, groupHovered, isHovered, onHover }: ServiceCardProps) {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, x: getEntryDirection(index), y: 16 }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.09, ease: [0.25, 0.46, 0.45, 0.94] }}
      // Spotlight: dim non-hovered cards when group is active
      style={{
        opacity: groupHovered && !isHovered ? 0.45 : 1,
        scale: isHovered ? 1.02 : 1,
        transition: "opacity 0.25s ease, scale 0.25s ease",
      }}
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-blue-100/80 bg-white p-6 shadow-sm hover:shadow-xl hover:shadow-blue-100/60"
    >
      {/* Top shimmer line — grows in on hover */}
      <motion.div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, #3B82F6, transparent)",
          scaleX: isHovered ? 1 : 0,
          opacity: isHovered ? 1 : 0,
          transition: "scaleX 0.3s ease, opacity 0.3s ease",
          transformOrigin: "center",
        }}
      />

      {/* Icon with shake + float on hover */}
      <motion.div
        className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${service.iconBg}`}
        animate={isHovered ? {
          rotate: [0, -8, 6, -3, 0],
          y: [0, -3, 0],
        } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <service.icon className={`h-6 w-6 ${service.iconColor}`} aria-hidden="true" />
      </motion.div>

      <h3 className="mb-2 font-sans text-lg font-semibold text-blue-900">{service.title}</h3>
      <p className="text-sm leading-relaxed text-slate-500">{service.desc}</p>

      <div
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-700"
        style={{
          transform: isHovered ? "translateX(4px)" : "translateX(0)",
          transition: "transform 0.2s ease",
        }}
      >
        {service.tag}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </div>
    </motion.article>
  );
}

export function Services() {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  return (
    <>
      <hr className="section-rule mx-8" />
      <section
        id="services"
        className="bg-grain py-24"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 0%, #dbeafe 0%, #f0f7ff 40%, #ffffff 100%)",
        }}
        aria-labelledby="services-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-orange-500">What We Do</span>
            <h2 id="services-heading" className="mt-3 font-heading text-3xl font-bold text-blue-900 sm:text-4xl">
              Our Services
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-slate-500">
              From emergency repairs to full installations — we cover it all across Westmeath.
            </p>
          </motion.div>

          {/* ── Mobile: horizontal snap-scroll (designed for phone, not shrunk desktop) ── */}
          <div className="sm:hidden -mx-4 flex snap-x snap-mandatory overflow-x-auto gap-4 px-4 pb-4 scrollbar-none"
               style={{ scrollbarWidth: "none" }}>
            {[...services, null].map((s, i) =>
              s ? (
                <div key={s.title} className="snap-start flex-shrink-0 w-[82vw]">
                  <ServiceCard
                    service={s}
                    index={i}
                    groupHovered={false}
                    isHovered={false}
                    onHover={() => {}}
                  />
                </div>
              ) : (
                <div key="cta" className="snap-start flex-shrink-0 w-[82vw] rounded-2xl bg-blue-700 p-6 shadow-sm">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                    <Phone className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 font-sans text-lg font-semibold text-white">Not Sure? Just Call</h3>
                  <p className="text-sm leading-relaxed text-blue-100">
                    Describe your problem and we&apos;ll give you honest advice and a free no-obligation quote.
                  </p>
                  <a href="tel:+353857654321" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-white underline underline-offset-2 cursor-pointer">
                    Free consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )
            )}
            {/* Scroll hint fade */}
            <div className="snap-start flex-shrink-0 w-4" aria-hidden="true" />
          </div>

          {/* ── Desktop: animated grid ── */}
          <div className="hidden sm:grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard
                key={s.title}
                service={s}
                index={i}
                groupHovered={hoveredIndex !== null}
                isHovered={hoveredIndex === i}
                onHover={setHoveredIndex}
              />
            ))}
            <motion.div
              initial={{ opacity: 0, x: 40, y: 16 }}
              animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
              transition={{ duration: 0.6, delay: services.length * 0.09, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ opacity: hoveredIndex !== null ? 0.45 : 1, transition: "opacity 0.25s ease" }}
              className="rounded-2xl bg-blue-700 p-6 shadow-sm"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                <Phone className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <h3 className="mb-2 font-sans text-lg font-semibold text-white">Not Sure? Just Call</h3>
              <p className="text-sm leading-relaxed text-blue-100">
                Describe your problem and we&apos;ll give you honest advice and a free no-obligation quote.
              </p>
              <a href="tel:+353857654321" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-white underline underline-offset-2 cursor-pointer">
                Free consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
