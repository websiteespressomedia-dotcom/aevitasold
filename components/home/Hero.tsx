"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// ─── Types ───────────────────────────────────────────────────────────────────
interface HeroProduct {
  src: string;
  finish: string;
  size: string;
}

// ─── Image sets ──────────────────────────────────────────────────────────────
// LEFT column — bleeds off left edge, SLOWEST
const LEFT_IMGS = [
  { src: "/images/previews/high_glossy/CRYSTAL GOLD.jpg",            alt: "Crystal Gold high gloss tile — luxury living room" },
  { src: "/images/previews/Glossy/TRAVERTINO CLASSICO.jpg.jpg",      alt: "Travertino Classico tile — modern interior" },
  { src: "/images/previews/carving/ADLINE STATUARIO_EN-CR.jpg.jpg",  alt: "Adline Statuario carved tile — premium bathroom" },
];

// CENTRE column — split above/below the title gap, MEDIUM speed
const CENTRE_TOP_IMGS = [
  { src: "/images/previews/carving/CORTEN BEIGE.jpg.jpg",            alt: "Corten Beige carved tile — architectural space" },
  { src: "/images/previews/high_glossy/ARMANI TAUPE.jpg",            alt: "Armani Taupe high gloss tile — premium interior" },
];
const CENTRE_BOT_IMGS = [
  { src: "/images/previews/Glossy/BELLAGIO CREMA.jpg.jpg",           alt: "Bellagio Crema tile — elegant living room" },
  { src: "/images/previews/carving/MOCA RIVER.png.jpg",              alt: "Moca River carved tile — bedroom preview" },
];

// RIGHT column — bleeds off right edge, FASTEST
const RIGHT_IMGS = [
  { src: "/images/previews/high_glossy/PERSIAN BLUE.jpg",            alt: "Persian Blue glossy tile — luxury bathroom" },
  { src: "/images/previews/Glossy/TRI LITE GREY.jpg.jpg",            alt: "Tri Lite Grey tile — outdoor terrace" },
  { src: "/images/previews/high_glossy/MOUNTAIN BLACK.jpg",          alt: "Mountain Black tile — commercial space" },
];

// Initial full-screen image
const FULL_IMAGE = {
  src: "/images/previews/high_glossy/ARMANI TAUPE.jpg",
  alt: "Armani Taupe high gloss porcelain tile — luxury interior by Aevitas Ceramics",
};

