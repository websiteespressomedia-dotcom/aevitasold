"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStickyGridAnimation } from "@/hooks/useStickyGridAnimation";

// ─── Image Grid Data ──────────────────────────────────────────────────────────
// 3 columns. Each column has images that start below viewport and scroll up.
// Left col: slower. Centre col: medium. Right col: faster.

const COL_LEFT = [
  { src: "/images/previews/high_glossy/CRYSTAL GOLD.jpg",          alt: "Crystal Gold glossy tile in luxury interior" },
  { src: "/images/previews/Glossy/TRAVERTINO CLASSICO.jpg.jpg",    alt: "Travertino Classico tile room preview" },
  { src: "/images/previews/carving/ADLINE STATUARIO_EN-CR.jpg.jpg",alt: "Adline Statuario carved tile preview" },
  { src: "/images/previews/high_glossy/RAIN FOREST.jpg",           alt: "Rain Forest tile in modern space" },
];

const COL_CENTRE = [
  { src: "/images/previews/carving/CORTEN BEIGE.jpg.jpg",          alt: "Corten Beige carved tile editorial" },
  { src: "/images/previews/high_glossy/ARMANI TAUPE.jpg",          alt: "Armani Taupe high gloss tile" },
  { src: "/images/previews/Glossy/BELLAGIO CREMA.jpg.jpg",         alt: "Bellagio Crema tile in living room" },
  { src: "/images/previews/carving/MOCA RIVER.png.jpg",            alt: "Moca River carved tile bedroom" },
];

const COL_RIGHT = [
  { src: "/images/previews/high_glossy/PERSIAN BLUE.jpg",          alt: "Persian Blue glossy tile luxury bathroom" },
  { src: "/images/previews/Glossy/TRI LITE GREY.jpg.jpg",          alt: "Tri Lite Grey tile outdoor space" },
  { src: "/images/previews/high_glossy/MOUNTAIN BLACK.jpg",        alt: "Mountain Black tile commercial interior" },
  { src: "/images/previews/carving/ALEXA MOON_EN.jpg.jpg",         alt: "Alexa Moon carved tile preview" },
];

// The one large full-bleed image shown at the very start (before scrolling)
const HERO_FULL = {
  src: "/images/previews/high_glossy/ARMANI TAUPE.jpg",
  alt: "Armani Taupe — premium high gloss porcelain tile by Aevitas Ceramics",
};

