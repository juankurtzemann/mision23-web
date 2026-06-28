import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { PresentedBy } from "@/components/PresentedBy";
import { Marquee } from "@/components/Marquee";
import { SponsorsStrip } from "@/components/SponsorsStrip";
import { Victory } from "@/components/Victory";
import { Mission } from "@/components/Mission";
import { HorizontalRules } from "@/components/HorizontalRules";
import { Impact } from "@/components/Impact";
import { ParallaxDivider } from "@/components/ParallaxDivider";
import { RouteMap } from "@/components/RouteMap";
import { AboutJuan } from "@/components/AboutJuan";
import { FoodBanks } from "@/components/FoodBanks";
import { Flag } from "@/components/Flag";
import { Sponsors } from "@/components/Sponsors";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { ProgressBar } from "@/components/ProgressBar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PresentedBy />
        <Marquee />
        <SponsorsStrip />
        <Victory />
        <HorizontalRules />
        <Mission />
        <Impact />
        <RouteMap />
        <AboutJuan />
        <FoodBanks />
        <Flag />
        <Sponsors />
        <FAQ />
      </main>
      <Footer />
      <ProgressBar />
    </>
  );
}
