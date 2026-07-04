/* eslint-disable */
"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function HeroIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    const els = containerRef.current?.children;
    if (els) {
      gsap.from(Array.from(els), {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
      });
    }
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#F3F0EB] py-16 md:py-24 px-6 md:px-16 lg:px-24 border-b border-[#3D2B1F]/5 overflow-hidden"
    >
      <div 
        ref={containerRef}
        className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-[60px_1fr] gap-6 md:gap-10 items-start"
      >
        {/* Circle Indicator */}
        <div className="flex justify-start pt-1.5">
          
        </div>

        {/* Text and CTA */}
        <div className="flex flex-col items-start max-w-5xl">
          {/* Paragraph */}
          <p className="text-xl sm:text-2xl md:text-3xl lg:text-[2.2rem] leading-[1.6] text-[#3D2B1F] font-serif tracking-tight">
            Aevitas Ceramics is a trusted porcelain tile exporter from India — supplying high-performance porcelain floor tiles, large format tiles, and slab solutions to importers, distributors, and project suppliers across global markets.
          </p>

          {/* Underline Divider */}
          <div className="w-16 h-[1.5px] bg-[#A87B5D]/40 my-8 md:my-10" />

          {/* CTA Link */}
          <Link
            href="/porcelain-floor-tiles"
            className="group inline-flex items-center gap-3 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.25em] text-[#3D2B1F] hover:text-orange-600 transition-colors pb-1 border-b border-[#3D2B1F]/20 hover:border-orange-600/40"
          >
            Explore Our Collections
            <svg 
              width="14" 
              height="14" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="group-hover:translate-x-1.5 transition-transform duration-300"
            >
              <path d="M5 12h14"/>
              <path d="m12 5 7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
