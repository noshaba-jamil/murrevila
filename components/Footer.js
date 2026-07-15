import { contact, villa } from "@/data/rooms";

export default function Footer() {
  const waDigits = contact.whatsapp.replace(/[^\d]/g, "");

  return (
    <footer className="bg-charcoal text-onDark-body py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-10 pb-10 border-b border-white/10">
          <div className="max-w-sm">
            <p className="font-display text-xl text-onDark-heading">
              {villa.name}
            </p>
            <p className="font-body text-sm text-onDark-body/60 mt-3 leading-relaxed">
              A private villa in {villa.location} for family getaways, BBQ
              nights, and repeat guests. Demo build — content and pricing shown
              are placeholders pending final client details.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-body text-[11px] tracking-widest2 uppercase text-onDark-body/40 mb-1">
              Contact
            </p>
            <a href={`https://wa.me/${waDigits}`} target="_blank" rel="noopener noreferrer" className="font-body text-sm hover:text-gold transition-colors">
              WhatsApp: {contact.whatsapp}
            </a>
            <a href={`tel:${contact.phone}`} className="font-body text-sm hover:text-gold transition-colors">
              Call: {contact.phone}
            </a>
            <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="font-body text-sm hover:text-gold transition-colors">
              Instagram: {villa.instagramHandle}
            </a>
          </div>

          <div className="flex flex-col gap-2">
            <p className="font-body text-[11px] tracking-widest2 uppercase text-onDark-body/40 mb-1">
              Legal
            </p>
            <span className="font-body text-sm text-onDark-body/50">Terms of Service (placeholder)</span>
            <span className="font-body text-sm text-onDark-body/50">Privacy Policy (placeholder)</span>
          </div>
        </div>

        <p className="font-body text-[11px] text-onDark-body/35 mt-8">
          Demo build for {villa.name} — placeholder rooms, prices, testimonials
          and photos. Real content drops into one data file, not scattered
          through the code.
        </p>
      </div>
    </footer>
  );
}
