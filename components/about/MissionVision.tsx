"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MissionVision = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const image1Ref = useRef<HTMLDivElement>(null);
  const image2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Apply parallax only if the user isn't on a touch device/small screen 
      // to keep performance smooth and avoid layout jumps
      const isMobile = window.innerWidth < 768;

      [image1Ref.current, image2Ref.current].forEach((img) => {
        if (!img) return;
        
        gsap.to(img, {
          y: isMobile ? "5%" : "15%", 
          ease: "none",
          scrollTrigger: {
            trigger: img,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="bg-white py-20 md:py-40 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* TOP HEADER */}
        <div className="flex flex-col md:flex-row items-start mb-16 md:mb-32">
          <span className="text-[10px] md:text-[12px] uppercase tracking-[0.4em] w-full md:w-[40%] text-zinc-400 mb-6 md:mb-0 font-bold">
            Mission & Vision
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-5xl text-black font-serif w-full md:w-[60%] leading-[1.1] uppercase tracking-tight">
            We believe interior design <br className="hidden md:block" /> is more than visual beauty
          </h2>
        </div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* Left Column: Text Content */}
          <div className="md:col-span-5 lg:col-span-4 flex flex-col gap-12 md:gap-20 order-2 md:order-1">
            <div className="space-y-4 md:space-y-6">
              <h3 className="text-2xl md:text-3xl text-black font-medium">Our mission</h3>
              <p className="text-zinc-600 text-base md:text-lg leading-relaxed max-w-md md:max-w-xs">
                To connect global markets with India’s finest ceramic capabilities by delivering curated tile solutions, consistent quality, and seamless supply experiences that support projects of every scale.              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <h3 className="text-2xl md:text-3xl text-black font-medium">Our vision</h3>
              <p className="text-zinc-600 text-base md:text-lg leading-relaxed max-w-md md:max-w-xs">
                To become a globally trusted ceramic solutions partner, empowering architects, developers, and businesses with exceptional tile collections, reliable supply, and world-class service.              </p>
            </div>
          </div>

          {/* Center Column: Large Parallax Image */}
          <div className="md:col-span-7 lg:col-span-5 order-1 md:order-2">
            <div className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-sm bg-zinc-100">
              <div ref={image1Ref} className="absolute -inset-y-20 md:-inset-y-40 w-full">
                <Image
                  src="/images/hero/art2.jpg"
                  alt="Interior Design Mission"
                  fill
                  className="object-cover scale-110 md:scale-150"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Small Parallax Image - Hidden on mobile to keep flow clean, or shown below */}
          <div className="hidden lg:block lg:col-span-3 order-3">
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-zinc-100">
              <div ref={image2Ref} className="absolute -inset-y-40 w-full">
                <Image
                  src="/images/hero/art5.jpg"
                  alt="Interior Design Vision"
                  fill
                  className="object-cover scale-110"
                  sizes="25vw"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MissionVision;