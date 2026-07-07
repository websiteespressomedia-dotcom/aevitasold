import StickyHero from "@/components/home/StickyHero";
import About from "@/components/home/About";
import Collections from "@/components/home/CollectionsSection";
import Sizes from "@/components/home/SizesShowcase";
import InteractiveBlocks from "@/components/home/InteractiveBlocks";
import Faq from "@/components/home/Faq";
import ReelsCarousel from "@/components/home/ReelsCarousel";
import SeoBlock from "@/components/home/SeoBlock";
import ContactForm from "@/components/home/ContactForm";
import QuotePopup from "@/components/home/QuotePopup";

export default function Home() {
  return (
    <main>
      <QuotePopup />
      <StickyHero />
      <About />
      <Collections />
      <Sizes />
      <InteractiveBlocks />
      <Faq />
      <ReelsCarousel />
      <SeoBlock />
      <ContactForm />
    </main>
  );
}