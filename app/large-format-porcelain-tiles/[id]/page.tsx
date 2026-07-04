/* eslint-disable */
import { notFound } from "next/navigation";
import ProductDetailClient from "@/components/collections/ProductDetailClient";
import { getAllProducts, getBaseName } from "@/lib/products";

export function generateStaticParams() {
  const products = getAllProducts().filter(p => {
    const lowerSize = p.size.toLowerCase();
    return lowerSize.includes("600x1200") || lowerSize.includes("800x1600") || lowerSize.includes("1200x1800");
  });
  const ids = new Set<string>();

  products.forEach(p => {
    const baseName = getBaseName(p.name);
    const id = encodeURIComponent(baseName.replace(/\s+/g, '-').toLowerCase());
    ids.add(id);
  });

  return Array.from(ids).map(id => ({ id }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const products = getAllProducts().filter(p => {
    const lowerSize = p.size.toLowerCase();
    return lowerSize.includes("600x1200") || lowerSize.includes("800x1600") || lowerSize.includes("1200x1800");
  });

  // Group products by base name
  const groupedMap = new Map<string, any>();
  products.forEach(p => {
    const baseName = getBaseName(p.name);
    const groupId = encodeURIComponent(baseName.replace(/\s+/g, '-').toLowerCase());
    if (!groupedMap.has(groupId)) {
      groupedMap.set(groupId, {
        id: groupId,
        baseName: baseName,
        name: baseName,
        size: p.size,
        category: p.category,
        variations: []
      });
    }
    groupedMap.get(groupId).variations.push(p);
  });

  const matchedGroup = groupedMap.get(id);

  if (!matchedGroup || matchedGroup.variations.length === 0) {
    notFound();
  }

  return <ProductDetailClient group={matchedGroup} />;
}
