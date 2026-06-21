import * as React from "react";
import { Phone, Mail, MapPin } from "lucide-react";

const services = [
  "Emergency Callouts",
  "Boiler Servicing & Repair",
  "Central Heating",
  "Bathroom Fitting",
  "General Plumbing",
];

export function Footer() {
  return (
    <footer className="bg-blue-900 py-10" role="contentinfo">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-3 mb-8">
          {/* Brand */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
                <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4m0 0h18"/>
                </svg>
              </div>
              <span className="font-sans text-base font-bold text-white">Westmeath Plumbing</span>
            </div>
            <p className="text-sm leading-relaxed text-blue-200">
              Professional plumbing services across County Westmeath. RGI registered, fully insured, available 24/7.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-3 font-sans text-sm font-semibold text-white">Services</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              {services.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-3 font-sans text-sm font-semibold text-white">Contact</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              <li>
                <a href="tel:+353857654321" className="flex items-center gap-1.5 transition-colors duration-200 hover:text-white cursor-pointer">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" /> 085 765 4321
                </a>
              </li>
              <li>
                <a href="mailto:info@westmeathplumbing.ie" className="flex items-center gap-1.5 transition-colors duration-200 hover:text-white cursor-pointer">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" /> info@westmeathplumbing.ie
                </a>
              </li>
              <li className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" /> County Westmeath, Ireland
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-blue-300">&copy; 2024 Westmeath Plumbing. All rights reserved.</p>
          <p className="text-xs text-blue-300">RGI Registered · Fully Insured · County Westmeath</p>
        </div>
      </div>
    </footer>
  );
}
