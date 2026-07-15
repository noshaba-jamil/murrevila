import Reveal from "./motion/Reveal";
import { nearbyAttractions } from "@/data/rooms";

export default function GettingHere() {
  return (
    <section id="location" className="bg-warmwhite py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="mb-12 sm:mb-14">
          <p className="font-body text-[11px] tracking-widest2 uppercase text-gold-dark mb-4">
            Finding the villa
          </p>
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-forest">
            Getting Here
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-5 gap-10 items-start">
          <Reveal className="sm:col-span-2" delay={0.1}>
            <p className="font-body text-[16px] leading-relaxed text-charcoal/70">
              PlayArena Villa sits a short drive above Murree's main mall road,
              tucked into the pines. Ping us on WhatsApp once you're near the
              Kashmir Point turn and we'll walk you in — the last stretch is
              easier with a call than a map.
            </p>
            <ul className="mt-6 space-y-2 font-body text-sm text-charcoal/60">
              <li>· 1.5 hrs from Islamabad</li>
              <li>· Gated on-site parking</li>
              <li>· Paved road, all-weather access</li>
            </ul>

            <p className="font-body text-[11px] tracking-widest2 uppercase text-charcoal/45 mt-8 mb-3">
              Nearby
            </p>
            <div className="flex flex-wrap gap-2">
              {nearbyAttractions.map((a) => (
                <span
                  key={a}
                  className="font-body text-xs px-3 py-1.5 border border-charcoal/15 text-charcoal/65"
                >
                  {a}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal className="sm:col-span-3" delay={0.2}>
            <div className="border border-charcoal/10 overflow-hidden aspect-[4/3] bg-white">
              <iframe
                title="Map to Murree"
                className="w-full h-full grayscale-[10%]"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.openstreetmap.org/export/embed.html?bbox=73.35%2C33.88%2C73.42%2C33.93&layer=mapnik&marker=33.9070%2C73.3943"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
