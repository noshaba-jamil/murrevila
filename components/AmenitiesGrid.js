"use client";

import { motion } from "framer-motion";
import Reveal from "./motion/Reveal";
import AmenityIcon from "./AmenityIcon";
import { amenitiesIndoor, amenitiesOutdoor } from "@/data/rooms";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function Group({ title, list }) {
  return (
    <div>
      <h3 className="font-display text-2xl text-forest mb-6">{title}</h3>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="grid grid-cols-2 gap-4"
      >
        {list.map((a) => (
          <motion.div
            key={a.label}
            variants={item}
            className="flex items-center gap-3 border border-charcoal/10 bg-white px-4 py-3.5"
          >
            <span className="text-forest shrink-0">
              <AmenityIcon name={a.icon} className="w-5 h-5" />
            </span>
            <span className="font-body text-sm text-charcoal/75">{a.label}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default function AmenitiesGrid() {
  return (
    <section id="amenities" className="bg-warmwhite-dim py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="mb-12 sm:mb-14">
          <p className="font-body text-[11px] tracking-widest2 uppercase text-gold-dark mb-4">
            What's Included
          </p>
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-forest">
            Amenities
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-12">
          <Group title="Indoor" list={amenitiesIndoor} />
          <Group title="Outdoor" list={amenitiesOutdoor} />
        </div>
      </div>
    </section>
  );
}
