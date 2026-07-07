"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStickyHeroAnimation } from "@/hooks/useStickyHeroAnimation";

// ─── Image Data ──────────────────────────────────────────────────────────────
// col 0: LEFT column (slow) — portrait preview images
// col 1: CENTER column (static / content)
// col 2: RIGHT column (fast) — square/landscape tile images

export interface HeroImageItem {
  src: string;
  alt: string;
  aspect: "portrait" | "landscape" | "square";
  href?: string;
}

const LEFT_IMAGES: HeroImageItem[] = [
  {
    src: "/images/previews/high_glossy/CRYSTAL GOLD.jpg",
    alt: "Crystal Gold high gloss porcelain tile in living room",
    aspect: "portrait",
    href: "/collections",
  },
  {
    src: "/images/previews/Glossy/ARCTIC ONYX.jpg.jpg",
    alt: "Arctic Onyx glossy tile preview",
    aspect: "landscape",
    href: "/collections",
  },
  {
    src: "/images/previews/carving/ADLINE STATUARIO_EN-CR.jpg.jpg",
    alt: "Adline Statuario carved tile preview",
    aspect: "portrait",
    href: "/collections",
  },
  {
    src: "/images/previews/high_glossy/RAIN FOREST.jpg",
    alt: "Rain Forest glossy tile in kitchen",
    aspect: "landscape",
    href: "/collections",
  },
  {
    src: "/images/previews/Glossy/TRAVERTINO CLASSICO.jpg.jpg",
    alt: "Travertino Classico glossy tile room preview",
    aspect: "portrait",
    href: "/collections",
  },
];

const RIGHT_IMAGES: HeroImageItem[] = [
  {
    src: "/images/previews/carving/CORTEN BEIGE.jpg.jpg",
    alt: "Corten Beige carved tile in modern interior",
    aspect: "square",
    href: "/collections",
  },
  {
    src: "/images/previews/high_glossy/PERSIAN BLUE.jpg",
    alt: "Persian Blue glossy tile luxury bathroom",
    aspect: "portrait",
    href: "/collections",
  },
  {
    src: "/images/previews/Glossy/BELLAGIO CREMA.jpg.jpg",
    alt: "Bellagio Crema glossy tile floor preview",
    aspect: "landscape",
    href: "/collections",
  },
  {
    src: "/images/previews/carving/MOCA RIVER.png.jpg",
    alt: "Moca River carved tile bedroom preview",
    aspect: "portrait",
    href: "/collections",
  },
  {
    src: "/images/previews/high_glossy/MOUNTAIN BLACK.jpg",
    alt: "Mountain Black glossy tile commercial space",
    aspect: "square",
    href: "/collections",
  },
  {
    src: "/images/previews/Glossy/TRI LITE GREY.jpg.jpg",
    alt: "Tri Lite Grey tile outdoor preview",
    aspect: "landscape",
    href: "/collections",
  },
];

// The ONE featured preview image shown large in the center background
const FEATURED_PREVIEW = {
  src: "/images/previews/high_glossy/ARMANI TAUPE.jpg",
  alt: "Armani Taupe high gloss porcelain tile — premium interior preview",
};

