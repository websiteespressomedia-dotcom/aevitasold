"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";

// ─── Image Data ──────────────────────────────────────────────────────────────
const IMAGES = [
  { src: "/images/previews/high_glossy/CRYSTAL GOLD.jpg", alt: "Crystal Gold - Luxury Living Room", aspect: "aspect-[3/4]", speed: 1.1, mt: "mt-0 lg:mt-12" },
  { src: "/images/previews/Glossy/TRAVERTINO CLASSICO.jpg.jpg", alt: "Travertino Classico - Modern Interior", aspect: "aspect-square", speed: 0.8, mt: "mt-8 sm:mt-24 lg:mt-48" },
  { src: "/images/previews/carving/ADLINE STATUARIO_EN-CR.jpg.jpg", alt: "Adline Statuario - Premium Bathroom", aspect: "aspect-[4/5]", speed: 1.4, mt: "mt-12 sm:mt-8 lg:mt-24" },
  { src: "/images/previews/high_glossy/RAIN FOREST.jpg", alt: "Rain Forest - Open Kitchen", aspect: "aspect-[3/5]", speed: 0.9, mt: "mt-6 sm:mt-32 lg:mt-0" },
  
  { src: "/images/previews/carving/CORTEN BEIGE.jpg.jpg", alt: "Corten Beige - Architectural Space", aspect: "aspect-[4/3]", speed: 1.25, mt: "mt-16 sm:mt-12 lg:mt-56" },
  { src: "/images/previews/high_glossy/ARMANI TAUPE.jpg", alt: "Armani Taupe - High Gloss Interior", aspect: "aspect-square", speed: 1.0, mt: "mt-8 sm:mt-40 lg:mt-12" },
  { src: "/images/previews/Glossy/BELLAGIO CREMA.jpg.jpg", alt: "Bellagio Crema - Elegant Floor", aspect: "aspect-[3/4]", speed: 0.75, mt: "mt-12 sm:mt-16 lg:mt-64" },
  { src: "/images/previews/carving/MOCA RIVER.png.jpg", alt: "Moca River - Bedroom Preview", aspect: "aspect-[4/5]", speed: 1.35, mt: "mt-20 sm:mt-48 lg:mt-32" },
  
  { src: "/images/previews/high_glossy/PERSIAN BLUE.jpg", alt: "Persian Blue - Luxury Bathroom", aspect: "aspect-[4/5]", speed: 0.95, mt: "mt-10 sm:mt-20 lg:mt-16" },
  { src: "/images/previews/Glossy/TRI LITE GREY.jpg.jpg", alt: "Tri Lite Grey - Outdoor Terrace", aspect: "aspect-square", speed: 1.5, mt: "mt-24 sm:mt-56 lg:mt-72" },
  { src: "/images/previews/high_glossy/MOUNTAIN BLACK.jpg", alt: "Mountain Black - Commercial Space", aspect: "aspect-[3/4]", speed: 0.85, mt: "mt-14 sm:mt-12 lg:mt-8" },
  { src: "/images/previews/carving/ALEXA MOON_EN.jpg.jpg", alt: "Alexa Moon - Hotel Lobby", aspect: "aspect-[4/3]", speed: 1.2, mt: "mt-32 sm:mt-40 lg:mt-40" },
];

