"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./motion/Reveal";
import { faqs } from "@/data/rooms";

function FaqItem({ item, isOpen, onClick }) {
  return (
    <div className="border-b border-charcoal/10">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between text-left py-5 gap-4"
      >
        <span className="font-display text-lg sm:text-xl text-forest">{item.q}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-2xl text-gold-dark shrink-0"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="font-body text-sm text-charcoal/65 leading-relaxed pb-5 max-w-2xl">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-warmwhite-dim py-24 sm:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <Reveal className="mb-12">
          <p className="font-body text-[11px] tracking-widest2 uppercase text-gold-dark mb-4">
            Questions
          </p>
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-forest">FAQ</h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            {faqs.map((item, i) => (
              <FaqItem
                key={item.q}
                item={item}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
