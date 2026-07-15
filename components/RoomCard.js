 "use client";

import { motion } from "framer-motion";
import AvailabilityBadge from "./AvailabilityBadge";

export default function RoomCard({ item, onOpen }) {
  const photo = item.photos?.[0];
  const video = item.video;
  const guestText = item.guests.children
    ? `${item.guests.adults} adults · ${item.guests.children} children`
    : `${item.guests.adults} guests`;

  return (
    <motion.button
      onClick={() => onOpen(item)}
      data-cursor="hover"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group text-left w-full bg-white border border-charcoal/10 overflow-hidden hover:shadow-[0_24px_48px_-24px_rgba(17,17,17,0.35)] transition-shadow"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-forest-dark">
        {photo ? (
          <img
            src={photo}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : video ? (
          <video
            src={video}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/40 font-body text-[10px]">
            Photo pending
          </div>
        )}
        <div className="absolute left-3 top-3">
          <AvailabilityBadge availability={item.availability} />
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display text-2xl text-forest">{item.name}</h3>
        <p className="font-body text-[11px] tracking-widest2 uppercase text-charcoal/50 mt-1.5">
          {guestText} · PKR {item.price.toLocaleString()} / night
        </p>
        <p className="font-body text-sm text-charcoal/65 mt-3 line-clamp-2">
          {item.description}
        </p>
      </div>
    </motion.button>
  );
}