// ─── Magnetic Button Component ───────────────────────────────────────────────
function MagneticButton({ children, className, href, primary }: { children: React.ReactNode, className?: string, href: string, primary?: boolean }) {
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
          ? 'bg-stone-900 text-white hover:shadow-[0_0_24px_rgba(0,0,0,0.4)]' 
          : 'border border-stone-400 text-stone-800 hover:border-stone-900 bg-white/60 backdrop-blur-md hover:shadow-[0_0_20px_rgba(0,0,0,0.15)]'
      }`}
    >
      <span ref={textRef} className="relative z-10 will-change-transform">{children}</span>
      {/* Soft Glow */}
      {primary && <div className="absolute inset-0 z-0 bg-white/20 opacity-0 hover:opacity-100 transition-opacity duration-300 blur-lg rounded-full pointer-events-none" />}
    </Link>
  );
}

// ─── Hero Component ──────────────────────────────────────────────────────────
export default function Hero() {
  const outerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const gridWrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!outerRef.current || !titleRef.current) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Initial Load Animation
    const split = new SplitType(titleRef.current, { types: 'chars,words' });
    
    // Set initial states
    gsap.set(split.chars, { y: 80, opacity: 0, rotateX: -40 });
    gsap.set(subRef.current, { y: 40, opacity: 0 });
    gsap.set(".tile-item", { y: 150, opacity: 0 });
    gsap.set(".tile-img", { scale: 1.15 });

    const loadTl = gsap.timeline({ defaults: { ease: "power4.out" } });
    
    // Hero fades in & Heading reveals
    loadTl.to(split.chars, {
      y: 0,
      opacity: 1,
      rotateX: 0,
      stagger: 0.02,
      duration: 1.4,
      delay: 0.2
    })
    // Subheading & CTAs fade upward
    .to(subRef.current, {
      y: 0,
      opacity: 1,
      duration: 1.2,
    }, "-=1.0")
    // Tile images fade in one after another
    .to(".tile-item", {
      y: 0,
      opacity: 1,
      stagger: 0.04,
      duration: 1.4,
    }, "-=1.2")
    // Images scale from 1.15 -> 1
    .to(".tile-img", {
      scale: 1,
      stagger: 0.04,
      duration: 1.6,
      ease: "power3.out"
    }, "-=1.4");

    // 2. Scroll-driven Grid Animation
    if (!prefersReduced) {
      // Main grid wrapper moves up
      gsap.to(gridWrapperRef.current, {
        y: "-30vh",
        ease: "none",
        scrollTrigger: {
          trigger: outerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        }
      });

      // Individual tile parallax (different speeds)
      gsap.utils.toArray(".tile-item").forEach((el: any) => {
        const speed = parseFloat(el.getAttribute("data-speed")) || 1;
        gsap.to(el, {
          y: () => -(window.innerHeight * speed * 0.9),
          ease: "none",
          scrollTrigger: {
            trigger: outerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.5,
          }
        });
      });

      // 3. Very subtle mouse parallax
      const parallaxWrappers = gsap.utils.toArray(".parallax-wrapper");
      
      const onMouseMove = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        
        gsap.to(parallaxWrappers, {
          x,
          y,
          duration: 1.2,
          ease: "power2.out",
          overwrite: "auto"
        });
      };
      
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      
      return () => {
        window.removeEventListener("mousemove", onMouseMove);
      };
    }
  }, { scope: outerRef });

  return (
    <div ref={outerRef} className="relative h-[300vh] w-full bg-[#F3F0EB]">
      {/* ── Pinned fullscreen section ── */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* ── Background Grid ── */}
        <div ref={gridWrapperRef} className="absolute inset-0 z-0 w-full min-h-[250vh] pointer-events-none">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 px-4 sm:px-8 lg:px-12 w-full pt-[15vh]">
            {IMAGES.map((img, i) => (
              <div 
                key={i} 
                className={`tile-item relative overflow-hidden rounded-md shadow-2xl will-change-transform opacity-0 ${img.aspect} ${img.mt}`}
                data-speed={img.speed}
              >
                <div className="parallax-wrapper w-full h-full relative will-change-transform">
                  <Image 
                    src={img.src} 
                    alt={img.alt} 
                    fill 
                    className="tile-img object-cover will-change-transform" 
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    priority={i < 4}
                  />
                  {/* Subtle overlay for depth */}
                  <div className="absolute inset-0 bg-black/5" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Center Content ── */}
        {/* Soft radial gradient to ensure text legibility against any image */}
        <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,rgba(243,240,235,0.92)_0%,rgba(243,240,235,0.6)_30%,rgba(243,240,235,0)_60%)] pointer-events-none" />

        <div className="relative z-20 flex flex-col items-center justify-center text-stone-900 w-full px-4">
          <h1 
            ref={titleRef} 
            className="text-[15vw] sm:text-[12vw] lg:text-[9.5vw] leading-[0.85] font-serif text-center tracking-tighter"
            style={{ perspective: "1000px" }}
          >
            <span className="block"><span className="block">Aevitas</span></span>
            <span className="block italic font-light"><span className="block">Ceramics</span></span>
          </h1>
          
          <div ref={subRef} className="mt-8 flex flex-col items-center gap-8 w-full">
            <p className="text-[10px] sm:text-[11px] lg:text-xs uppercase tracking-[0.4em] text-stone-700 text-center font-medium max-w-sm sm:max-w-md lg:max-w-none">
              Porcelain Tile Manufacturer &amp; Exporter
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
              <MagneticButton href="/collections" primary className="px-8 sm:px-10 py-3.5 sm:py-4 text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-semibold w-full sm:w-auto">
                Explore Collections
              </MagneticButton>
              <MagneticButton href="/contact" className="px-8 sm:px-10 py-3.5 sm:py-4 text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-semibold w-full sm:w-auto">
                Trade Enquiry
              </MagneticButton>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
