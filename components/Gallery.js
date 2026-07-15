 "use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./motion/Reveal";
import Lightbox from "./Lightbox";
import { realMedia } from "@/data/rooms";

const sections = [
  { key: "courtyard", title: "Courtyard & Games", items: realMedia.courtyard },
  { key: "lawn", title: "Lawn", items: realMedia.lawn },
  { key: "parking", title: "Parking & Exterior", items: realMedia.parking },
];

function Thumb({ item, onOpen }) {
  const isVideo = item.type === "video";
  const hasPoster = isVideo && item.poster;

  return (
    <motion.button
      onClick={onOpen}
      data-cursor="hover"
      whileHover="hover"
      className="relative aspect-[4/3] overflow-hidden bg-forest-dark block w-full text-left"
    >
      {isVideo && !hasPoster ? (
        <motion.video
          src={item.src}
          muted
          playsInline
          preload="metadata"
          variants={{ hover: { scale: 1.06 } }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <motion.img
          src={hasPoster ? item.poster : item.src}
          alt={item.caption}
          variants={{ hover: { scale: 1.06 } }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      <motion.div
        variants={{ hover: { opacity: 1 } }}
        initial={{ opacity: 0 }}
        className="absolute inset-0 bg-charcoal/45 flex items-end p-4"
      >
        <motion.span
          variants={{ hover: { y: 0, opacity: 1 } }}
          initial={{ y: 10, opacity: 0 }}
          className="font-body text-[11px] tracking-widest2 uppercase text-white"
        >
          {item.type === "video" ? "▶ Play clip" : "View photo"}
        </motion.span>
      </motion.div>
    </motion.button>
  );
}

export default function Gallery() {
  const [active, setActive] = useState(null); // { sectionKey, index }

  const openAt = (sectionKey, index) => setActive({ sectionKey, index });
  const close = () => setActive(null);
  const nav = (dir) => {
    if (!active) return;
    const section = sections.find((s) => s.key === active.sectionKey);
    const len = section.items.length;
    setActive({
      sectionKey: active.sectionKey,
      index: (active.index + dir + len) % len,
    });
  };

  const activeSection = active ? sections.find((s) => s.key === active.sectionKey) : null;

  return (
    <section id="gallery" className="bg-charcoal py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-body text-[11px] tracking-widest2 uppercase text-gold mb-4">
            Photo & Video
          </p>
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-onDark-heading">
            Gallery
          </h2>
          <div className="hairline my-6" />
          <p className="font-body text-[15px] text-onDark-body/70 max-w-xl">
            Real footage from the property — unedited phone clips for now, ahead
            of a proper shoot. Room photography is still pending from the
            client, shown separately in the room cards below.
          </p>
        </Reveal>

        <div className="mt-14 flex flex-col gap-16">
          {sections.map((section) => (
            <div key={section.key}>
              <Reveal>
                <h3 className="font-display text-2xl text-gold-light mb-5">{section.title}</h3>
              </Reveal>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {section.items.map((item, i) => (
                  <Reveal key={item.src} delay={i * 0.05}>
                    <Thumb item={item} onOpen={() => openAt(section.key, i)} />
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {active && (
        <Lightbox
          items={activeSection.items}
          index={active.index}
          onClose={close}
          onNav={nav}
        />
      )}
    </section>
  );
}