 "use client";

import { motion } from "framer-motion";
import Reveal from "./motion/Reveal";
import AmenityIcon from "./AmenityIcon";
import { sportsRecreation } from "@/data/rooms";

export default function SportsRecreation() {
  return (
    <section id="sports" className="bg-warmwhite py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="mb-12 sm:mb-14">
          <p className="font-body text-[11px] tracking-widest2 uppercase text-gold-dark mb-4">
            Games & Recreation
          </p>
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-forest">
            Sports &amp; Recreation
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {sportsRecreation.map((s, i) => {
            const isVideo = s.media?.type === "video";
            const hasPoster = isVideo && s.media.poster;

            return (
              <Reveal key={s.name} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="bg-white border border-charcoal/10 overflow-hidden flex flex-col sm:flex-row hover:shadow-[0_24px_48px_-24px_rgba(17,17,17,0.3)] transition-shadow"
                >
                  <div className="relative sm:w-44 aspect-[4/3] sm:aspect-auto shrink-0 bg-forest-dark overflow-hidden">
                    {s.media ? (
                      isVideo && !hasPoster ? (
                        <video
                          src={s.media.src}
                          muted
                          playsInline
                          preload="metadata"
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={hasPoster ? s.media.poster : s.media.src}
                          alt={s.name}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      )
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-white/50">
                        <AmenityIcon name={s.icon} className="w-9 h-9" />
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-forest mb-1.5">
                      <AmenityIcon name={s.icon} className="w-4 h-4" />
                      <h3 className="font-display text-xl">{s.name}</h3>
                    </div>
                    <p className="font-body text-sm text-charcoal/65">{s.blurb}</p>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}