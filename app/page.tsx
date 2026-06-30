import { CTASection } from "@/components/CTASection";
import { CursorGlow } from "@/components/CursorGlow";
import { EditorialStory } from "@/components/EditorialStory";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { HeroLight } from "@/components/HeroLight";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { ProductShowcase } from "@/components/ProductShowcase";
import { Rituals } from "@/components/Rituals";
import { ScrollIndicator } from "@/components/ScrollIndicator";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Timeline } from "@/components/Timeline";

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
    image: "https://zivanta.in/images/zivanta-kanji.png",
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
        <HeroLight />
        <Rituals />
        <EditorialStory />
        <Features />
        <Timeline />
        <ProductShowcase />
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
