import { getAllProducts } from "@/lib/products";
import Hero from "@/components/home/Hero";
import HeroIntro from "@/components/home/HeroIntro";
import About from "@/components/home/About";
import Collections from "@/components/home/CollectionsSection";
import Sizes from "@/components/home/SizesShowcase";
import InteractiveBlocks from "@/components/home/InteractiveBlocks";
import Faq from "@/components/home/Faq";
import ReelsCarousel from "@/components/home/ReelsCarousel";
import SeoBlock from "@/components/home/SeoBlock";
import ContactForm from "@/components/home/ContactForm";
import QuotePopup from "@/components/home/QuotePopup";

function getProductsFromDisk() {
  const rawProducts = getAllProducts();
  const products = rawProducts.map(p => ({
    src: p.image,
    finish: p.category,
    size: p.size
  }));

  if (products.length === 0) {
    return [
      { src: "/images/products/1200x1800/Highglossy/CRYSTAL%20GOLD_F3.jpg.jpg", finish: "Highglossy", size: "1200x1800" },
      { src: "/images/products/1200x1800/Liso/CARRARA%20DELCICATO_F1.jpg.jpg", finish: "Liso", size: "1200x1800" },
      { src: "/images/products/1200x1800/Carving/ADLINE%20STATUARIO.jpg", finish: "Carving", size: "1200x1800" },
      { src: "/images/products/1200x1800/Liso%2BCarving/ASH%20FORD%20TUNISIA_F1.jpg.jpg", finish: "Liso+Carving", size: "1200x1800" },
      { src: "/images/products/1200x1800/Glossy/ARCTIC%20ONYX%20F1.jpg.png", finish: "Glossy", size: "1200x1800" }
    ];
  }

  return products;
}

export default function Home() {
  const products = getProductsFromDisk();

  return (
    <main>
      <QuotePopup />
      <Hero products={products} />
      <HeroIntro />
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