// ─── Component ───────────────────────────────────────────────────────────────
export default function Hero({ products = [] }: { products?: HeroProduct[] }) {
  void products;

  const outerRef   = useRef<HTMLDivElement>(null);
  const stickyRef  = useRef<HTMLDivElement>(null);
  const fullRef    = useRef<HTMLDivElement>(null);
  const colLRef    = useRef<HTMLDivElement>(null);   // left col
  const colCTRef   = useRef<HTMLDivElement>(null);   // centre TOP images
  const colCBRef   = useRef<HTMLDivElement>(null);   // centre BOTTOM images
  const colRRef    = useRef<HTMLDivElement>(null);   // right col
  const titleRef   = useRef<HTMLDivElement>(null);   // title overlay
  const subRef     = useRef<HTMLDivElement>(null);   // subtitle + CTA
  const hintRef    = useRef<HTMLDivElement>(null);   // scroll hint

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!outerRef.current || !stickyRef.current) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vh = window.innerHeight;

    // ── Initial hidden states ─────────────────────────────────────
    gsap.set(fullRef.current,  { opacity: 0, scale: 1.07 });
    // Left col: offset to the left AND below
    gsap.set(colLRef.current,  { y: vh * 1.1,  x: 0 });
    // Centre top: starts from below, slightly slower
    gsap.set(colCTRef.current, { y: vh * 1.3 });
    // Centre bottom: starts from further below
    gsap.set(colCBRef.current, { y: vh * 1.5 });
    // Right col: offset to the right AND below, starts from less far down (fastest)
    gsap.set(colRRef.current,  { y: vh * 0.85, x: 0 });
    gsap.set(titleRef.current, { opacity: 0 });
    gsap.set(subRef.current,   { opacity: 0, y: 20 });
    if (hintRef.current) gsap.set(hintRef.current, { opacity: 0, y: 8 });

    // ── Load-in: full image appears ───────────────────────────────
    const loadTl = gsap.timeline({ delay: 0.1 });
    loadTl
      .to(fullRef.current, {
        opacity: 1, scale: 1,
        duration: prefersReduced ? 0 : 1.6,
        ease: "power2.out",
      })
      .to(hintRef.current, {
        opacity: 1, y: 0,
        duration: 0.7, ease: "power2.out",
      }, 1.0);

    // ── Scroll-driven timeline (300vh outer → scrubbed) ───────────
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: outerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: prefersReduced ? 0 : 1.5,
      },
    });

    // ─ Phase 1 (0 → 35%): full image fades, columns rise in ──────
    tl.to(fullRef.current, {
      opacity: 0, scale: 1.03,
      ease: "power1.inOut", duration: 0.32,
    }, 0);
    tl.to(hintRef.current, { opacity: 0, duration: 0.12, ease: "none" }, 0);

    // LEFT col rises SLOWEST — it will end up partially off-screen left
    tl.to(colLRef.current, {
      y: -(vh * 0.18),   // final position: above centre
      x: -55,            // bleeds off left edge at rest
      ease: "none", duration: 0.60,
    }, 0.05);

    // CENTRE TOP images rise to sit above the title
    tl.to(colCTRef.current, {
      y: -(vh * 0.28),
      ease: "none", duration: 0.55,
    }, 0.04);

    // CENTRE BOTTOM images rise to sit below the title
    tl.to(colCBRef.current, {
      y: vh * 0.12,      // stops below title area
      ease: "none", duration: 0.55,
    }, 0.04);

    // RIGHT col rises FASTEST — ends up partially off-screen right
    tl.to(colRRef.current, {
      y: -(vh * 0.08),   // lower than left — asymmetric
      x: 55,             // bleeds off right edge at rest
      ease: "none", duration: 0.48,
    }, 0.03);

    // Title appears as columns start arriving
    tl.to(titleRef.current, {
      opacity: 1, ease: "power1.out", duration: 0.22,
    }, 0.20);

    // ─ Phase 2 (55 → 100%): columns drift further (asymmetric) ───
    // LEFT drifts UP a little more (still slow)
    tl.to(colLRef.current, {
      y: -(vh * 0.30),
      ease: "none", duration: 0.45,
    }, 0.55);

    // CENTRE TOP keeps drifting up
    tl.to(colCTRef.current, {
      y: -(vh * 0.40),
      ease: "none", duration: 0.45,
    }, 0.55);

    // CENTRE BOTTOM rises up toward centre area
    tl.to(colCBRef.current, {
      y: vh * 0.05,
      ease: "none", duration: 0.45,
    }, 0.55);

    // RIGHT drifts DOWN slightly (opposite of left → asymmetric!)
    tl.to(colRRef.current, {
      y: vh * 0.04,
      ease: "none", duration: 0.45,
    }, 0.55);

    // Subtitle fades in near end
    tl.to(subRef.current, {
      opacity: 1, y: 0,
      ease: "power2.out", duration: 0.22,
    }, 0.72);

    // ── Subtle mouse parallax ─────────────────────────────────────
    if (!prefersReduced) {
      let mx = 0, my = 0, raf = 0;
      const onMove = (e: MouseEvent) => {
        mx = (e.clientX / window.innerWidth - 0.5) * 2;
        my = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      const tick = () => {
        const lx = (parseFloat(gsap.getProperty(colLRef.current!, "x") as string) || -55);
        const rx = (parseFloat(gsap.getProperty(colRRef.current!, "x") as string) || 55);
        gsap.quickSetter(colLRef.current!, "x", "px")(lx + (mx * -8 + (-55) - lx) * 0.04);
        gsap.quickSetter(colRRef.current!, "x", "px")(rx + (mx * 8 + 55 - rx) * 0.04);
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
    <div ref={outerRef} style={{ height: "300vh" }} className="relative">

      {/* ── Pinned viewport ── */}
      <div
        ref={stickyRef}
        className="sticky top-0 left-0 w-full overflow-hidden bg-white"
        style={{ height: "100vh" }}
      >

        {/* ══ STAGE 1: Full-bleed image ══ */}
        <div
          ref={fullRef}
          className="absolute inset-0 z-20 will-change-[opacity,transform]"
          aria-hidden="true"
        >
          <Image
            src={FULL_IMAGE.src}
            alt={FULL_IMAGE.alt}
            fill priority quality={90}
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/35" />

          {/* Brand name on top of full image */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
            <p className="text-[9px] uppercase tracking-[0.5em] text-white/50 mb-4 font-light">
              Est. 2012 · India
            </p>
            <p className="text-[10vw] md:text-[6.5vw] leading-[0.85] font-serif text-white text-center tracking-tight">
              <span className="block">Aevitas</span>
              <span className="block italic font-light opacity-80">Ceramics</span>
            </p>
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

        {/* ══ STAGE 2+3: Asymmetric grid + title ══ */}
        <div className="absolute inset-0 z-10 overflow-hidden">

          {/* ── LEFT column — bleeds off left edge ── */}
          <div
            ref={colLRef}
            className="absolute top-0 will-change-transform flex flex-col gap-3 md:gap-4"
            style={{ left: "-60px", width: "clamp(220px, 26vw, 310px)", paddingTop: "5vh" }}
            aria-label="Tile gallery left"
          >
            {LEFT_IMGS.map((img, i) => (
              <Link
                key={i}
                href="/collections"
                className={`relative block w-full overflow-hidden rounded-sm shadow-md group flex-shrink-0 ${
                  i % 2 === 0 ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={img.src} alt={img.alt} fill quality={80}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="310px"
                />
              </Link>
            ))}
          </div>

          {/* ── CENTRE TOP images (above title) ── */}
          <div
            ref={colCTRef}
            className="absolute top-0 left-1/2 -translate-x-1/2 will-change-transform flex flex-col gap-3 md:gap-4"
            style={{ width: "clamp(260px, 34vw, 420px)" }}
            aria-label="Tile gallery centre top"
          >
            {CENTRE_TOP_IMGS.map((img, i) => (
              <Link
                key={i}
                href="/collections"
                className={`relative block w-full overflow-hidden rounded-sm shadow-md group flex-shrink-0 ${
                  i % 2 === 0 ? "aspect-[4/3]" : "aspect-[3/4]"
                }`}
              >
                <Image
                  src={img.src} alt={img.alt} fill quality={80}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="420px"
                />
              </Link>
            ))}
          </div>

          {/* ── CENTRE BOTTOM images (below title) ── */}
          <div
            ref={colCBRef}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 will-change-transform flex flex-col gap-3 md:gap-4"
            style={{ width: "clamp(260px, 34vw, 420px)", marginTop: "14vh" }}
            aria-label="Tile gallery centre bottom"
          >
            {CENTRE_BOT_IMGS.map((img, i) => (
              <Link
                key={i}
                href="/collections"
                className={`relative block w-full overflow-hidden rounded-sm shadow-md group flex-shrink-0 ${
                  i % 2 === 0 ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={img.src} alt={img.alt} fill quality={80}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="420px"
                />
              </Link>
            ))}
          </div>

          {/* ── RIGHT column — bleeds off right edge ── */}
          <div
            ref={colRRef}
            className="absolute top-0 will-change-transform flex flex-col gap-3 md:gap-4"
            style={{ right: "-60px", width: "clamp(220px, 26vw, 310px)", paddingTop: "15vh" }}
            aria-label="Tile gallery right"
          >
            {RIGHT_IMGS.map((img, i) => (
              <Link
                key={i}
                href="/collections"
                className={`relative block w-full overflow-hidden rounded-sm shadow-md group flex-shrink-0 ${
                  i % 2 === 0 ? "aspect-[3/4]" : "aspect-square"
                }`}
              >
                <Image
                  src={img.src} alt={img.alt} fill quality={80}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="310px"
                />
              </Link>
            ))}
          </div>

          {/* ── TITLE — permanently centred, pure black text ── */}
          <div
            ref={titleRef}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-none select-none"
          >
            <h1
              className="text-[13vw] sm:text-[11vw] md:text-[9vw] lg:text-[7.8vw] leading-[0.88] font-serif text-stone-900 text-center tracking-tight"
            >
              <span className="block">Aevitas</span>
              <span className="block italic font-light">Ceramics</span>
            </h1>
          </div>

          {/* ── Subtitle + CTA — fades in at end ── */}
          <div
            ref={subRef}
            className="absolute bottom-0 left-0 right-0 z-30 flex flex-col items-center pb-10 md:pb-12 gap-5 will-change-[opacity,transform]"
          >
            <p className="text-[9px] md:text-[10px] uppercase tracking-[0.38em] text-stone-600 text-center font-light pointer-events-none select-none px-4">
              Porcelain Tile Manufacturer &amp; Exporter
            </p>
            <div className="flex gap-3 md:gap-4">
              <Link
                href="/collections"
                id="hero-cta-explore"
                className="px-6 md:px-8 py-3 bg-stone-900 text-white text-[9px] md:text-[10px] uppercase tracking-[0.28em] font-medium hover:bg-stone-700 transition-colors duration-300"
                aria-label="Explore tile collections"
              >
                Explore Collections
              </Link>
              <Link
                href="/contact"
                id="hero-cta-enquiry"
                className="px-6 md:px-8 py-3 border border-stone-400 text-stone-700 text-[9px] md:text-[10px] uppercase tracking-[0.28em] font-medium hover:border-stone-900 hover:text-stone-900 transition-colors duration-300"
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
