"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";

// ─── Big hero image shown before the grid takes over ────────────────────────
const HERO_IMAGE = "/images/previews/high_glossy/CRYSTAL GOLD.jpg";

// ─── Image Data (12 images → 3 columns × 4 rows) ─────────────────────────────
const IMAGES = [
  { src: "/images/previews/high_glossy/CRYSTAL GOLD.jpg", alt: "Crystal Gold - Luxury Living Room", aspect: "aspect-[3/4]" },
  { src: "/images/previews/Glossy/TRAVERTINO CLASSICO.jpg.jpg", alt: "Travertino Classico - Modern Interior", aspect: "aspect-square" },
  { src: "/images/previews/carving/ADLINE STATUARIO_EN-CR.jpg.jpg", alt: "Adline Statuario - Premium Bathroom", aspect: "aspect-[4/5]" },
  { src: "/images/previews/high_glossy/RAIN FOREST.jpg", alt: "Rain Forest - Open Kitchen", aspect: "aspect-[3/5]" },
  { src: "/images/previews/carving/CORTEN BEIGE.jpg.jpg", alt: "Corten Beige - Architectural Space", aspect: "aspect-[4/3]" },
  { src: "/images/previews/high_glossy/ARMANI TAUPE.jpg", alt: "Armani Taupe - High Gloss Interior", aspect: "aspect-square" },
  { src: "/images/previews/Glossy/BELLAGIO CREMA.jpg.jpg", alt: "Bellagio Crema - Elegant Floor", aspect: "aspect-[3/4]" },
  { src: "/images/previews/carving/MOCA RIVER.png.jpg", alt: "Moca River - Bedroom Preview", aspect: "aspect-[4/5]" },
  { src: "/images/previews/high_glossy/PERSIAN BLUE.jpg", alt: "Persian Blue - Luxury Bathroom", aspect: "aspect-[4/5]" },
  { src: "/images/previews/Glossy/TRI LITE GREY.jpg.jpg", alt: "Tri Lite Grey - Outdoor Terrace", aspect: "aspect-square" },
  { src: "/images/previews/high_glossy/MOUNTAIN BLACK.jpg", alt: "Mountain Black - Commercial Space", aspect: "aspect-[3/4]" },
  { src: "/images/previews/carving/ALEXA MOON_EN.jpg.jpg", alt: "Alexa Moon - Hotel Lobby", aspect: "aspect-[4/3]" },
];

// Split the 12 images into 3 columns (0,3,6,9 / 1,4,7,10 / 2,5,8,11)
// so every column gets a spread of different finishes.
const COLUMNS = [0, 1, 2].map((col) => ({
  images: IMAGES.filter((_, i) => i % 3 === col),
  // Outer columns lag, center column leads — "symmetrical outer column lag"
  speed: col === 1 ? 1.3 : 0.75,
  // Small vertical stagger so columns don't start perfectly level
  offset: col === 1 ? "mt-0" : col === 0 ? "mt-16 lg:mt-28" : "mt-8 lg:mt-16",
}));

