import fs from "fs";
import path from "path";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Collections from "@/components/home/CollectionsSection";

import Sizes from "@/components/home/SizesShowcase";
import Introduction from "@/components/home/Introduction";
import FeaturedProduct from "@/components/home/FeaturedProduct";
import Faq from "@/components/home/Faq";
import ReelsCarousel from "@/components/home/ReelsCarousel";
import SeoBlock from "@/components/home/SeoBlock";
import ContactForm from "@/components/home/ContactForm";
import QuotePopup from "@/components/home/QuotePopup";

function getProductsFromDisk() {
  const productsDir = path.join(process.cwd(), "public", "images", "products");
  const products: any[] = [];

  if (fs.existsSync(productsDir)) {
    const sizeFolders = fs.readdirSync(productsDir, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);

    for (const size of sizeFolders) {
      const sizeDirPath = path.join(productsDir, size);
      
      const finishFolders = fs.readdirSync(sizeDirPath, { withFileTypes: true })
        .filter(dirent => dirent.isDirectory())
        .map(dirent => dirent.name);

      for (const finish of finishFolders) {
        const finishDirPath = path.join(sizeDirPath, finish);
        
        const files = fs.readdirSync(finishDirPath, { withFileTypes: true })
          .filter(dirent => dirent.isFile() && /\.(jpg|jpeg|png|webp|avif)$/i.test(dirent.name))
          .map(dirent => dirent.name);

        for (const file of files) {
          products.push({
            src: `/images/products/${encodeURIComponent(size)}/${encodeURIComponent(finish)}/${encodeURIComponent(file)}`,
            finish: finish,
            size: size
          });
        }
      }
    }
  }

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
      <About />
      <Collections />
      <Sizes />
      <Introduction />
      <FeaturedProduct />
      <Faq />
      <ReelsCarousel />
      <SeoBlock />
      <ContactForm />
    </main>
  );
}