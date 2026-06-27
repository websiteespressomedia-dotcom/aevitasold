/* eslint-disable */
"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

export default function Introduction() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Underline expands on scroll
    gsap.from(lineRef.current, {
      scrollTrigger: {
        trigger: headingRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      scaleX: 0,
      transformOrigin: "left center",
      duration: 1.4,
      ease: "power4.out",
    });

    // Heading slides up
    gsap.from(headingRef.current, {
      scrollTrigger: {
        trigger: headingRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      y: 70,
      opacity: 0,
      duration: 1.3,
      ease: "power4.out",
    });

    // Left text column
    gsap.from(col1Ref.current, {
      scrollTrigger: {
        trigger: col1Ref.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      y: 50,
      opacity: 0,
      duration: 1.1,
      ease: "power3.out",
      delay: 0.1,
    });

    // Right text column
    gsap.from(col2Ref.current, {
      scrollTrigger: {
        trigger: col2Ref.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      y: 50,
      opacity: 0,
      duration: 1.1,
      ease: "power3.out",
      delay: 0.25,
    });

    // Stats counters
    const statItems = statsRef.current?.querySelectorAll(".stat-item");
    if (statItems) {
      gsap.from(statItems, {
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
      });
    }
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#F3F0EB] py-24 md:py-36 px-6 md:px-16 overflow-hidden"
    >
      {/* Decorative large background text */}
      <div className="absolute -top-6 right-0 text-[20vw] font-serif font-bold text-[#3D2B1F]/[0.025] leading-none select-none pointer-events-none uppercase tracking-tighter">
        Aevitas
      </div>

      <div className="relative max-w-[1440px] mx-auto">

        {/* Top label row */}
        <div className="flex items-center gap-4 mb-10 md:mb-14">
          <div className="w-8 h-[1.5px] bg-[#A87B5D]" />
          <span className="text-[10px] uppercase tracking-[0.28em] font-bold text-[#A87B5D]">
            Our Story
          </span>
        </div>

        {/* Main Heading with animated underline */}
        <div className="mb-16 md:mb-24">
          <h2
            ref={headingRef}
            className="text-[9vw] sm:text-[6vw] lg:text-[4vw] font-serif text-[#3D2B1F] tracking-tight leading-[1.05] max-w-4xl"
          >
            India's Manufacturing Strength.{" "}
            <span className="italic text-[#A87B5D] font-normal">
              Global Design Standards.
            </span>
          </h2>
          {/* Animated underline */}
          <div
            ref={lineRef}
            className="h-[1.5px] bg-[#3D2B1F]/20 mt-8 max-w-[520px]"
          />
        </div>

        {/* Two-column body text */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-20 md:mb-28">
          <div ref={col1Ref}>
            <p className="text-[15px] md:text-base text-[#3D2B1F]/75 leading-[1.85] font-light">
              At Aevitas Ceramics, we combine advanced Indian manufacturing capabilities with internationally inspired design to deliver porcelain tiles that meet the expectations of discerning buyers worldwide. Whether you are sourcing for residential projects, commercial developments, or large-scale infrastructure, our collections offer the consistency, durability, and aesthetic precision your clients demand.
            </p>
          </div>
          <div ref={col2Ref}>
            <p className="text-[15px] md:text-base text-[#3D2B1F]/75 leading-[1.85] font-light mb-10">
              We work with importers, wholesalers, and project suppliers across Europe, North America, the Middle East, and beyond — building long-term trade partnerships grounded in reliability and product excellence.
            </p>
            <Link
              href="/about-aevitas-ceramics"
              className="group inline-flex items-center gap-3 bg-[#3D2B1F] text-[#F3F0EB] text-[9px] uppercase tracking-[0.25em] font-bold px-8 py-4 hover:bg-black transition-all duration-300"
            >
              Our Story
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1.5 transition-transform duration-300">
                <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
              </svg>
            </Link>
          </div>
        </div>

        {/* Stats row */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-0 border-t border-[#3D2B1F]/10"
        >
          {[
            { value: "500+", label: "Designs in Collection" },
            { value: "40+", label: "Countries Exported" },
            { value: "15+", label: "Years of Manufacturing" },
            { value: "100%", label: "Quality Certified" },
          ].map((stat, i) => (
            <div
              key={i}
              className="stat-item py-10 md:py-12 px-6 border-r border-[#3D2B1F]/10 last:border-r-0 even:border-r-0 md:even:border-r flex flex-col gap-2"
            >
              <span className="text-[9vw] sm:text-5xl lg:text-4xl xl:text-5xl font-serif text-[#3D2B1F] tracking-tight leading-none">
                {stat.value}
              </span>
              <span className="text-[9px] uppercase tracking-[0.22em] text-[#A87B5D] font-bold">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
