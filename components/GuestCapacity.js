"use client";

import Reveal from "./motion/Reveal";
import Counter from "./motion/Counter";
import { rooms, wholeVilla } from "@/data/rooms";

export default function GuestCapacity() {
  const roomItems = rooms.filter((r) => r.type === "room");
  const totalAdults = roomItems.reduce((sum, r) => sum + r.guests.adults, 0);
  const totalChildren = roomItems.reduce((sum, r) => sum + r.guests.children, 0);

  const stats = [
    { to: totalAdults, label: "Adults across all rooms" },
    { to: totalChildren, label: "Children across all rooms" },
    { to: wholeVilla.guests.adults, label: "Guests, whole villa" },
  ];

  return (
    <section className="bg-forest text-onDark-heading py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <Counter to={s.to} className="font-display font-semibold text-5xl text-gold-light" />
              <p className="font-body text-[11px] tracking-widest2 uppercase text-onDark-body/60 mt-2">
                {s.label}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
