"use client";
import * as React from "react";
import { motion, useInView, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "Do you charge a call-out fee?",
    a: "No — we do not charge a call-out fee for standard jobs. For emergency call-outs outside normal hours, any additional charge will be clearly communicated before we attend.",
  },
  {
    q: "How quickly can you respond to an emergency?",
    a: "We aim to reach you within 60 minutes anywhere in County Westmeath for emergencies. Call us directly for the fastest response — don't wait for an email reply.",
  },
  {
    q: "Are you RGI registered for boiler work?",
    a: "Yes — we are fully registered with the Register of Gas Installers of Ireland (RGI). This is a legal requirement for all gas boiler work in Ireland and protects you as a homeowner.",
  },
  {
    q: "What areas do you cover?",
    a: "We cover all of County Westmeath including Mullingar, Athlone, Moate, Kilbeggan, Castlepollard, Kinnegad and surrounding areas. Not sure if we cover you? Just give us a ring.",
  },
  {
    q: "Do you provide a written quote before starting?",
    a: "Yes — for all non-emergency work you will receive a clear written quote before we begin. No surprise charges, ever.",
  },
];

function FaqItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className="overflow-hidden rounded-2xl border border-blue-100 bg-white/70 backdrop-blur-sm"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between px-5 py-4 text-left transition-colors duration-200 hover:bg-blue-50/80"
      >
        <span className="font-sans font-semibold text-blue-900 text-sm sm:text-base">{faq.q}</span>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="ml-4 flex-shrink-0"
        >
          <Plus className="h-5 w-5 text-blue-700" aria-hidden="true" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="px-5 pb-4 text-sm leading-relaxed text-slate-600">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/**
 * Soft blue spotlight + custom cursor dot.
 * Rendered only after mount (useEffect) so server and initial client
 * output identical HTML — no hydration mismatch.
 */
function CursorEffects({ sectionId }: { sectionId: string }) {
  // All motion values must be declared before any conditional returns
  const rawX = useMotionValue(-300);
  const rawY = useMotionValue(-300);
  const dotX = useMotionValue(-40);
  const dotY = useMotionValue(-40);

  const spotX = useSpring(rawX, { stiffness: 100, damping: 20 });
  const spotY = useSpring(rawY, { stiffness: 100, damping: 20 });
  const cursorX = useSpring(dotX, { stiffness: 200, damping: 28 });
  const cursorY = useSpring(dotY, { stiffness: 200, damping: 28 });

  const [mounted, setMounted] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [hovering, setHovering] = React.useState(false);

  // Step 1: mark as mounted only on non-touch devices — keeps server/client render identical
  React.useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (!isTouch) setMounted(true);
  }, []);

  // Step 2: attach events only after mounted
  React.useEffect(() => {
    if (!mounted) return;
    const section = document.getElementById(sectionId);
    if (!section) return;

    const onMove = (e: MouseEvent) => {
      // Spotlight coords relative to section
      const rect = section.getBoundingClientRect();
      rawX.set(e.clientX - rect.left);
      rawY.set(e.clientY - rect.top);
      // Cursor dot uses viewport coords
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      setHovering(!!(e.target as HTMLElement).closest("button"));
    };
    const onEnter = () => setVisible(true);
    const onLeave = () => setVisible(false);

    section.addEventListener("mousemove", onMove);
    section.addEventListener("mouseenter", onEnter);
    section.addEventListener("mouseleave", onLeave);
    return () => {
      section.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseenter", onEnter);
      section.removeEventListener("mouseleave", onLeave);
    };
  }, [mounted, sectionId, rawX, rawY, dotX, dotY]);

  // Return null on server AND first client render → no hydration mismatch
  if (!mounted) return null;

  return (
    <>
      {/* Spotlight — absolutely positioned inside the section */}
      <motion.div
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          x: spotX,
          y: spotY,
          width: 400,
          height: 400,
          background:
            "radial-gradient(circle, rgba(59,130,246,0.13) 0%, rgba(30,64,175,0.06) 45%, transparent 70%)",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.35s ease",
        }}
      />

      {/* Custom cursor dot — fixed to viewport */}
      <motion.div
        className="pointer-events-none fixed z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ x: cursorX, y: cursorY, top: 0, left: 0 }}
        animate={{
          width: hovering ? 40 : 12,
          height: hovering ? 40 : 12,
          backgroundColor: hovering ? "rgba(59,130,246,0.12)" : "rgba(30,64,175,0.5)",
          border: hovering ? "1.5px solid rgba(59,130,246,0.55)" : "none",
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      />
    </>
  );
}

export function Faq() {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <>
      <hr className="section-rule mx-8" />
      <section
        id="faq"
        className="relative overflow-hidden py-24 [&:hover]:cursor-none"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, #eff6ff 0%, #ffffff 60%)" }}
        aria-labelledby="faq-heading"
      >
        {/* Cursor effects — renders after mount only, no SSR mismatch */}
        <CursorEffects sectionId="faq" />

        <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-14 text-center"
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-orange-500">Common Questions</span>
            <h2 id="faq-heading" className="mt-2 font-heading text-3xl font-bold text-blue-900 sm:text-4xl">
              Frequently Asked
            </h2>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((f, i) => (
              <FaqItem key={f.q} faq={f} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
