"use client";

import { motion } from "framer-motion";
import AmenityIcon from "./AmenityIcon";
import { quickHighlights } from "@/data/rooms";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function QuickHighlights() {
  return (
    <section id="highlights" className="bg-warmwhite py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {quickHighlights.map((h) => (
            <motion.div
              key={h.label}
              variants={item}
              whileHover={{ y: -6 }}
              className="group border border-forest/12 bg-white px-5 py-7 flex flex-col items-center text-center gap-3 transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(31,58,46,0.35)]"
            >
              <span className="text-forest transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                <AmenityIcon name={h.icon} className="w-7 h-7" />
              </span>
              <span className="font-body text-[11px] tracking-widest2 uppercase text-charcoal/70">
                {h.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
