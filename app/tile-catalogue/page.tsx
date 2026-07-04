import type { Metadata } from "next";
import CatalogueLanding from "@/components/catalogue/CatalogueLanding";

export const metadata: Metadata = {
  title: "Tile Catalogues | Aevitas Ceramics",
  description:
    "Explore Aevitas Ceramics premium porcelain tile catalogues by size — 800×1600, 800×2400, 600×1200, and 1200×1800mm. Download or view PDF collections for each tile format.",
};

export default function CataloguePage() {
  return (
    <main>
      <CatalogueLanding />
    </main>
  );
}
