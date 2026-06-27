"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    // We still use matchMedia to ensure ScrollTrigger 
    // re-calculates correctly on window resize
    mm.add("(min-width: 0px)", () => {
      if (!videoWrapperRef.current || !sectionRef.current) return;

      gsap.to(videoWrapperRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=150%",
          scrub: true,
          pin: true,
          invalidateOnRefresh: true,
        },
        width: "100%",
        height: "100%",
        borderRadius: 0,
        ease: "none",
      });
    });

    return () => mm.revert();
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[#F3F0EB] overflow-hidden flex items-center justify-center"
    >
      {/* 1. VIDEO LAYER */}
      <div
        ref={videoWrapperRef}
        className="absolute z-30 w-[40vw] h-[25vh] md:w-[22vw] md:h-[30vh] overflow-hidden rounded-md shadow-xl"
        style={{ transformOrigin: "center center" }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/videos/tile-section-vid.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* 2. STATIC TEXT LAYER */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between p-6 md:p-16 pointer-events-none">
        
        {/* Top Row */}
        <div className="flex justify-between items-start">
          <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-[#2A2A2A]">
            Boyd
          </span>
          <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-[#2A2A2A]">
            &quot;17 — &quot;26
          </span>
        </div>

        {/* Middle Row: Responsive "WE ARE" */}
        <div className="flex items-center justify-center">
          <h2 className="text-[14vw] md:text-[10vw] font-serif uppercase text-[#3D2B1F] tracking-tighter leading-none flex items-center gap-[45vw] md:gap-[23vw]">
            <span>We</span>
            <span>Are</span>
          </h2>
        </div>

        {/* Bottom Row: Responsive Stack */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-8 md:gap-0 pointer-events-auto">
        </div>
      </div>
    </section>
  );
}