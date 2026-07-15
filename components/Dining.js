import Reveal from "./motion/Reveal";
import AmenityIcon from "./AmenityIcon";

export default function Dining() {
  return (
    <section className="bg-forest text-onDark-heading py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <Reveal>
          <p className="font-body text-[11px] tracking-widest2 uppercase text-gold-light mb-4">
            Dining
          </p>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-6">
            Cook your own, or fire up the BBQ
          </h2>
          <p className="font-body text-[16px] leading-relaxed text-onDark-body/75 max-w-xl mx-auto">
            The villa's kitchen is yours to use, and the outdoor BBQ pit is set
            up and ready for evening grilling. There's no in-house chef at the
            moment — bring your own cook, order in, or make a night of it
            yourselves at the pit.
          </p>
          <div className="flex items-center justify-center gap-2 mt-8 text-gold-light">
            <AmenityIcon name="bbq" className="w-6 h-6" />
            <span className="font-body text-[11px] tracking-widest2 uppercase text-onDark-body/60">
              Self-serve BBQ &amp; kitchen
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
