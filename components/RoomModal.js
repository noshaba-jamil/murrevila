"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { format } from "date-fns";
import AvailabilityBadge from "./AvailabilityBadge";
import { contact } from "@/data/rooms";

function toDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export default function RoomModal({ item, onClose }) {
  const [range, setRange] = useState();
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const disabledRanges = useMemo(
    () =>
      (item.bookedRanges || []).map((r) => ({
        from: toDate(r.from),
        to: toDate(r.to),
      })),
    [item]
  );

  const photos = item.photos && item.photos.length ? item.photos : null;

  const guestText = item.guests.children
    ? `${item.guests.adults} adults · ${item.guests.children} children`
    : `${item.guests.adults} guests`;

  const whatsappHref = useMemo(() => {
    const digits = contact.whatsapp.replace(/[^\d]/g, "");
    let text = `Hi! I'd like to check availability for the ${item.name} at PlayArena Villa.`;
    if (range?.from) {
      text += ` Dates: ${format(range.from, "d MMM yyyy")}`;
      text += range.to ? ` to ${format(range.to, "d MMM yyyy")}.` : " (check-in only so far).";
    }
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  }, [item, range]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-charcoal/75 p-0 sm:p-6"
        onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto bg-warmwhite"
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 z-10 w-9 h-9 flex items-center justify-center bg-warmwhite border border-charcoal/15 text-charcoal hover:border-gold hover:text-gold-dark transition-colors"
          >
            ✕
          </button>

          <div className="relative bg-forest-dark aspect-[16/9] overflow-hidden">
            {photos ? (
              <img
                src={photos[activePhoto]}
                alt={`${item.name} photo ${activePhoto + 1}`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white/50 font-body text-xs">
                No photo yet
              </div>
            )}
            <div className="absolute left-4 bottom-4">
              <AvailabilityBadge availability={item.availability} size="lg" />
            </div>
            {photos && photos.length > 1 && (
              <div className="absolute right-4 bottom-4 flex gap-2">
                {photos.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActivePhoto(i)}
                    aria-label={`Show photo ${i + 1}`}
                    className={`w-2.5 h-2.5 rounded-full ${
                      i === activePhoto ? "bg-gold" : "bg-white/40"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8">
            <div className="border-b border-charcoal/10 pb-5">
              <h3 className="font-display text-3xl text-forest">{item.name}</h3>
              <p className="font-body text-[11px] tracking-widest2 uppercase text-charcoal/50 mt-1.5">
                {guestText} · PKR {item.price.toLocaleString()} / night
              </p>
            </div>

            <p className="font-body text-[15px] leading-relaxed text-charcoal/75 mt-5 max-w-xl">
              {item.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {item.amenities.map((a) => (
                <span
                  key={a}
                  className="font-body text-[11px] uppercase tracking-wide px-2.5 py-1 border border-forest/25 text-forest"
                >
                  {a}
                </span>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-charcoal/10">
              <h4 className="font-display text-lg text-forest mb-1">Pick your dates</h4>
              <p className="font-body text-xs text-charcoal/55 mb-4">
                Greyed-out dates are already booked. This is a demo calendar —
                real availability will sync once we connect the client's
                booking data.
              </p>

              <div className="border border-charcoal/10 bg-white p-2 inline-block">
                <DayPicker
                  mode="range"
                  selected={range}
                  onSelect={setRange}
                  disabled={[{ before: new Date() }, ...disabledRanges]}
                  numberOfMonths={1}
                  weekStartsOn={1}
                />
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  className="inline-flex items-center justify-center gap-2 bg-forest text-warmwhite font-body font-semibold text-xs tracking-widest2 uppercase px-6 py-3.5 hover:bg-forest-light transition-colors"
                >
                  Send inquiry on WhatsApp
                </a>
                <span className="font-body text-[11px] text-charcoal/55">
                  {range?.from
                    ? `${format(range.from, "d MMM")}${
                        range.to ? ` – ${format(range.to, "d MMM yyyy")}` : ""
                      } selected`
                    : "No dates selected yet — you can also just ask us directly."}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
