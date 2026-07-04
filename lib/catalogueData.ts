// ============================================================
// catalogueData.ts
// Static catalogue data — required because next.config.ts uses
// output: "export" (no runtime server / filesystem reads).
// ============================================================

export interface CatalogueItem {
  /** Exact filename including extension, used to build the PDF href */
  filename: string;
  /** Human-friendly title shown on the card */
  displayName: string;
}

export interface CollectionData {
  /** URL slug used in /tile-catalogue/[slug] */
  slug: string;
  /** Actual folder name inside /public/catalogues/ */
  folder: string;
  /** Display title shown on the landing card */
  title: string;
  /** Display subtitle shown on the landing card */
  subtitle: string;
  /** Hero image path (from /public) for the landing card */
  heroImage: string;
  /** Accent colour used for the book spine on listing cards */
  spineColor: string;
  /** All PDF files in this collection */
  catalogues: CatalogueItem[];
}

// ============================================================
// Cover images recycled from the existing hero gallery
// ============================================================
const COVER_IMAGES = [
  "/images/hero/core1.avif",
  "/images/hero/core2.avif",
  "/images/hero/core3.avif",
  "/images/hero/core4.avif",
  "/images/hero/art1.jpg",
  "/images/hero/art2.jpg",
  "/images/hero/art3.jpg",
  "/images/hero/art4.jpg",
  "/images/hero/art5.jpg",
  "/images/hero/img3.jpeg",
];

export function getCoverImage(index: number): string {
  return COVER_IMAGES[index % COVER_IMAGES.length];
}

