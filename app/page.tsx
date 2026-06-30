import { CTASection } from "@/components/CTASection";
import { CursorGlow } from "@/components/CursorGlow";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { ScrollIndicator } from "@/components/ScrollIndicator";
import { SmoothScroll } from "@/components/SmoothScroll";
import { StorySection } from "@/components/StorySection";
import { Timeline } from "@/components/Timeline";
import { WhatIsZivanta } from "@/components/WhatIsZivanta";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Zivanta",
    alternateName: "The Kanji Company",
    url: "https://zivanta.in",
    logo: "https://zivanta.in/icon.svg",
    slogan: "Tradition in Every Sip"
  },
  {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Zivanta Naturally Fermented Beverage",
    brand: {
      "@type": "Brand",
      name: "Zivanta"
    },
    manufacturer: {
      "@type": "Organization",
      name: "The Kanji Company"
    },
    category: "Beverage",
    image: "https://zivanta.in/images/zivanta-bottle-transparent.png",
    description:
      "Experience India's naturally fermented traditional beverage crafted using authentic recipes and timeless preparation methods."
  }
];

export default function Home() {
  return (
    <SmoothScroll>
      <Loader />
      <CursorGlow />
      <ScrollIndicator />
      <Navbar />
      <main>
        <Hero />
        <StorySection />
        <WhatIsZivanta />
        <Features />
        <Timeline />
        <CTASection />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </SmoothScroll>
  );
}