export default function StickyHero() {
  const wrapRef    = useRef<HTMLDivElement>(null); // outer scroll container
  const stickyRef  = useRef<HTMLDivElement>(null); // pinned viewport
  const fullImgRef = useRef<HTMLDivElement>(null); // initial full-screen image
  const gridRef    = useRef<HTMLDivElement>(null); // the 3-column grid
  const colLRef    = useRef<HTMLDivElement>(null); // left column
  const colCRef    = useRef<HTMLDivElement>(null); // centre column
  const colRRef    = useRef<HTMLDivElement>(null); // right column
  const titleRef   = useRef<HTMLDivElement>(null); // headline overlay
  const subtitleRef= useRef<HTMLDivElement>(null); // subtitle + ctas
  const scrollHintRef = useRef<HTMLDivElement>(null);

  useStickyGridAnimation({
    wrapRef, stickyRef, fullImgRef, gridRef,
    colLRef, colCRef, colRRef,
    titleRef, subtitleRef, scrollHintRef,
  });

  return (
    /* Outer — gives the scroll distance for the pin */
    <div ref={wrapRef} className="relative" style={{ height: "350vh" }}>

      {/* ── Pinned viewport ── */}
      <div
        ref={stickyRef}
        className="sticky top-0 left-0 w-full overflow-hidden bg-white"
        style={{ height: "100vh" }}
      >
        {/* ══════════════════════════════════════════
            STAGE 1 — Full-bleed hero image
        ══════════════════════════════════════════ */}
        <div
          ref={fullImgRef}
          className="absolute inset-0 z-20 will-change-[opacity,transform]"
          aria-hidden="true"
        >
          <Image
            src={HERO_FULL.src}
            alt={HERO_FULL.alt}
            fill
            priority
            quality={90}
            className="object-cover"
            sizes="100vw"
          />
          {/* subtle dark vignette at bottom */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/30" />

          {/* Scroll hint on stage 1 */}
          <div
            ref={scrollHintRef}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
          >
            <span className="text-[9px] uppercase tracking-[0.4em] text-white/70 font-medium">Scroll</span>
            <div className="w-px h-12 bg-white/50" />
          </div>
        </div>

        {/* ══════════════════════════════════════════
            STAGE 2 & 3 — Sticky grid + title overlay
        ══════════════════════════════════════════ */}
        <div
          ref={gridRef}
          className="absolute inset-0 z-10 will-change-transform"
        >
          {/* 3-column image grid */}
          <div className="relative w-full h-full grid grid-cols-3 gap-3 md:gap-4 px-3 md:px-6 pt-0">

            {/* LEFT column — slow */}
            <div
              ref={colLRef}
              className="flex flex-col gap-3 md:gap-4 will-change-transform"
              style={{ transform: "translateY(100vh)" }}
            >
              {COL_LEFT.map((img, i) => (
                <Link
                  key={i}
                  href="/collections"
                  className={`relative block w-full overflow-hidden rounded-sm flex-shrink-0 ${
                    i % 2 === 0 ? "aspect-[3/4]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    quality={80}
                    className="object-cover hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 33vw, 28vw"
                  />
                </Link>
              ))}
            </div>

            {/* CENTRE column — medium speed, offset down */}
            <div
              ref={colCRef}
              className="flex flex-col gap-3 md:gap-4 will-change-transform"
              style={{ transform: "translateY(120vh)" }}
            >
              {COL_CENTRE.map((img, i) => (
                <Link
                  key={i}
                  href="/collections"
                  className={`relative block w-full overflow-hidden rounded-sm flex-shrink-0 ${
                    i % 2 === 0 ? "aspect-square" : "aspect-[3/4]"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    quality={80}
                    className="object-cover hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 33vw, 28vw"
                  />
                </Link>
              ))}
            </div>

            {/* RIGHT column — fast */}
            <div
              ref={colRRef}
              className="flex flex-col gap-3 md:gap-4 will-change-transform"
              style={{ transform: "translateY(90vh)" }}
            >
              {COL_RIGHT.map((img, i) => (
                <Link
                  key={i}
                  href="/collections"
                  className={`relative block w-full overflow-hidden rounded-sm flex-shrink-0 ${
                    i % 2 === 0 ? "aspect-[4/3]" : "aspect-[3/4]"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    quality={80}
                    className="object-cover hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 33vw, 28vw"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* ── Title overlay — centred above the grid ── */}
          <div
            ref={titleRef}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-none"
            style={{ opacity: 0 }}
          >
            <h1
              className="text-[11vw] md:text-[9vw] lg:text-[7.5vw] leading-[0.88] font-serif text-stone-900 text-center tracking-tight select-none"
              style={{ mixBlendMode: "multiply" }}
            >
              <span className="block">Aevitas</span>
              <span className="block italic font-light text-stone-700">Ceramics</span>
            </h1>
          </div>

          {/* ── Subtitle + CTA — fades in at end ── */}
          <div
            ref={subtitleRef}
            className="absolute bottom-0 left-0 right-0 z-30 flex flex-col items-center pb-12 gap-6 pointer-events-none"
            style={{ opacity: 0 }}
          >
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-stone-600 text-center font-light">
              Porcelain Tile Manufacturer &amp; Exporter
            </p>
            <div className="flex gap-4 pointer-events-auto">
              <Link
                href="/collections"
                id="hero-cta-primary"
                className="px-7 py-3 bg-stone-900 text-white text-[10px] uppercase tracking-[0.25em] font-medium hover:bg-stone-700 transition-colors duration-300"
                aria-label="Explore tile collections"
              >
                Explore Collections
              </Link>
              <Link
                href="/contact"
                id="hero-cta-secondary"
                className="px-7 py-3 border border-stone-400 text-stone-700 text-[10px] uppercase tracking-[0.25em] font-medium hover:border-stone-900 hover:text-stone-900 transition-colors duration-300"
                aria-label="Trade enquiry"
              >
                Trade Enquiry
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
