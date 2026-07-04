/* eslint-disable */
import { getAllProducts, getBaseName } from "@/lib/products";
import CollectionsClient from "../collections/CollectionsClient";

export default function PorcelainSlabsPage() {
  const products = getAllProducts();

  // Filter for slabs (e.g. 800x2400)
  let slabProducts = products.filter(p => p.size.toLowerCase().includes("800x2400") || p.size.toLowerCase().includes("slab"));
  // Fallback to show all if no slabs are found on disk to prevent blank pages
  if (slabProducts.length === 0) {
    slabProducts = products;
  }

  // Group products by base name
  const groupedMap = new Map<string, any>();
  slabProducts.forEach(p => {
    const baseName = getBaseName(p.name);
    if (!groupedMap.has(baseName)) {
      groupedMap.set(baseName, {
        id: encodeURIComponent(baseName.replace(/\s+/g, '-').toLowerCase()),
        baseName: baseName,
        name: baseName,
        image: p.image,
        previewImage: p.previewImage,
        size: p.size,
        category: p.category,
        variations: []
      });
    }
    groupedMap.get(baseName).variations.push(p);
  });

  const groupedProducts = Array.from(groupedMap.values());

  return <CollectionsClient products={groupedProducts} />;
}