// ============================================================
// Collection definitions
// ============================================================
export const COLLECTIONS: CollectionData[] = [
  // ----------------------------------------------------------
  // 800 × 1600
  // ----------------------------------------------------------
  {
    slug: "800x1600",
    folder: "800x1600",
    title: "800 × 1600 mm",
    subtitle: "Large Format Porcelain Collection",
    heroImage: "/images/catalogues/800x1600.jpg",
    spineColor: "#1c1c1c",
    catalogues: [
      { filename: "BEBY SATIN COLLECTION.pdf",         displayName: "Beby Satin Collection" },
      { filename: "CARFT_BROCHURE_80X160CM.pdf",       displayName: "Craft Brochure" },
      { filename: "ELIGHT_BROCHURE_80X160CM.pdf",      displayName: "Elight Brochure" },
      { filename: "ENDLESS_BROCHURE_80X160CM.pdf",     displayName: "Endless Brochure" },
      { filename: "GHR COLLECTION.pdf",                displayName: "GHR Collection" },
      { filename: "GRACE_BROCHURE_80X160CM.pdf",       displayName: "Grace Brochure" },
      { filename: "LUCIA_BROCHURE_80X160CM.pdf",       displayName: "Lucia Brochure" },
      { filename: "POSS COLLECTION.pdf",               displayName: "Poss Collection" },
    ],
  },

  // ----------------------------------------------------------
  // 800 × 2400
  // ----------------------------------------------------------
  {
    slug: "800x2400",
    folder: "800X2400",
    title: "800 × 2400 mm",
    subtitle: "Premium Architectural Slabs",
    heroImage: "/images/catalogues/800x2400.jpg",
    spineColor: "#2d302a",
    catalogues: [
      { filename: "Cosmic by Ballii.pdf",       displayName: "Cosmic by Ballii" },
      { filename: "DarkMarble Collection.pdf",  displayName: "Dark Marble Collection" },
      { filename: "Galaxy Collection.pdf",      displayName: "Galaxy Collection" },
      { filename: "LightMarble Collection.pdf", displayName: "Light Marble Collection" },
      { filename: "PureColors Collection.pdf",  displayName: "Pure Colors Collection" },
      { filename: "SagaStone Collection.pdf",   displayName: "Saga Stone Collection" },
      { filename: "Sparkle Collection.pdf",     displayName: "Sparkle Collection" },
      { filename: "Spectrum Collection.pdf",    displayName: "Spectrum Collection" },
      { filename: "Stonex Collection.pdf",      displayName: "Stonex Collection" },
      { filename: "Terrazzo Collection.pdf",    displayName: "Terrazzo Collection" },
    ],
  },

  // ----------------------------------------------------------
  // 600 × 1200
  // ----------------------------------------------------------
  {
    slug: "600x1200",
    folder: "600X1200",
    title: "600 × 1200 mm",
    subtitle: "Modern Interior Collection",
    heroImage: "/images/catalogues/600x1200.jpg",
    spineColor: "#3b3431",
    catalogues: [
      { filename: "600X1200 MM Granulla Low Resolution.pdf",             displayName: "Granulla Collection" },
      { filename: "60X120 LUX COLLECTION VER 2.40 LOW.pdf",             displayName: "Lux Collection" },
      { filename: "60X120 LUX PLUS COLLECTION VER 2.40 LOW.pdf",        displayName: "Lux Plus Collection" },
      { filename: "60X120 METALLOID COLLECTION VER 2.40 LOW.pdf",       displayName: "Metalloid Collection" },
      { filename: "60X120 NATURAL AND ELEGANT COLLECTION VER 2.40 LOW.pdf", displayName: "Natural & Elegant Collection" },
      { filename: "60X120 SPECTRA COLLECTION VER 2.10 LOW.pdf",         displayName: "Spectra Collection" },
      { filename: "60X120 URBAN COLLECTION VER 2.40 LOW.pdf",           displayName: "Urban Collection" },
      { filename: "60x120cm Luzzo Collection E-Catalogue Dec 24_low.pdf", displayName: "Luzzo Collection" },
      { filename: "60x120cm_elegant_collection_e_cat_july_25 (low).pdf",  displayName: "Elegant Collection" },
      { filename: "V_GLOSSY VOL-2 (1).pdf",   displayName: "V-Glossy Vol. 2 — No. 1" },
      { filename: "V_GLOSSY VOL-2 (2).pdf",   displayName: "V-Glossy Vol. 2 — No. 2" },
      { filename: "V_GLOSSY VOL-2 (3).pdf",   displayName: "V-Glossy Vol. 2 — No. 3" },
      { filename: "V_GLOSSY VOL-2 (4).pdf",   displayName: "V-Glossy Vol. 2 — No. 4" },
      { filename: "V_GLOSSY VOL-2 (5).pdf",   displayName: "V-Glossy Vol. 2 — No. 5" },
      { filename: "V_GLOSSY VOL-2 (6).pdf",   displayName: "V-Glossy Vol. 2 — No. 6" },
      { filename: "V_GLOSSY VOL-2 (7).pdf",   displayName: "V-Glossy Vol. 2 — No. 7" },
      { filename: "V_GLOSSY VOL-2 (8).pdf",   displayName: "V-Glossy Vol. 2 — No. 8" },
      { filename: "V_GLOSSY VOL-2 (9).pdf",   displayName: "V-Glossy Vol. 2 — No. 9" },
      { filename: "V_GLOSSY VOL-2 (10).pdf",  displayName: "V-Glossy Vol. 2 — No. 10" },
      { filename: "V_GLOSSY VOL-2 (11).pdf",  displayName: "V-Glossy Vol. 2 — No. 11" },
      { filename: "V_GLOSSY VOL-2 (12).pdf",  displayName: "V-Glossy Vol. 2 — No. 12" },
      { filename: "V_GLOSSY VOL-2 (13).pdf",  displayName: "V-Glossy Vol. 2 — No. 13" },
      { filename: "V_GLOSSY VOL-2 (15).pdf",  displayName: "V-Glossy Vol. 2 — No. 15" },
      { filename: "V_GLOSSY VOL-2 (16).pdf",  displayName: "V-Glossy Vol. 2 — No. 16" },
      { filename: "V_GLOSSY VOL-2 (17).pdf",  displayName: "V-Glossy Vol. 2 — No. 17" },
      { filename: "V_GLOSSY VOL-2 (18).pdf",  displayName: "V-Glossy Vol. 2 — No. 18" },
      { filename: "V_GLOSSY VOL-2 (19).pdf",  displayName: "V-Glossy Vol. 2 — No. 19" },
    ],
  },

  // ----------------------------------------------------------
  // 1200 × 1800
  // ----------------------------------------------------------
  {
    slug: "1200x1800",
    folder: "1200x1800",
    title: "1200 × 1800 mm",
    subtitle: "Luxury Signature Collection",
    heroImage: "/images/catalogues/1200x1800.jpg",
    spineColor: "#1a2520",
    catalogues: [
      { filename: "Carving  1200X1800mm Catalogue.pdf",           displayName: "Carving Collection" },
      { filename: "F_1200x1800 - Light polished 2024  (1).pdf",   displayName: "Light Polished 2024 — Vol. 1" },
      { filename: "F_1200x1800 - Light polished 2024  (3).pdf",   displayName: "Light Polished 2024 — Vol. 3" },
      { filename: "F_1200x1800 - Light polished 2024  (4).pdf",   displayName: "Light Polished 2024 — Vol. 4" },
      { filename: "F_1200x1800 - Light polished 2024  (5).pdf",   displayName: "Light Polished 2024 — Vol. 5" },
      { filename: "Glossy 1200X1800mm Catalouge.pdf",             displayName: "Glossy Collection" },
      { filename: "HIgh Glossy_1200x1800mm catalogue.pdf",        displayName: "High Glossy Collection" },
      { filename: "MARBLE 120x180 cm catalouge  .pdf",            displayName: "Marble Collection" },
      { filename: "Matt 1800X1200mm Catalouge.pdf",               displayName: "Matt Collection" },
    ],
  },
];

/** Look up a collection by its URL slug */
export function getCollectionBySlug(slug: string): CollectionData | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
