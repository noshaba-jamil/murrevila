"use client";

import { useState } from "react";
import Reveal from "./motion/Reveal";
import RoomCard from "./RoomCard";
import RoomModal from "./RoomModal";

export default function ListingSection({ id, eyebrow, title, note, items, tone = "light" }) {
  const [open, setOpen] = useState(null);
  const bg = tone === "dim" ? "bg-warmwhite-dim" : "bg-warmwhite";

  return (
    <section id={id} className={`${bg} py-24 sm:py-32`}>
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="mb-12 sm:mb-14 border-b border-charcoal/10 pb-6">
          {eyebrow && (
            <p className="font-body text-[11px] tracking-widest2 uppercase text-gold-dark mb-4">
              {eyebrow}
            </p>
          )}
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-forest">{title}</h2>
          {note && (
            <p className="font-body text-[15px] text-charcoal/65 mt-4 max-w-xl">{note}</p>
          )}
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.08}>
              <RoomCard item={item} onOpen={setOpen} />
            </Reveal>
          ))}
        </div>
      </div>

      {open && <RoomModal item={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
