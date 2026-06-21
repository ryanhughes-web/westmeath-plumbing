"use client";
import * as React from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";

export function Contact() {
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [status, setStatus] = React.useState<"idle" | "loading" | "sent">("idle");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => setStatus("sent"), 1200);
  }

  return (
    <section
      id="contact"
      className="bg-grain py-24 pb-36 md:pb-24"
      style={{ background: "radial-gradient(ellipse 80% 60% at 50% 100%, #dbeafe 0%, #f0f7ff 40%, #ffffff 100%)" }}
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-orange-500">Get In Touch</span>
          <h2 id="contact-heading" className="mt-2 font-heading text-3xl font-bold text-blue-900 sm:text-4xl">
            Request a Free Quote
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
            Fill in the form and we&apos;ll get back to you within a few hours. For emergencies, call us directly.
          </p>
        </motion.div>

        <div className="grid items-start gap-10 lg:grid-cols-2">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            <a
              href="tel:+353857654321"
              className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-blue-100 bg-white p-5 transition-all duration-200 hover:border-blue-700 hover:shadow-md"
              aria-label="Call 085 765 4321"
            >
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-700">
                <Phone className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs font-medium uppercase tracking-wider text-slate-400">Call or WhatsApp</div>
                <div className="font-sans text-lg font-bold text-blue-900 transition-colors duration-200 group-hover:text-blue-700">
                  085 765 4321
                </div>
                <div className="text-xs text-slate-400">Available 24/7 for emergencies</div>
              </div>
            </a>

            <a
              href="mailto:info@westmeathplumbing.ie"
              className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-blue-100 bg-white p-5 transition-all duration-200 hover:border-blue-700 hover:shadow-md"
              aria-label="Email info@westmeathplumbing.ie"
            >
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-500">
                <Mail className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs font-medium uppercase tracking-wider text-slate-400">Email</div>
                <div className="font-sans text-base font-bold text-blue-900 transition-colors duration-200 group-hover:text-blue-700">
                  info@westmeathplumbing.ie
                </div>
                <div className="text-xs text-slate-400">We reply within a few hours</div>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-white p-5">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF]">
                <MapPin className="h-6 w-6 text-blue-700" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs font-medium uppercase tracking-wider text-slate-400">Service Area</div>
                <div className="font-sans text-base font-bold text-blue-900">All of County Westmeath</div>
                <div className="text-xs text-slate-400">Mullingar · Athlone · Moate & surrounds</div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8"
            aria-label="Contact form"
            noValidate
          >
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-blue-900">
                  Full Name <span aria-hidden="true">*</span>
                </label>
                <input
                  type="text" id="name" name="name" required autoComplete="name"
                  placeholder="Your name"
                  className="w-full rounded-xl border border-blue-100 px-4 py-3 text-base text-slate-700 placeholder-slate-300 transition-shadow duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-blue-900">
                  Phone Number <span aria-hidden="true">*</span>
                </label>
                <input
                  type="tel" id="phone" name="phone" required autoComplete="tel"
                  placeholder="085 000 0000"
                  className="w-full rounded-xl border border-blue-100 px-4 py-3 text-base text-slate-700 placeholder-slate-300 transition-shadow duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>
              <div>
                <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-blue-900">Service Required</label>
                <select
                  id="service" name="service"
                  className="w-full cursor-pointer rounded-xl border border-blue-100 bg-white px-4 py-3 text-base text-slate-700 transition-shadow duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-700"
                >
                  <option value="">Select a service…</option>
                  <option>Emergency Callout</option>
                  <option>Boiler Servicing / Repair</option>
                  <option>Central Heating</option>
                  <option>Bathroom Fitting</option>
                  <option>General Plumbing</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-blue-900">Describe the Problem</label>
                <textarea
                  id="message" name="message" rows={3}
                  placeholder="Brief description of the issue…"
                  className="w-full resize-none rounded-xl border border-blue-100 px-4 py-3 text-base text-slate-700 placeholder-slate-300 transition-shadow duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>

              <button
                type="submit"
                disabled={status !== "idle"}
                className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl py-3.5 font-sans text-base font-semibold text-white transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 ${
                  status === "sent"
                    ? "bg-green-500"
                    : "bg-orange-500 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/30"
                }`}
                aria-label="Send quote request"
              >
                {status === "idle" && <><Send className="h-5 w-5" aria-hidden="true" /> Send Request</>}
                {status === "loading" && (
                  <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                    <path d="M12 2a10 10 0 0 1 10 10" strokeOpacity="1" />
                  </svg>
                )}
                {status === "sent" && <><CheckCircle className="h-5 w-5" aria-hidden="true" /> Request Sent!</>}
              </button>

              <p className="text-center text-xs text-slate-400">
                We&apos;ll get back to you within a few hours. For emergencies, call directly.
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
