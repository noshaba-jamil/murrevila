"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { contact } from "@/data/rooms";

export default function StickyBookNow() {
  const [visible, setVisible] = useState(false);
  const waDigits = contact.whatsapp.replace(/[^\d]/g, "");

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={`https://wa.me/${waDigits}`}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="hover"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className="fixed bottom-5 right-5 z-[65] bg-gold text-charcoal font-body font-semibold text-xs tracking-widest2 uppercase px-6 py-3.5 animate-pulseSoft sm:hidden"
        >
          Book Now
        </motion.a>
      )}
    </AnimatePresence>
  );
}
