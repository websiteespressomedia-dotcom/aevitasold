/* eslint-disable */
"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const ICONS_DATA = [
  {
    label: "Porcelain Floor Tiles",
    href: "/porcelain-floor-tiles",
    icon: (
      <svg className="w-6 h-6 text-[#3D2B1F] group-hover:text-orange-600 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M12 2L2 12l10 10 10-10L12 2z" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 2v20M2 12h20" strokeDasharray="2 2"/>
      </svg>
    )
  },
  {
    label: "Large Format Tiles",
    href: "/large-format-porcelain-tiles",
    icon: (
      <svg className="w-6 h-6 text-[#3D2B1F] group-hover:text-orange-600 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <rect x="3" y="9" width="12" height="12" rx="1" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 3h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    label: "Porcelain Slab Tiles",
    href: "/porcelain-slab-tiles",
    icon: (
      <svg className="w-6 h-6 text-[#3D2B1F] group-hover:text-orange-600 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 7h18M3 14h18" strokeDasharray="3 3"/>
      </svg>
    )
  },
  {
    label: "Tile Exporter From India",
    href: "/about-aevitas-ceramics",
    icon: (
      <svg className="w-6 h-6 text-[#3D2B1F] group-hover:text-orange-600 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    label: "Request A Trade Quote",
    href: "/contact",
    icon: (
      <svg className="w-6 h-6 text-[#3D2B1F] group-hover:text-orange-600 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="14 2 14 8 20 8" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="16" y1="13" x2="8" y2="13" strokeLinecap="round"/>
        <line x1="16" y1="17" x2="8" y2="17" strokeLinecap="round"/>
        <polyline points="10 9 9 9 8 9" strokeLinecap="round"/>
      </svg>
    )
  }
];

export default function SeoBlock() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(leftColRef.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      x: -40,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
    });

    gsap.from(rightColRef.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      x: 40,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
      delay: 0.15,
    });
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#F3F0EB] py-20 md:py-32 px-6 md:px-16 lg:px-24 overflow-hidden border-t border-[#3D2B1F]/10 flex items-center"
    >
      <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-24 items-center">
        
        {/* LEFT COLUMN: ABOUT CONTENT */}
        <div ref={leftColRef} className="flex flex-col">
          {/* Label */}
          <div className="mb-6">
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.28em] font-bold text-[#A87B5D]">
              ABOUT
            </span>
            <div className="w-8 h-[1.5px] bg-[#A87B5D] mt-2" />
          </div>

          {/* Heading */}
          <h2 className="text-[12vw] sm:text-[8vw] lg:text-[5vw] leading-[0.85] lg:leading-[0.95] font-serif italic text-[#3D2B1F] tracking-tighter mb-6">
            Aevitas <br />
            Ceramics
          </h2>

          {/* Diamond Separator */}
          <div className="text-[#A87B5D] text-xs mb-8 select-none">
            ♦
          </div>

          {/* Body Paragraphs */}
          <div className="space-y-6 text-[15px] md:text-[17px] text-[#3D2B1F]/75 leading-[1.6] md:leading-[1.6] font-serif max-w-4xl">
            <p>
              Aevitas Ceramics is a porcelain tile exporter and manufacturer based in India, specialising in{" "}
              <Link href="/large-format-porcelain-tiles" className="font-semibold text-[#3D2B1F] hover:text-orange-600 transition-colors">
                large format porcelain tiles
              </Link>
              ,{" "}
              <Link href="/porcelain-floor-tiles" className="font-semibold text-[#3D2B1F] hover:text-orange-600 transition-colors">
                porcelain floor tiles
              </Link>
              , and{" "}
              <Link href="/porcelain-slab-tiles" className="font-semibold text-[#3D2B1F] hover:text-orange-600 transition-colors">
                porcelain slab tiles
              </Link>{" "}
              for global trade.
            </p>
            <p>
              We supply importers, distributors, and wholesalers across Europe, North America, the Middle East, and international markets with export-ready, high-performance ceramic and porcelain surfaces.
            </p>
            <p>
              Our manufacturing facility combines advanced production technology with rigorous quality control to deliver consistent, design-driven tile solutions at scale.
            </p>
            <p className="pt-2">
              To enquire about our trade programme, product catalogue, or pricing,{" "}
              <Link href="/contact" className="underline underline-offset-4 font-normal text-[#3D2B1F] hover:text-orange-600 transition-colors">
                contact the Aevitas Ceramics export team
              </Link>{" "}
              today.
            </p>
          </div>

          {/* Grid of Icons at bottom */}
          <div className="mt-12 pt-8 border-t border-[#3D2B1F]/15 grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-row items-stretch justify-start gap-y-8 gap-x-4 md:gap-0 md:divide-x md:divide-[#3D2B1F]/15">
            {ICONS_DATA.map((item, i) => (
              <Link 
                key={i} 
                href={item.href}
                className="group flex flex-col items-center justify-between text-center px-4 md:px-6 lg:px-8 py-2 hover:-translate-y-1 transition-transform duration-300 md:w-32 lg:w-36 first:pl-0 last:pr-0"
              >
                <div className="w-12 h-12 rounded-full border border-[#3D2B1F]/15 flex items-center justify-center bg-[#FDFDFD]/50 shadow-sm group-hover:border-orange-600 group-hover:bg-white transition-all duration-300">
                  {item.icon}
                </div>
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#3D2B1F]/80 font-bold leading-normal mt-4 block max-w-[110px] mx-auto group-hover:text-orange-600 transition-colors">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: PREMIUM GRAPHIC */}
        <div ref={rightColRef} className="relative w-full aspect-[4/5] rounded-[2px] overflow-hidden shadow-[0_24px_50px_-20px_rgba(0,0,0,0.15)] bg-[#EBE7E1] select-none border border-[#3D2B1F]/5">
          <Image
            src="/images/hero/img3.jpeg"
            alt="Aevitas Ceramics Premium Mockup"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3D2B1F]/5 to-transparent pointer-events-none" />
        </div>

      </div>
    </section>
  );
}
