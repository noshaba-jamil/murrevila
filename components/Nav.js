"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { contact, villa } from "@/data/rooms";

const links = [
  { href: "#villa", label: "Villa" },
  { href: "#gallery", label: "Gallery" },
  { href: "#amenities", label: "Amenities" },
  { href: "#sports", label: "Sports" },
  { href: "#pricing", label: "Pricing" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const waDigits = contact.whatsapp.replace(/[^\d]/g, "");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 1.3 }}
      className={`fixed top-0 inset-x-0 z-[60] transition-all duration-300 ${
        scrolled
          ? "bg-charcoal/70 backdrop-blur-md border-b border-white/10 py-2.5"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#top"
          data-cursor="hover"
          className={`font-display tracking-wide text-onDark-heading transition-all duration-300 ${
            scrolled ? "text-lg" : "text-xl"
          }`}
        >
          PlayArena <span className="text-gold">Villa</span>
        </a>

        <div className="hidden lg:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-cursor="hover"
              className="font-body text-[11px] tracking-widest2 uppercase text-onDark-body/80 hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${waDigits}`}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="hidden sm:inline-flex font-body text-xs font-semibold tracking-widest2 uppercase bg-gold text-charcoal px-5 py-2.5 hover:bg-gold-light transition-colors"
          >
            Book Now
          </a>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden text-onDark-heading text-2xl leading-none"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-charcoal/95 backdrop-blur-md border-t border-white/10 px-6 py-5 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-body text-sm tracking-widest2 uppercase text-onDark-body/90"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </motion.nav>
  );
}
