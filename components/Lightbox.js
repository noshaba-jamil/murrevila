"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Lightbox({ items, index, onClose, onNav }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNav]);

  if (index == null) return null;
  const item = items[index];

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[80] bg-charcoal/95 flex items-center justify-center p-4 sm:p-10"
        onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 text-onDark-heading text-2xl w-10 h-10 flex items-center justify-center border border-white/20 hover:border-gold hover:text-gold transition-colors"
        >
          ✕
        </button>

        {items.length > 1 && (
          <>
            <button
              onClick={() => onNav(-1)}
              aria-label="Previous"
              className="absolute left-3 sm:left-6 text-onDark-heading text-3xl w-11 h-11 flex items-center justify-center hover:text-gold transition-colors"
            >
              ‹
            </button>
            <button
              onClick={() => onNav(1)}
              aria-label="Next"
              className="absolute right-3 sm:right-6 text-onDark-heading text-3xl w-11 h-11 flex items-center justify-center hover:text-gold transition-colors"
            >
              ›
            </button>
          </>
        )}

        <motion.div
          key={item.src}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl w-full max-h-[80vh] flex flex-col items-center"
        >
          {item.type === "video" ? (
            <video
              src={item.src}
              poster={item.poster}
              controls
              autoPlay
              playsInline
              className="max-h-[72vh] w-auto max-w-full bg-black"
            />
          ) : (
            <img
              src={item.src}
              alt={item.caption}
              className="max-h-[72vh] w-auto max-w-full object-contain"
            />
          )}
          {item.caption && (
            <p className="font-body text-sm text-onDark-body/80 mt-4 text-center">
              {item.caption}
            </p>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
