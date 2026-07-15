"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { villa, realMedia, contact } from "@/data/rooms";

export default function Hero() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  const waDigits = contact.whatsapp.replace(/[^\d]/g, "");
  const waHref = () => {
    let text = "Hi! I'd like to check availability at PlayArena Villa.";
    if (checkIn) text += ` Check-in: ${checkIn}.`;
    if (checkOut) text += ` Check-out: ${checkOut}.`;
    text += ` Guests: ${guests}.`;
    return `https://wa.me/${waDigits}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="top" className="relative min-h-[100svh] flex flex-col overflow-hidden bg-charcoal">
      {/* Background video, Ken Burns zoom */}
      <div className="absolute inset-0 animate-kenburns">
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={realMedia.hero.poster}
        >
          <source src={realMedia.hero.video} type="video/mp4" />
        </video>
      </div>

      {/* Legibility scrim */}
      <div className="absolute inset-0 bg-charcoal/55" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-charcoal/80 to-transparent" />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center pt-28">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-body text-[11px] tracking-widest2 uppercase text-gold mb-5"
        >
          {villa.location}, Pakistan
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-semibold text-onDark-heading leading-[1.02] text-balance"
          style={{ fontSize: "clamp(2.2rem, 6vw, 5.2rem)" }}
        >
          {villa.tagline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="font-body text-base md:text-lg text-onDark-body/90 mt-5 max-w-xl text-balance"
        >
          {villa.subline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="font-body text-xs md:text-sm tracking-widest2 uppercase text-gold-light mt-4"
        >
          {villa.specLine}
        </motion.p>

        {/* Inline booking bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05 }}
          className="mt-10 w-full max-w-3xl bg-charcoal/60 backdrop-blur-md border border-white/15 flex flex-col sm:flex-row items-stretch divide-y sm:divide-y-0 sm:divide-x divide-white/15"
        >
          <label className="flex-1 text-left px-5 py-4">
            <span className="block font-body text-[10px] tracking-widest2 uppercase text-onDark-body/60">
              Check-in
            </span>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="bg-transparent text-onDark-heading font-body text-sm mt-1 w-full outline-none [color-scheme:dark]"
            />
          </label>
          <label className="flex-1 text-left px-5 py-4">
            <span className="block font-body text-[10px] tracking-widest2 uppercase text-onDark-body/60">
              Check-out
            </span>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="bg-transparent text-onDark-heading font-body text-sm mt-1 w-full outline-none [color-scheme:dark]"
            />
          </label>
          <label className="flex-1 text-left px-5 py-4">
            <span className="block font-body text-[10px] tracking-widest2 uppercase text-onDark-body/60">
              Guests
            </span>
            <input
              type="number"
              min={1}
              max={80}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="bg-transparent text-onDark-heading font-body text-sm mt-1 w-full outline-none [color-scheme:dark]"
            />
          </label>
          <a
            href={waHref()}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="flex items-center justify-center px-8 py-4 bg-gold text-charcoal font-body font-semibold text-xs tracking-widest2 uppercase hover:bg-gold-light transition-colors"
          >
            Book Now
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#highlights"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 1.5 }}
        className="relative z-10 mx-auto mb-8 mt-10 w-8 h-8 flex items-center justify-center animate-bounce2"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#C8A96A" strokeWidth="1.5">
          <path d="M2 5 8 11 14 5" />
        </svg>
      </motion.a>
    </section>
  );
}
