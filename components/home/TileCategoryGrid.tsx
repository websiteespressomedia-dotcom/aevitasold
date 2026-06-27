/* eslint-disable */
"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const CATEGORIES = [
  {
    label: "Porcelain Floor Tiles",
    sublabel: "Full Collection",
    href: "/porcelain-floor-tiles#product-listing",
    img: "/images/products/1200x1800/Liso/CARRARA%20DELCICATO_F1.jpg.jpg",
    tag: "All Sizes",
  },
  {
    label: "Large Format Tiles",
    sublabel: "800×1600 · 1200×1800",
    href: "/large-format-porcelain-tiles#product-listing",
    img: "/images/products/1200x1800/Highglossy/CRYSTAL%20GOLD_F3.jpg.jpg",
    tag: "Large Format",
  },
  {
    label: "Porcelain Slab Tiles",
    sublabel: "Statement Surfaces",
    href: "/porcelain-slab-tiles#product-listing",
    img: "/images/products/1200x1800/Liso%2BCarving/ASH%20FORD%20TUNISIA_F1.jpg.jpg",
    tag: "Slabs",
  },
  {
    label: "Carving Finish",
    sublabel: "Textured & Tactile",
    href: "/porcelain-floor-tiles?filter=Carving#product-listing",
    img: "/images/products/1200x1800/Carving/ADLINE%20STATUARIO.jpg",
    tag: "Finish",
  },
  {
    label: "High Glossy Finish",
    sublabel: "Reflective Luxury",
    href: "/porcelain-floor-tiles?filter=Highglossy#product-listing",
    img: "/images/products/1200x1800/Highglossy/ADRIANA%20CHOCO%20(1347)%20F1%20copy.jpg.jpg",
    tag: "Finish",
  },
  {
    label: "Liso Finish",
    sublabel: "Clean & Minimal",
    href: "/porcelain-floor-tiles?filter=Liso#product-listing",
    img: "/images/products/1200x1800/Liso/HONEY%20WHITE%20F1%20copy.jpg.jpg",
    tag: "Finish",
  },
];

export default function TileCategoryGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Heading reveal
    gsap.from(headingRef.current, {
      scrollTrigger: {
        trigger: headingRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      y: 60,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
    });

    // Cards stagger
    const cards = gridRef.current?.querySelectorAll(".cat-card");
    if (cards) {
      gsap.from(cards, {
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        y: 80,
        opacity: 0,
        scale: 0.96,
        duration: 1,
        ease: "power3.out",
        stagger: 0.12,
      });
    }
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#F3F0EB] py-20 md:py-32 px-6 md:px-16 overflow-hidden"
    >
      {/* Subtle background grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg,#3D2B1F 0px,#3D2B1F 1px,transparent 1px,transparent 48px),repeating-linear-gradient(90deg,#3D2B1F 0px,#3D2B1F 1px,transparent 1px,transparent 48px)",
        }}
      />

      <div className="relative max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div ref={headingRef} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
          <div>
            <span className="text-[10px] uppercase tracking-[0.28em] font-bold text-[#A87B5D] block mb-4">
              Browse by Category
            </span>
            <h2 className="text-[11vw] sm:text-[7vw] lg:text-[4.5vw] font-serif text-[#3D2B1F] tracking-tight leading-[0.95]">
              Explore Our<br />
              <span className="italic text-[#A87B5D] font-normal">Collections</span>
            </h2>
          </div>

          <Link
            href="/porcelain-floor-tiles"
            className="group inline-flex items-center gap-3 self-start md:self-auto pb-2 border-b border-[#3D2B1F]/30 hover:border-[#3D2B1F] transition-all duration-300"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3D2B1F]">
              View All Products
            </span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-[#3D2B1F] group-hover:translate-x-1.5 transition-transform duration-300">
              <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
            </svg>
          </Link>
        </div>

        {/* Category Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
        >
          {CATEGORIES.map((cat, i) => (
            <Link
              key={i}
              href={cat.href}
              className="cat-card group relative overflow-hidden block"
              style={{ aspectRatio: i < 3 ? "4/3" : "16/9" }}
            >
              {/* Image */}
              <Image
                src={cat.img}
                alt={cat.label}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />

              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

              {/* Top tag */}
              <div className="absolute top-4 left-4">
                <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/70 bg-white/10 backdrop-blur-sm border border-white/15 px-2.5 py-1 rounded-sm">
                  {cat.tag}
                </span>
              </div>

              {/* Arrow top-right */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-400 group-hover:translate-x-0 translate-x-2">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7"/><path d="M7 7h10v10"/>
                </svg>
              </div>

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-[9px] uppercase tracking-[0.22em] text-white/60 font-medium mb-1.5">
                  {cat.sublabel}
                </p>
                <h3 className="text-base md:text-lg font-serif text-white leading-tight tracking-tight">
                  {cat.label}
                </h3>
                {/* Animated underline */}
                <div className="w-0 group-hover:w-8 h-[1px] bg-[#A87B5D] mt-3 transition-all duration-500" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
