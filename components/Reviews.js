"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./motion/Reveal";
import { testimonials } from "@/data/rooms";

function Stars({ n }) {
  return (
    <div className="flex gap-1 justify-center text-gold" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i < n ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.3">
          <polygon points="12 2 15 9 22 9.5 16.5 14.5 18 22 12 18 6 22 7.5 14.5 2 9.5 9 9" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, []);

  const t = testimonials[i];

  return (
    <section id="reviews" className="relative bg-forest-dark text-onDark-heading py-24 sm:py-32 overflow-hidden">
      <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
        <Reveal>
          <p className="font-body text-[11px] tracking-widest2 uppercase text-gold-light mb-4">
            Guest Reviews
          </p>
          <h2 className="font-display font-semibold text-4xl sm:text-5xl mb-10">
            What guests say
          </h2>
        </Reveal>

        <div className="min-h-[220px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Stars n={t.rating} />
              <p className="font-display text-2xl sm:text-3xl leading-snug mt-6 text-balance">
                "{t.quote}"
              </p>
              <p className="font-body text-[11px] tracking-widest2 uppercase text-onDark-body/50 mt-6">
                {t.name} · {t.from}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Show review ${idx + 1}`}
              className={`w-2 h-2 rounded-full transition-colors ${
                idx === i ? "bg-gold" : "bg-white/25"
              }`}
            />
          ))}
        </div>

        <p className="font-body text-[11px] text-onDark-body/35 mt-10">
          Placeholder testimonials for this demo — to be replaced with real guest reviews.
        </p>
      </div>
    </section>
  );
}
