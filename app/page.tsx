import DemoCta from "@/components/DemoCta";
import Faq from "@/components/Faq";
import FeatureTicker from "@/components/FeatureTicker";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import HallWebsite from "@/components/HallWebsite";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Nav from "@/components/Nav";
import Payments from "@/components/Payments";
import Pricing from "@/components/Pricing";
import Records from "@/components/Records";
import SiteEffects from "@/components/SiteEffects";
import JsonLd from "@/components/JsonLd";
import Sprite from "@/components/Sprite";
import WhySwitch from "@/components/WhySwitch";

export default function Home() {
  return (
    <>
      <JsonLd />
      <Sprite />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <Nav />

      <main id="main">
        <Hero />
        <FeatureTicker />
        <WhySwitch />
        <Features />
        <Payments />
        <HowItWorks />
        <Records />
        <HallWebsite />
        <Pricing />
        <Faq />
        <DemoCta />
      </main>

      <Footer />
      <SiteEffects />
    </>
  );
}
