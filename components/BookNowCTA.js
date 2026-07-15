import Reveal from "./motion/Reveal";
import { contact, realMedia } from "@/data/rooms";

export default function BookNowCTA() {
  const waDigits = contact.whatsapp.replace(/[^\d]/g, "");

  return (
    <section id="contact" className="relative py-28 sm:py-36 bg-charcoal overflow-hidden">
      <img
        src={realMedia.lawn[0].src}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-charcoal/70" />

      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <Reveal>
          <h2 className="font-display font-semibold text-4xl sm:text-5xl text-onDark-heading text-balance">
            Ready for your getaway in the hills?
          </h2>
          <p className="font-body text-onDark-body/75 mt-4">
            Book your stay now and create unforgettable memories.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-9">
            <a
              href={`https://wa.me/${waDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="w-full sm:w-auto text-center font-body font-semibold text-xs tracking-widest2 uppercase bg-gold text-charcoal px-8 py-4 hover:bg-gold-light transition-colors"
            >
              WhatsApp Us
            </a>
            <a
              href={`tel:${contact.phone}`}
              data-cursor="hover"
              className="w-full sm:w-auto text-center font-body font-semibold text-xs tracking-widest2 uppercase border border-white/25 text-onDark-heading px-8 py-4 hover:border-gold hover:text-gold transition-colors"
            >
              Call Now
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
