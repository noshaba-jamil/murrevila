"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./motion/Reveal";
import AvailabilityBadge from "./AvailabilityBadge";
import RoomModal from "./RoomModal";
import { wholeVilla } from "@/data/rooms";

export default function WholeVilla() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative bg-forest-dark text-onDark-heading py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-body text-[11px] tracking-widest2 uppercase text-gold-light mb-4">
            For full buyouts
          </p>
          <h2 className="font-display font-semibold text-4xl sm:text-5xl mb-10">
            The Whole Villa
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <motion.button
            onClick={() => setOpen(true)}
            data-cursor="hover"
            whileHover={{ y: -4 }}
            className="w-full text-left border border-white/15 hover:border-gold/60 transition-colors grid md:grid-cols-2"
          >
            <div className="relative aspect-[16/10] md:aspect-auto overflow-hidden bg-forest">
              <img
                src={wholeVilla.photos[0]}
                alt={wholeVilla.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-10 flex flex-col justify-center">
              <div className="mb-3">
                <AvailabilityBadge availability={wholeVilla.availability} size="lg" />
              </div>
              <h3 className="font-display text-3xl sm:text-4xl">{wholeVilla.name}</h3>
              <p className="font-body text-[11px] tracking-widest2 uppercase text-onDark-body/55 mt-2">
                Up to {wholeVilla.guests.adults} guests · PKR {wholeVilla.price.toLocaleString()} / night
              </p>
              <p className="font-body text-[15px] text-onDark-body/80 mt-4 max-w-lg">
                {wholeVilla.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {wholeVilla.amenities.map((a) => (
                  <span
                    key={a}
                    className="font-body text-[10px] uppercase tracking-wide px-2 py-1 border border-white/20 text-onDark-body/70"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </motion.button>
        </Reveal>
      </div>

      {open && <RoomModal item={wholeVilla} onClose={() => setOpen(false)} />}
    </section>
  );
}