// ─── Magnetic Button Component ───────────────────────────────────────────────
function MagneticButton({
  children,
  className,
  href,
  primary,
}: {
  children: React.ReactNode;
  className?: string;
  href: string;
  primary?: boolean;
}) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!btnRef.current || !textRef.current) return;
    const { width, height, left, top } = btnRef.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * 0.2;
    const y = (e.clientY - (top + height / 2)) * 0.2;

    gsap.to(btnRef.current, { x, y, duration: 0.6, ease: "power3.out" });
    gsap.to(textRef.current, { x: x * 0.5, y: y * 0.5, duration: 0.6, ease: "power3.out" });
  };

  const handleMouseLeave = () => {
    if (!btnRef.current || !textRef.current) return;
    gsap.to(btnRef.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
    gsap.to(textRef.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
  };

  return (
    <Link
      href={href}
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative inline-flex items-center justify-center overflow-hidden transition-all duration-300 rounded-sm hover:scale-105 active:scale-95 will-change-transform ${className} ${
        primary
          ? "bg-stone-900 text-white hover:shadow-[0_0_24px_rgba(0,0,0,0.4)]"
          : "border border-stone-400 text-stone-800 hover:border-stone-900 bg-white/60 backdrop-blur-md hover:shadow-[0_0_20px_rgba(0,0,0,0.15)]"
      }`}
    >
      <span ref={textRef} className="relative z-10 will-change-transform">
        {children}
      </span>
      {primary && (
        <div className="absolute inset-0 z-0 bg-white/20 opacity-0 hover:opacity-100 transition-opacity duration-300 blur-lg rounded-full pointer-events-none" />
      )}
    </Link>
  );
}

// ─── Hero Component ──────────────────────────────────────────────────────────
export default function Hero() {
  const outerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const kickerRef = useRef<HTMLParagraphElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bigImageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const columnRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      if (!outerRef.current || !titleRef.current) return;

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // 1. Initial load animation — big image + kicker + title only.
      const split = new SplitType(titleRef.current, { types: "chars,words" });

      gsap.set(split.chars, { y: 80, opacity: 0, rotateX: -40 });
      gsap.set(kickerRef.current, { y: 20, opacity: 0 });
      gsap.set(subRef.current, { y: 30, opacity: 0 });
      gsap.set(ctaRef.current, { y: 20, opacity: 0 });
      gsap.set(gridRef.current, { opacity: 0 });

      const loadTl = gsap.timeline({ defaults: { ease: "power4.out" } });

      loadTl
        .to(kickerRef.current, { y: 0, opacity: 1, duration: 1 }, 0.1)
        .to(
          split.chars,
          { y: 0, opacity: 1, rotateX: 0, stagger: 0.02, duration: 1.4 },
          0.25
        );

      if (prefersReduced) {
        // No scroll pin — just reveal everything and show a static grid.
        gsap.set(gridRef.current, { opacity: 1 });
        loadTl
          .to(subRef.current, { y: 0, opacity: 1, duration: 1 }, "-=0.6")
          .to(ctaRef.current, { y: 0, opacity: 1, duration: 1 }, "-=0.7");
        return;
      }

      // 2. Scroll-driven sequence, pinned for the height of the outer section.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: outerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      // Big hero image scales up & fades out, grid fades in behind the text.
      tl.to(bigImageRef.current, { opacity: 0, scale: 1.12, ease: "none" }, 0)
        .to(gridRef.current, { opacity: 1, ease: "none" }, 0)
        // Description fades/slides in once the grid has taken over.
        .fromTo(
          subRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, ease: "none" },
          0.3
        )
        // CTAs arrive last.
        .fromTo(
          ctaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, ease: "none" },
          0.5
        );

      // 3. Per-column parallax — outer columns lag, center column leads.
      columnRefs.current.forEach((col) => {
        if (!col) return;
        const speed = parseFloat(col.getAttribute("data-speed") || "1");
        gsap.to(col, {
          y: () => -(window.innerHeight * speed * 0.7),
          ease: "none",
          scrollTrigger: {
            trigger: outerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      });
    },
    { scope: outerRef }
  );

  return (
    <div ref={outerRef} className="relative h-[400vh] w-full bg-[#F3F0EB]">
      {/* ── Pinned fullscreen section ── */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* ── Big hero image (visible first, fades out on scroll) ── */}
        <div ref={bigImageRef} className="absolute inset-0 z-30 will-change-transform">
          <Image
            src={HERO_IMAGE}
            alt="Aevitas Ceramics"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* ── 3-column parallax grid (fades in behind the big image) ── */}
        <div
          ref={gridRef}
          className="absolute inset-0 z-0 flex justify-center gap-4 sm:gap-6 lg:gap-10 px-4 sm:px-10 lg:px-20 pointer-events-none"
        >
          {COLUMNS.map((col, ci) => (
            <div
              key={ci}
              ref={(el) => {
                columnRefs.current[ci] = el;
              }}
              data-speed={col.speed}
              className={`flex-1 flex flex-col gap-6 lg:gap-10 will-change-transform ${col.offset}`}
            >
              {col.images.map((img, i) => (
                <div
                  key={i}
                  className={`relative overflow-hidden rounded-md shadow-2xl ${img.aspect}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-black/5" />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* ── Center text (always pinned dead-center via sticky parent) ── */}
        <div className="absolute inset-0 z-20 bg-[radial-gradient(circle_at_center,rgba(243,240,235,0.92)_0%,rgba(243,240,235,0.55)_35%,rgba(243,240,235,0)_65%)] pointer-events-none" />

        <div className="relative z-40 flex flex-col items-center justify-center text-stone-900 w-full px-4">
          <p
            ref={kickerRef}
            className="text-[10px] sm:text-[11px] lg:text-xs uppercase tracking-[0.4em] text-stone-700 text-center font-medium mb-6"
          >
            Porcelain Tile Manufacturer &amp; Exporter
          </p>

          <h1
            ref={titleRef}
            className="text-[15vw] sm:text-[12vw] lg:text-[9.5vw] leading-[0.85] font-serif text-center tracking-tighter"
            style={{ perspective: "1000px" }}
          >
            <span className="block">
              <span className="block">Aevitas</span>
            </span>
            <span className="block italic font-light">
              <span className="block">Ceramics</span>
            </span>
          </h1>

          <div ref={subRef} className="mt-8 max-w-md text-center">
            <p className="text-sm sm:text-base text-stone-700">
              Crafting premium porcelain tiles — glossy, carved &amp; textured
              finishes, exported worldwide.
            </p>
          </div>

          <div ref={ctaRef} className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-6">
            <MagneticButton
              href="/collections"
              primary
              className="px-8 sm:px-10 py-3.5 sm:py-4 text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-semibold w-full sm:w-auto"
            >
              Explore Collections
            </MagneticButton>
            <MagneticButton
              href="/contact"
              className="px-8 sm:px-10 py-3.5 sm:py-4 text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-semibold w-full sm:w-auto"
            >
              Trade Enquiry
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
}