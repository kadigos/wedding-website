import { Countdown } from "@/components/sections/Countdown";
import { EventSchedule } from "@/components/sections/EventSchedule";
import { Hero } from "@/components/sections/Hero";
import { PlacesMap } from "@/components/sections/PlacesMap";
import { SaveTheDate } from "@/components/sections/SaveTheDate";
import { StayOptions } from "@/components/sections/StayOptions";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Countdown />
      <SaveTheDate />
      <EventSchedule />
      <PlacesMap />
      <StayOptions />
      <Footer />
    </main>
  );
}
