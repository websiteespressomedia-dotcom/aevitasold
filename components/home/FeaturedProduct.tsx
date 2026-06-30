/* eslint-disable */
"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const FEATURES = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3h7v7H3z"/><path d="M14 3h7v7h-7z"/><path d="M14 14h7v7h-7z"/><path d="M3 14h7v7H3z"/>
      </svg>
    ),
    text: "Ultra-large formats for seamless countertop and wall applications",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    text: "Scratch, heat, and stain resistant surfaces",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>
      </svg>
    ),
    text: "Suitable for book-matching and veining continuity",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
      </svg>
    ),
    text: "Available in marble-look, stone-look, and solid finishes",
  },
];

export default function FeaturedProduct() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Image parallax
    gsap.fromTo(
      imageRef.current,
      { y: 60, opacity: 0, scale: 0.96 },
      {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.4,
        ease: "power4.out",
      }
    );

    // Subtle parallax scroll on image inner
    const img = imageRef.current?.querySelector(".inner-img");
    if (!img) return;
    gsap.to(img, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
      },
      y: -60,
      ease: "none",
    });

    // Content reveal
    const contentEls = contentRef.current?.querySelectorAll(".reveal-el");
    if (contentEls) {
      gsap.from(contentEls, {
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 78%",
          toggleActions: "play none none none",
        },
        y: 45,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
      });
    }

    // Feature items stagger
    const featureItems = featuresRef.current?.querySelectorAll(".feature-item");
    if (featureItems) {
      gsap.from(featureItems, {
        scrollTrigger: {
          trigger: featuresRef.current,
          start: "top 82%",
          toggleActions: "play none none none",
        },
        x: -30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });
    }
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-black text-white py-24 md:py-36 px-6 md:px-16 overflow-hidden"
    >
      {/* Background grain texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
          backgroundSize: "200px",
        }}
      />

      {/* Decorative circle */}
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full border border-white/5 pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] rounded-full border border-white/5 pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 xl:gap-32 items-center">

          {/* LEFT — Image */}
          <div ref={imageRef} className="relative overflow-hidden">
            {/* Tag */}
            <div className="absolute top-6 left-6 z-20 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
              <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-white/70">
                Featured
              </span>
            </div>

            {/* Image container with parallax inner */}
            <div
              className="inner-img relative w-full overflow-hidden"
              style={{ aspectRatio: "3/4" }}
            >
              <Image
                src="/images/products/1200x1800/Liso%2BCarving/ASH%20FORD%20TUNISIA_F1.jpg.jpg"
                alt="Porcelain Slab Tiles"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* Floating label bottom */}
            <div className="absolute bottom-6 left-6 right-6 z-20">
              <div className="bg-white/10 backdrop-blur-md border border-white/15 p-4 flex justify-between items-center">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-white/50 mb-1">Size</p>
                  <p className="text-sm font-serif text-white tracking-wide">1200 × 1800 mm</p>
                </div>
                <div className="h-8 w-[1px] bg-white/20" />
                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-white/50 mb-1">Finish</p>
                  <p className="text-sm font-serif text-white tracking-wide">Liso + Carving</p>
                </div>
                <div className="h-8 w-[1px] bg-white/20" />
                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-white/50 mb-1">Origin</p>
                  <p className="text-sm font-serif text-white tracking-wide">India</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — Content */}
          <div ref={contentRef} className="flex flex-col justify-center">
            <div className="reveal-el flex items-center gap-4 mb-8">
              <div className="w-8 h-[1px] bg-[#A87B5D]" />
              <span className="text-[9px] uppercase tracking-[0.28em] font-bold text-[#A87B5D]">
                Signature Product
              </span>
            </div>

            <h2 className="reveal-el text-[10vw] sm:text-[7vw] lg:text-[4vw] xl:text-5xl font-serif text-white tracking-tight leading-[1.05] mb-8">
              Porcelain<br />
              <span className="italic text-[#A87B5D] font-normal">Slab Tiles</span>
            </h2>

            <p className="reveal-el text-[15px] text-white/60 leading-[1.85] font-light mb-12 max-w-lg">
              Aevitas porcelain slabs are crafted for statement applications — countertops, kitchen surfaces, bathroom walls, and architectural cladding. With expansive slab dimensions and a refined surface finish, these tiles bring a luxury material feel with the durability and hygiene benefits of porcelain.
            </p>

            {/* Features */}
            <div ref={featuresRef} className="reveal-el flex flex-col gap-5 mb-12">
              {FEATURES.map((feat, i) => (
                <div key={i} className="feature-item flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[#A87B5D] shrink-0 mt-0.5">
                    {feat.icon}
                  </div>
                  <p className="text-[13px] text-white/65 leading-relaxed">
                    {feat.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="reveal-el">
              <Link
                href="/porcelain-slab-tiles#product-listing"
                className="group inline-flex items-center gap-4 bg-[#A87B5D] text-white text-[9px] uppercase tracking-[0.25em] font-bold px-10 py-5 hover:bg-[#3D2B1F] transition-all duration-400"
              >
                View Porcelain Slabs
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1.5 transition-transform duration-300">
                  <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                </svg>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
