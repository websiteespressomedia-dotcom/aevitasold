/* eslint-disable */
import { getAllProducts, getBaseName } from "@/lib/products";
import CollectionsClient from "../collections/CollectionsClient";

export default function LargeFormatTilesPage() {
  const products = getAllProducts().filter(p => {
    const lowerSize = p.size.toLowerCase();
    return lowerSize.includes("600x1200") || lowerSize.includes("800x1600") || lowerSize.includes("1200x1800");
  });

  // Group products by base name
  const groupedMap = new Map<string, any>();
  products.forEach(p => {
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
