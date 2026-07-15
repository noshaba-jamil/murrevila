"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "./motion/Reveal";
import Counter from "./motion/Counter";
import { realMedia } from "@/data/rooms";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const stats = [
  { to: 4, suffix: "", label: "Rooms" },
  { to: 2, suffix: "", label: "Lawns" },
  { to: 10, suffix: "+", label: "Adults comfortably" },
  { to: 80, suffix: "", label: "Guests, whole villa" },
];

export default function VillaOverview() {
  const imgWrapRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: imgWrapRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="villa" className="bg-warmwhite py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <p className="font-body text-[11px] tracking-widest2 uppercase text-gold-dark mb-4">
            The Villa
          </p>
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-forest leading-tight">
            Room to actually spread out
          </h2>
          <div className="hairline my-6" />
          <p className="font-body text-[17px] leading-relaxed text-charcoal/75 max-w-lg">
            Four rooms, two lounges, and a covered courtyard built for evenings
            that run long. The ground-floor outdoor facilities — lawn, BBQ pit,
            table tennis, and foosball — are shared across every room and lawn
            booking, so however you book, the games area is always open to you.
          </p>
          <p className="font-body text-[17px] leading-relaxed text-charcoal/75 max-w-lg mt-4">
            Dining is self-serve: a working kitchen for whoever's cooking, and
            an outdoor BBQ setup for the rest of the evening.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10">
            {stats.map((s) => (
              <div key={s.label}>
                <Counter
                  to={s.to}
                  suffix={s.suffix}
                  className="font-display font-semibold text-4xl text-forest"
                />
                <p className="font-body text-[11px] tracking-widest2 uppercase text-charcoal/50 mt-1">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div ref={imgWrapRef} className="relative aspect-[4/5] overflow-hidden bg-forest-dark">
            <img
              ref={imgRef}
              src={realMedia.courtyard[1].src}
              alt="PlayArena Villa courtyard"
              className="absolute inset-0 w-full h-[120%] -top-[10%] object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
