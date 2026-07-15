"use client";

import { motion } from "framer-motion";
import Reveal from "./motion/Reveal";
import { pricing } from "@/data/rooms";

export default function Pricing() {
  return (
    <section id="pricing" className="bg-warmwhite py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="mb-12 sm:mb-14 text-center">
          <p className="font-body text-[11px] tracking-widest2 uppercase text-gold-dark mb-4">
            Rates
          </p>
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-forest">
            Pricing
          </h2>
          <p className="font-body text-sm text-charcoal/55 mt-4">
            Placeholder rates — confirm final pricing with the client before launch.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {pricing.map((p) => (
            <Reveal key={p.label}>
              <motion.div
                whileHover={{ y: -6 }}
                className={`p-8 text-center border h-full flex flex-col justify-center ${
                  p.featured
                    ? "bg-forest text-onDark-heading border-forest"
                    : "bg-white border-charcoal/10"
                }`}
              >
                <p
                  className={`font-body text-[11px] tracking-widest2 uppercase ${
                    p.featured ? "text-gold-light" : "text-gold-dark"
                  }`}
                >
                  {p.label}
                </p>
                <p className="font-display font-semibold text-4xl mt-4">
                  PKR {p.price.toLocaleString()}
                </p>
                <p
                  className={`font-body text-xs mt-2 ${
                    p.featured ? "text-onDark-body/70" : "text-charcoal/55"
                  }`}
                >
                  {p.unit}
                </p>
                <p
                  className={`font-body text-[11px] tracking-widest2 uppercase mt-4 ${
                    p.featured ? "text-onDark-body/50" : "text-charcoal/40"
                  }`}
                >
                  {p.note}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
