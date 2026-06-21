"use client";
import * as React from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    initials: "SB",
    name: "Seán Brady",
    location: "Mullingar, Co. Westmeath",
    color: "bg-blue-700",
    quote: "Boiler broke on a Friday night. Had someone at the door within the hour. Fixed it that same night — brilliant service, couldn't recommend highly enough.",
  },
  {
    initials: "AK",
    name: "Aoife Kelly",
    location: "Athlone, Co. Westmeath",
    color: "bg-blue-500",
    quote: "Had a complete new central heating system installed. Price was fair, work was tidy and done on time. Very professional from start to finish.",
  },
  {
    initials: "PM",
    name: "Pádraig Murphy",
    location: "Moate, Co. Westmeath",
    color: "bg-orange-500",
    quote: "Called about a dripping tap and they sorted it same day. Honest about the pricing and left the place spotless. Will definitely use again.",
  },
];

function Stars() {
  return (
    <div className="flex gap-1" aria-label="5 star review">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
      ))}
    </div>
  );
}

export function Testimonials() {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [index, setIndex] = React.useState(0);
  const [direction, setDirection] = React.useState(1);

  const go = (next: number) => {
    setDirection(next > index ? 1 : -1);
    setIndex(next);
  };

  // Auto-advance every 6 seconds
  React.useEffect(() => {
    const t = setTimeout(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % reviews.length);
    }, 6000);
    return () => clearTimeout(t);
  }, [index]);

  const r = reviews[index];

  const variants = {
    enter:  (d: number) => ({ opacity: 0, x: d > 0 ? 40 : -40 }),
    center: { opacity: 1, x: 0 },
    exit:   (d: number) => ({ opacity: 0, x: d > 0 ? -40 : 40 }),
  };

  return (
    <>
      <hr className="section-rule mx-8" />
      <section
        id="reviews"
        className="overflow-hidden py-24"
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% 100%, #dbeafe 0%, #f0f7ff 40%, #ffffff 100%)" }}
        aria-labelledby="reviews-heading"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-orange-500">Customer Reviews</span>
            <h2 id="reviews-heading" className="mt-3 font-heading text-3xl font-bold text-blue-900 sm:text-4xl">
              What Our Customers Say
            </h2>
          </motion.div>

          {/* Large-format editorial quote */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative"
          >
            {/* Giant decorative quotation mark */}
            <span
              className="pointer-events-none absolute -top-6 -left-2 select-none font-heading text-[120px] leading-none text-blue-100 sm:-top-8 sm:-left-4 sm:text-[160px]"
              aria-hidden="true"
            >
              &ldquo;
            </span>

            {/* Quote content */}
            <div className="relative min-h-[220px] sm:min-h-[180px]">
              <AnimatePresence custom={direction} mode="wait">
                <motion.div
                  key={index}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="absolute inset-0 flex flex-col justify-between"
                >
                  {/* The quote text — large, italic, DM Serif Display */}
                  <blockquote className="font-heading text-xl font-normal italic leading-relaxed text-blue-900 sm:text-2xl lg:text-3xl">
                    {r.quote}
                  </blockquote>

                  {/* Reviewer */}
                  <div className="mt-8 flex items-center gap-4">
                    <div
                      className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full ${r.color} font-sans text-sm font-semibold text-white`}
                      aria-hidden="true"
                    >
                      {r.initials}
                    </div>
                    <div>
                      <Stars />
                      <div className="mt-1 font-sans text-sm font-semibold text-blue-900">{r.name}</div>
                      <div className="text-xs text-slate-400">{r.location}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="mt-12 flex items-center gap-6">
              {/* Dots */}
              <div className="flex gap-2" role="tablist" aria-label="Testimonial navigation">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Review ${i + 1}`}
                    onClick={() => go(i)}
                    className="cursor-pointer rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700"
                    style={{
                      width: i === index ? 28 : 8,
                      height: 8,
                      backgroundColor: i === index ? "#1E40AF" : "#BFDBFE",
                    }}
                  />
                ))}
              </div>

              {/* Prev / Next */}
              <div className="ml-auto flex gap-2">
                <button
                  onClick={() => go((index - 1 + reviews.length) % reviews.length)}
                  aria-label="Previous review"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-blue-100 bg-white text-blue-700 transition-all duration-200 hover:border-blue-700 hover:bg-blue-700 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  onClick={() => go((index + 1) % reviews.length)}
                  aria-label="Next review"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-blue-100 bg-white text-blue-700 transition-all duration-200 hover:border-blue-700 hover:bg-blue-700 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
