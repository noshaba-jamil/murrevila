import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import QuickHighlights from "@/components/QuickHighlights";
import VillaOverview from "@/components/VillaOverview";
import Gallery from "@/components/Gallery";
import ListingSection from "@/components/ListingSection";
import SportsRecreation from "@/components/SportsRecreation";
import Dining from "@/components/Dining";
import AmenitiesGrid from "@/components/AmenitiesGrid";
import GuestCapacity from "@/components/GuestCapacity";
import Pricing from "@/components/Pricing";
import WholeVilla from "@/components/WholeVilla";
import Reviews from "@/components/Reviews";
import GettingHere from "@/components/GettingHere";
import FAQ from "@/components/FAQ";
import BookNowCTA from "@/components/BookNowCTA";
import Footer from "@/components/Footer";
import StickyBookNow from "@/components/StickyBookNow";
import { rooms } from "@/data/rooms";

export default function Home() {
  const roomItems = rooms.filter((r) => r.type === "room");
  const lawnItems = rooms.filter((r) => r.type === "lawn");

  return (
    <main>
      <Nav />
      <Hero />
      <QuickHighlights />
      <VillaOverview />
      <Gallery />

      <ListingSection
        id="rooms"
        eyebrow="Four rooms, each different"
        title="The Rooms"
        note="Every room has its own view and its own personality. Tap a room to see photos, what's included, and open dates."
        items={roomItems}
        tone="light"
      />

      <ListingSection
        id="lawns"
        eyebrow="For the BBQ crowd"
        title="The Lawns"
        note="Rent a lawn for the day or the night — BBQ pit, table tennis, foosball, and room to actually run around."
        items={lawnItems}
        tone="dim"
      />

      <SportsRecreation />
      <Dining />
      <AmenitiesGrid />
      <GuestCapacity />
      <Pricing />
      <WholeVilla />
      <Reviews />
      <GettingHere />
      <FAQ />
      <BookNowCTA />
      <Footer />
      <StickyBookNow />
    </main>
  );
}
