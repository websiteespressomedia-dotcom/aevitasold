/* eslint-disable */
"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function MissionVision() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    const rows = containerRef.current?.querySelectorAll(".mv-row");
    rows?.forEach((row) => {
      const els = row.querySelectorAll(".mv-anim-el");
      gsap.from(Array.from(els), {
        scrollTrigger: {
          trigger: row,
          start: "top 82%",
          toggleActions: "play none none none",
        },
        y: 50,
        opacity: 0,
        duration: 1.1,
        stagger: 0.15,
        ease: "power3.out",
      });
    });
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="bg-[#F3F0EB] py-24 md:py-32 px-6 md:px-16 lg:px-24 border-t border-b border-[#3D2B1F]/10 relative overflow-hidden"
    >
      {/* Decorative background blur */}
      <div className="absolute right-[-10%] top-[-10%] w-[400px] h-[400px] rounded-full bg-[#A87B5D]/5 filter blur-[80px] pointer-events-none select-none" />
      <div className="absolute left-[-8%] bottom-[-10%] w-[350px] h-[350px] rounded-full bg-[#3D2B1F]/[0.04] filter blur-[90px] pointer-events-none select-none" />

      <div ref={containerRef} className="max-w-[1440px] mx-auto w-full">
        {/* Section intro */}
        <div className="mv-anim-el mb-24 md:mb-32 max-w-4xl">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-[#3D2B1F] tracking-tight leading-tight">
            We believe interior design <br /> is more than visual beauty
          </h2>
          <div className="flex flex-col gap-1 mt-6">
            <div className="w-32 h-[3px] bg-[#3D2B1F]" />
            <div className="w-20 h-[2px] bg-[#A87B5D]" />
          </div>
        </div>

        {/* ================= MISSION ROW — visual left, text right ================= */}
        <div className="mv-row flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
          {/* Visual panel */}
          <div className="mv-anim-el w-full lg:w-[42%] shrink-0">
            <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#3D2B1F] to-[#2A1D15] shadow-xl">
              {/* Ghost letterform */}
              <span
                className="absolute -left-4 -bottom-10 font-serif italic font-bold text-[#F3F0EB]/[0.06] select-none pointer-events-none leading-none"
                style={{ fontSize: "min(60vw, 320px)" }}
              >
                M
              </span>
              {/* Ring accent */}
              <svg viewBox="0 0 200 200" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] opacity-90">
                <circle cx="100" cy="100" r="82" stroke="#A87B5D" strokeWidth="1.5" fill="none" strokeDasharray="4 7" />
                <path d="M 100,30 A 70,70 0 0,1 100,170" stroke="#F3F0EB" strokeWidth="2" fill="none" />
              </svg>
              {/* Corner label */}
              <div className="absolute top-6 left-6 md:top-8 md:left-8">
                <span className="text-[#F3F0EB]/70 text-[11px] tracking-[0.3em] uppercase font-serif">01 — Purpose</span>
              </div>
            </div>
          </div>

          {/* Text block */}
          <div className="w-full lg:w-[58%] lg:pl-4">
            <p className="mv-anim-el font-serif italic text-[#A87B5D] text-base md:text-lg mb-3">
              Why we build tile solutions
            </p>
            <h3 className="mv-anim-el text-4xl md:text-5xl lg:text-6xl font-serif italic font-bold text-[#3D2B1F] tracking-tight leading-[1.05] mb-6">
              Mission
            </h3>
            <p className="mv-anim-el text-[#3D2B1F]/75 text-base md:text-lg leading-relaxed font-serif max-w-lg">
              To connect global markets with India's finest ceramic capabilities by delivering
              curated tile solutions, consistent quality, and seamless supply experiences that
              support projects of every scale.
            </p>
          </div>
        </div>

        {/* ================= VISION ROW — text left, visual right, offset lower ================= */}
        <div className="mv-row flex flex-col lg:flex-row-reverse items-center gap-10 lg:gap-20 mt-24 md:mt-32 lg:mt-40">
          {/* Visual panel */}
          <div className="mv-anim-el w-full lg:w-[42%] shrink-0">
            <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#A87B5D] to-[#8C6448] shadow-xl">
              {/* Ghost letterform */}
              <span
                className="absolute -right-4 -bottom-10 font-serif italic font-bold text-[#F3F0EB]/[0.10] select-none pointer-events-none leading-none"
                style={{ fontSize: "min(60vw, 320px)" }}
              >
                V
              </span>
              {/* Ring accent */}
              <svg viewBox="0 0 200 200" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] opacity-90">
                <circle cx="100" cy="100" r="82" stroke="#3D2B1F" strokeWidth="1.5" fill="none" strokeDasharray="4 7" />
                <path d="M 100,30 A 70,70 0 0,0 100,170" stroke="#F3F0EB" strokeWidth="2" fill="none" />
              </svg>
              {/* Corner label */}
              <div className="absolute top-6 right-6 md:top-8 md:right-8 text-right">
                <span className="text-[#F3F0EB]/80 text-[11px] tracking-[0.3em] uppercase font-serif">02 — Direction</span>
              </div>
            </div>
          </div>

          {/* Text block */}
          <div className="w-full lg:w-[58%] lg:pr-4 lg:text-right flex flex-col lg:items-end">
            <p className="mv-anim-el font-serif italic text-[#3D2B1F]/70 text-base md:text-lg mb-3">
              Where we're headed next
            </p>
            <h3 className="mv-anim-el text-4xl md:text-5xl lg:text-6xl font-serif italic font-bold text-[#A87B5D] tracking-tight leading-[1.05] mb-6">
              Vision
            </h3>
            <p className="mv-anim-el text-[#3D2B1F]/75 text-base md:text-lg leading-relaxed font-serif max-w-lg lg:text-right">
              To become a globally trusted ceramic solutions partner, empowering architects,
              developers, and businesses with exceptional tile collections, reliable supply, and
              world-class service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}