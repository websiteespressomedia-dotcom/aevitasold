"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// ─── Types ──────────────────────────────────────────────────────────────────
interface HeroProduct {
  src: string;
  finish: string;
  size: string;
}

// ─── Static preview images (room photos using tile collections) ───────────────
// Exactly 3 columns — left (slow), centre (medium), right (fast)
const LEFT_IMGS = [
  { src: "/images/previews/high_glossy/CRYSTAL GOLD.jpg",           alt: "Crystal Gold high gloss tile — luxury living room" },
  { src: "/images/previews/Glossy/TRAVERTINO CLASSICO.jpg.jpg",     alt: "Travertino Classico tile — modern interior" },
  { src: "/images/previews/carving/ADLINE STATUARIO_EN-CR.jpg.jpg", alt: "Adline Statuario carved tile — premium bathroom" },
  { src: "/images/previews/high_glossy/RAIN FOREST.jpg",            alt: "Rain Forest glossy tile — open kitchen" },
];

const CENTRE_IMGS = [
  { src: "/images/previews/carving/CORTEN BEIGE.jpg.jpg",           alt: "Corten Beige carved tile — architectural space" },
  { src: "/images/previews/Glossy/BELLAGIO CREMA.jpg.jpg",          alt: "Bellagio Crema tile — elegant floor" },
  { src: "/images/previews/carving/MOCA RIVER.png.jpg",             alt: "Moca River carved tile — bedroom preview" },
];

const RIGHT_IMGS = [
  { src: "/images/previews/high_glossy/PERSIAN BLUE.jpg",           alt: "Persian Blue glossy tile — luxury bathroom" },
  { src: "/images/previews/Glossy/TRI LITE GREY.jpg.jpg",           alt: "Tri Lite Grey tile — outdoor terrace" },
  { src: "/images/previews/high_glossy/MOUNTAIN BLACK.jpg",         alt: "Mountain Black tile — commercial space" },
  { src: "/images/previews/carving/ALEXA MOON_EN.jpg.jpg",          alt: "Alexa Moon carved tile — hotel lobby" },
];

// The single large image shown FIRST (full-screen, before scroll)
const FULL_IMAGE = {
  src: "/images/previews/high_glossy/ARMANI TAUPE.jpg",
  alt: "Armani Taupe high gloss porcelain tile — luxury interior by Aevitas Ceramics",
};

// Aspect ratio helper
const ASPECTS = ["aspect-[3/4]", "aspect-[4/3]", "aspect-[3/4]", "aspect-square"];
const aspect = (i: number) => ASPECTS[i % ASPECTS.length];

