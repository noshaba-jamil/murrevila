import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import LoadingScreen from "@/components/LoadingScreen";

export const metadata = {
  title: "PlayArena Villa — Escape to the Hills | Murree",
  description:
    "A private hill villa in Murree. Rooms, lawns, BBQ, table tennis and foosball — book a room, a lawn, or the whole villa for your next getaway.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-warmwhite text-charcoal font-body antialiased">
        <LoadingScreen />
        <ScrollProgressBar />
        <CustomCursor />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
