import { COLLECTIONS, getCollectionBySlug } from "@/lib/catalogueData";
import CatalogueListingPage from "@/components/catalogue/CatalogueListingPage";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

// Required for next output: "export" static generation
export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ size: c.slug }));
}

// Dynamic SEO metadata per collection
export async function generateMetadata({
  params,
}: {
  params: Promise<{ size: string }>;
}): Promise<Metadata> {
  const { size } = await params;
  const collection = getCollectionBySlug(size);
  if (!collection) return {};
  return {
    title: `${collection.title} Catalogues | Aevitas Ceramics`,
    description: `Browse and download all ${collection.subtitle} PDF catalogues from Aevitas Ceramics. ${collection.catalogues.length} catalogues available for ${collection.title} porcelain tiles.`,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ size: string }>;
}) {
  const { size } = await params;
  const collection = getCollectionBySlug(size);

  if (!collection) {
    notFound();
  }

  return (
    <main>
      <CatalogueListingPage collection={collection} />
    </main>
  );
}
