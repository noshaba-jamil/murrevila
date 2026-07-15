import { format, parseISO } from "date-fns";

export default function AvailabilityBadge({ availability, size = "md" }) {
  const isAvailable = availability.status === "available";
  const text = isAvailable
    ? "Available"
    : availability.unavailableUntil
    ? `Unavailable until ${format(parseISO(availability.unavailableUntil), "d MMM")}`
    : "Unavailable";

  const pad = size === "lg" ? "px-4 py-2 text-xs" : "px-3 py-1.5 text-[11px]";

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-body font-semibold tracking-widest2 uppercase ${pad} ${
        isAvailable
          ? "bg-forest/10 text-forest border border-forest/25"
          : "bg-charcoal/5 text-charcoal/60 border border-charcoal/15"
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${isAvailable ? "bg-forest" : "bg-charcoal/40"}`}
      />
      {text}
    </span>
  );
}