// ─── Aspect ratios ────────────────────────────────────────────────────────────
function aspectClass(aspect: HeroImageItem["aspect"]) {
  switch (aspect) {
    case "portrait":
      return "aspect-[3/4]";
    case "landscape":
      return "aspect-[4/3]";
    case "square":
      return "aspect-square";
  }
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function StickyHero() {
  const outerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);

  useStickyHeroAnimation({
    outerRef,
    stickyRef,
    leftColRef,
    rightColRef,
    headlineRef,
    subtitleRef,
    ctaRef,
    featuredRef,
  });

  return (
    <>
      {/* Outer scroll wrapper — gives scroll distance for the pin */}
      <div ref={outerRef} className="relative" style={{ height: "300vh" }}>
        {/* Sticky viewport */}
        <div
          ref={stickyRef}
          className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-[#f7f5f2]"
        >
          {/* ── Featured centre background image ── */}
          <div
            ref={featuredRef}
            className="absolute inset-0 z-0 opacity-0"
            aria-hidden="true"
          >
            <Image
              src={FEATURED_PREVIEW.src}
              alt={FEATURED_PREVIEW.alt}
              fill
              priority
              quality={90}
              className="object-cover"
              sizes="100vw"
            />
            {/* Vignette so text stays legible */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#f7f5f2]/90 via-[#f7f5f2]/40 to-[#f7f5f2]/90" />
          </div>

          {/* ── Grid Layout ── */}
          <div className="relative z-10 h-full grid grid-cols-[1fr_auto_1fr] md:grid-cols-[280px_1fr_280px] lg:grid-cols-[320px_1fr_320px] gap-0 items-center px-0">

            {/* ── Left column ── */}
            <div
              ref={leftColRef}
              className="hidden md:flex flex-col gap-4 lg:gap-6 px-4 lg:px-8 will-change-transform"
              style={{ transform: "translateY(0px)" }}
              aria-label="Tile preview gallery left"
            >
              {LEFT_IMAGES.map((img, i) => (
                <Link
                  key={i}
                  href={img.href ?? "/collections"}
                  className={`relative block w-full overflow-hidden rounded-sm shadow-lg group ${aspectClass(img.aspect)}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    quality={80}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="320px"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </Link>
              ))}
            </div>

            {/* ── Centre content ── */}
            <div className="flex flex-col items-center justify-center text-center px-6 md:px-10 gap-6 md:gap-8 h-full">
              {/* Eyebrow */}
              <p
                className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-stone-500 font-medium opacity-0"
                ref={undefined}
                id="hero-eyebrow"
              >
                Est. 2012 · India
              </p>

              {/* Headline */}
              <div ref={headlineRef} className="overflow-hidden">
                <h1 className="text-[13vw] sm:text-[10vw] md:text-[7vw] lg:text-[6vw] leading-[0.9] font-serif text-stone-900 tracking-tight will-change-transform">
                  <span className="block">Aevitas</span>
                  <span className="block font-serif italic text-stone-600">Ceramics</span>
                </h1>
              </div>

              {/* Subtitle */}
              <div ref={subtitleRef} className="overflow-hidden">
                <p className="text-xs sm:text-sm md:text-base lg:text-lg text-stone-600 uppercase tracking-[0.2em] font-light max-w-xs md:max-w-sm will-change-transform">
                  Porcelain Tile Manufacturer
                  <br />
                  <span className="text-stone-400">&amp;</span> Exporter
                </p>
              </div>

              {/* CTA */}
              <div
                ref={ctaRef}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center opacity-0 will-change-transform"
              >
                <Link
                  href="/collections"
                  id="hero-cta-primary"
                  className="group relative px-7 py-3 bg-stone-900 text-white text-xs uppercase tracking-[0.25em] font-medium overflow-hidden transition-all duration-300 hover:bg-stone-700 active:scale-95"
                  aria-label="Explore our tile collections"
                >
                  <span className="relative z-10">Explore Collections</span>
                  <span className="absolute inset-0 bg-stone-700 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                </Link>
                <Link
                  href="/contact"
                  id="hero-cta-secondary"
                  className="px-7 py-3 border border-stone-400 text-stone-700 text-xs uppercase tracking-[0.25em] font-medium hover:border-stone-900 hover:text-stone-900 transition-colors duration-300 active:scale-95"
                  aria-label="Request a trade enquiry"
                >
                  Trade Enquiry
                </Link>
              </div>

              {/* Scroll indicator */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
                <span className="text-[9px] uppercase tracking-[0.35em] text-stone-500">Scroll</span>
                <div className="w-px h-10 bg-stone-400 animate-pulse" />
              </div>
            </div>

            {/* ── Right column ── */}
            <div
              ref={rightColRef}
              className="hidden md:flex flex-col gap-4 lg:gap-6 px-4 lg:px-8 will-change-transform"
              style={{ transform: "translateY(0px)" }}
              aria-label="Tile preview gallery right"
            >
              {RIGHT_IMAGES.map((img, i) => (
                <Link
                  key={i}
                  href={img.href ?? "/collections"}
                  className={`relative block w-full overflow-hidden rounded-sm shadow-lg group ${aspectClass(img.aspect)}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    quality={80}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="320px"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </Link>
              ))}
            </div>
          </div>

          {/* ── Mobile: horizontal scroll strip ── */}
          <div className="md:hidden absolute bottom-24 left-0 right-0 overflow-x-auto flex gap-3 px-5 pb-2 scrollbar-hide">
            {[...LEFT_IMAGES.slice(0, 2), ...RIGHT_IMAGES.slice(0, 3)].map((img, i) => (
              <Link
                key={i}
                href={img.href ?? "/collections"}
                className="relative shrink-0 w-28 h-36 rounded-sm overflow-hidden shadow-md"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  quality={70}
                  className="object-cover"
                  sizes="112px"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