// ─── Component ───────────────────────────────────────────────────────────────
export default function Hero({ products = [] }: { products?: HeroProduct[] }) {
  // products prop kept for API compatibility — not used in this design
  void products;

  const outerRef    = useRef<HTMLDivElement>(null);
  const stickyRef   = useRef<HTMLDivElement>(null);
  const fullRef     = useRef<HTMLDivElement>(null);
  const colLRef     = useRef<HTMLDivElement>(null);
  const colCRef     = useRef<HTMLDivElement>(null);
  const colRRef     = useRef<HTMLDivElement>(null);
  const titleRef    = useRef<HTMLDivElement>(null);
  const subRef      = useRef<HTMLDivElement>(null);
  const hintRef     = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!outerRef.current || !stickyRef.current) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vh = window.innerHeight;

    // ── Initial states ────────────────────────────────────────────
    gsap.set(fullRef.current,  { opacity: 0, scale: 1.08 });
    gsap.set(colLRef.current,  { y: vh * 1.05 });
    gsap.set(colCRef.current,  { y: vh * 1.25 });
    gsap.set(colRRef.current,  { y: vh * 0.92 });
    gsap.set(titleRef.current, { opacity: 0 });
    gsap.set(subRef.current,   { opacity: 0, y: 24 });
    if (hintRef.current) gsap.set(hintRef.current, { opacity: 0, y: 8 });

    // ── Load-in: full image fades in ──────────────────────────────
    const loadTl = gsap.timeline({ delay: 0.1 });
    loadTl
      .to(fullRef.current, {
        opacity: 1,
        scale: 1,
        duration: prefersReduced ? 0 : 1.6,
        ease: "power2.out",
      })
      .to(hintRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.out",
      }, 1.0);

    // ── Scroll-driven timeline ────────────────────────────────────
    // outerRef is 300vh; sticky keeps the panel in viewport the whole time
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: outerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: prefersReduced ? 0 : 1.4,
      },
    });

    // Phase 1 (0→35%): full image fades out + columns rise in
    tl.to(fullRef.current, {
      opacity: 0,
      scale: 1.04,
      ease: "power1.inOut",
      duration: 0.32,
    }, 0);

    tl.to(hintRef.current, { opacity: 0, duration: 0.15, ease: "none" }, 0);

    // Columns rise from below — LEFT slowest, RIGHT fastest
    tl.to(colLRef.current,  { y: 0, ease: "none", duration: 0.52 }, 0.05);
    tl.to(colCRef.current,  { y: 0, ease: "none", duration: 0.50 }, 0.03);
    tl.to(colRRef.current,  { y: 0, ease: "none", duration: 0.46 }, 0.03);

    // Title fades in as columns start appearing
    tl.to(titleRef.current, { opacity: 1, ease: "power1.out", duration: 0.22 }, 0.18);

    // Phase 2 (52→100%): columns drift further upward (different speeds)
    tl.to(colLRef.current,  { y: -(vh * 0.22), ease: "none", duration: 0.48 }, 0.52);
    tl.to(colCRef.current,  { y: -(vh * 0.28), ease: "none", duration: 0.48 }, 0.52);
    tl.to(colRRef.current,  { y: -(vh * 0.36), ease: "none", duration: 0.48 }, 0.52);

    // Subtitle + CTA fade in near end
    tl.to(subRef.current, {
      opacity: 1,
      y: 0,
      ease: "power2.out",
      duration: 0.22,
    }, 0.72);

    // ── Subtle mouse parallax on columns ─────────────────────────
    if (!prefersReduced) {
      let mx = 0;
      let raf = 0;
      const onMove = (e: MouseEvent) => {
        mx = (e.clientX / window.innerWidth - 0.5) * 2;
      };
      const tick = () => {
        if (colLRef.current) {
          const curL = parseFloat(gsap.getProperty(colLRef.current, "x") as string) || 0;
          gsap.quickSetter(colLRef.current, "x", "px")(curL + (mx * -10 - curL) * 0.06);
        }
        if (colRRef.current) {
          const curR = parseFloat(gsap.getProperty(colRRef.current, "x") as string) || 0;
          gsap.quickSetter(colRRef.current, "x", "px")(curR + (mx * 10 - curR) * 0.06);
        }
        raf = requestAnimationFrame(tick);
      };
      window.addEventListener("mousemove", onMove, { passive: true });
      raf = requestAnimationFrame(tick);
      return () => {
        window.removeEventListener("mousemove", onMove);
        cancelAnimationFrame(raf);
      };
    }
  }, { scope: outerRef });

  return (
    /* Outer: 300vh gives the scroll distance for the pin effect */
    <div ref={outerRef} style={{ height: "300vh" }} className="relative">

      {/* ── Pinned 100vh viewport ── */}
      <div
        ref={stickyRef}
        className="sticky top-0 left-0 w-full overflow-hidden bg-white"
        style={{ height: "100vh" }}
      >

        {/* ══ STAGE 1: Full-bleed preview image ══ */}
        <div
          ref={fullRef}
          className="absolute inset-0 z-20 will-change-[opacity,transform]"
          aria-hidden="true"
        >
          <Image
            src={FULL_IMAGE.src}
            alt={FULL_IMAGE.alt}
            fill
            priority
            quality={90}
            className="object-cover"
            sizes="100vw"
          />
          {/* Gradient overlay — makes the image feel editorial */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/40" />

          {/* Brand name on initial image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none select-none">
            <p className="text-[9px] md:text-[10px] uppercase tracking-[0.5em] text-white/60 mb-4 font-light">
              Est. 2012 · India
            </p>
            <h2 className="text-[10vw] md:text-[7vw] leading-[0.85] font-serif text-white tracking-tight">
              <span className="block">Aevitas</span>
              <span className="block italic font-light opacity-80">Ceramics</span>
            </h2>
          </div>

          {/* Scroll hint */}
          <div
            ref={hintRef}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 will-change-[opacity,transform]"
          >
            <span className="text-[8px] uppercase tracking-[0.45em] text-white/60 font-medium">Scroll</span>
            <div className="w-px h-10 bg-white/40 animate-pulse" />
          </div>
        </div>

        {/* ══ STAGE 2 + 3: 3-column grid + title overlay ══ */}
        <div className="absolute inset-0 z-10">

          {/* 3-column image grid — full viewport */}
          <div className="relative w-full h-full flex gap-3 md:gap-4 px-3 md:px-5">

            {/* LEFT column — slowest */}
            <div
              ref={colLRef}
              className="flex flex-col gap-3 md:gap-4 w-1/3 will-change-transform flex-shrink-0"
              aria-label="Tile preview gallery — left"
            >
              {LEFT_IMGS.map((img, i) => (
                <Link
                  key={i}
                  href="/collections"
                  className={`relative block w-full overflow-hidden rounded-sm flex-shrink-0 shadow-md group ${aspect(i)}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    quality={80}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width:768px) 33vw, 28vw"
                  />
                </Link>
              ))}
            </div>

            {/* CENTRE column — medium speed, offset start */}
            <div
              ref={colCRef}
              className="flex flex-col gap-3 md:gap-4 w-1/3 will-change-transform flex-shrink-0"
              aria-label="Tile preview gallery — centre"
            >
              {CENTRE_IMGS.map((img, i) => (
                <Link
                  key={i}
                  href="/collections"
                  className={`relative block w-full overflow-hidden rounded-sm flex-shrink-0 shadow-md group ${aspect(i + 1)}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    quality={80}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width:768px) 33vw, 38vw"
                  />
                </Link>
              ))}
            </div>

            {/* RIGHT column — fastest */}
            <div
              ref={colRRef}
              className="flex flex-col gap-3 md:gap-4 w-1/3 will-change-transform flex-shrink-0"
              aria-label="Tile preview gallery — right"
            >
              {RIGHT_IMGS.map((img, i) => (
                <Link
                  key={i}
                  href="/collections"
                  className={`relative block w-full overflow-hidden rounded-sm flex-shrink-0 shadow-md group ${aspect(i)}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    quality={80}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width:768px) 33vw, 28vw"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* ── Title — floats centred above the grid ── */}
          <div
            ref={titleRef}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-none select-none"
          >
            <h1
              className="text-[13vw] sm:text-[11vw] md:text-[9vw] lg:text-[7.5vw] leading-[0.88] font-serif text-stone-900 text-center tracking-tight"
              style={{ mixBlendMode: "multiply" }}
            >
              <span className="block">Aevitas</span>
              <span className="block italic font-light text-stone-600">Ceramics</span>
            </h1>
          </div>

          {/* ── Subtitle + CTAs — fades in at end of scroll ── */}
          <div
            ref={subRef}
            className="absolute bottom-0 left-0 right-0 z-30 flex flex-col items-center pb-10 md:pb-12 gap-5 will-change-[opacity,transform]"
          >
            <p className="text-[9px] md:text-[10px] uppercase tracking-[0.38em] text-stone-600 text-center font-light pointer-events-none select-none">
              Porcelain Tile Manufacturer &amp; Exporter
            </p>
            <div className="flex gap-3 md:gap-4">
              <Link
                href="/collections"
                id="hero-cta-explore"
                className="px-6 md:px-8 py-3 bg-stone-900 text-white text-[9px] md:text-[10px] uppercase tracking-[0.28em] font-medium hover:bg-stone-700 transition-colors duration-300 active:scale-95"
                aria-label="Explore tile collections"
              >
                Explore Collections
              </Link>
              <Link
                href="/contact"
                id="hero-cta-enquiry"
                className="px-6 md:px-8 py-3 border border-stone-400 text-stone-700 text-[9px] md:text-[10px] uppercase tracking-[0.28em] font-medium hover:border-stone-900 hover:text-stone-900 transition-colors duration-300 active:scale-95"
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
