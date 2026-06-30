/* eslint-disable */
"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

export default function SeoBlock() {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    const els = innerRef.current?.querySelectorAll(".seo-el");
      if (!els) return;

      gsap.from(els, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: "power3.out",
    });
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#F3F0EB] py-16 md:py-24 px-6 md:px-16 border-t border-[#3D2B1F]/10"
    >
      <div ref={innerRef} className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-10 lg:gap-20">

        {/* Label column */}
        <div className="seo-el flex flex-col gap-4">
          <div className="w-8 h-[1.5px] bg-[#A87B5D]" />
          <span className="text-[10px] uppercase tracking-[0.28em] font-bold text-[#A87B5D] leading-relaxed">
            About<br />Aevitas Ceramics
          </span>
        </div>

        {/* Body column */}
        <div className="seo-el">
          <p className="text-[13px] md:text-[14px] text-[#3D2B1F]/65 leading-[1.9] font-light max-w-4xl">
            Aevitas Ceramics is a porcelain tile exporter and manufacturer based in India, specialising in{" "}
            <Link href="/large-format-porcelain-tiles" className="text-[#3D2B1F] underline underline-offset-2 hover:text-[#A87B5D] transition-colors">
              large format porcelain tiles
            </Link>
            ,{" "}
            <Link href="/porcelain-floor-tiles" className="text-[#3D2B1F] underline underline-offset-2 hover:text-[#A87B5D] transition-colors">
              porcelain floor tiles
            </Link>
            , and{" "}
            <Link href="/porcelain-slab-tiles" className="text-[#3D2B1F] underline underline-offset-2 hover:text-[#A87B5D] transition-colors">
              porcelain slab tiles
            </Link>{" "}
            for global trade. We supply importers, distributors, and wholesalers across Europe, North America, the Middle East, and international markets with export-ready, high-performance ceramic and porcelain surfaces. Our manufacturing facility combines advanced production technology with rigorous quality control to deliver consistent, design-driven tile solutions at scale. To enquire about our trade programme, product catalogue, or pricing,{" "}
            <Link href="/contact" className="text-[#3D2B1F] underline underline-offset-2 hover:text-[#A87B5D] transition-colors">
              contact the Aevitas Ceramics export team
            </Link>{" "}
            today.
          </p>

          {/* Internal link row */}
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {[
              { label: "Porcelain Floor Tiles", href: "/porcelain-floor-tiles" },
              { label: "Large Format Tiles", href: "/large-format-porcelain-tiles" },
              { label: "Porcelain Slab Tiles", href: "/porcelain-slab-tiles" },
              { label: "Tile Exporter from India", href: "/about-aevitas-ceramics" },
              { label: "Request a Trade Quote", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#A87B5D] hover:text-[#3D2B1F] transition-colors duration-200 border-b border-[#A87B5D]/40 hover:border-[#3D2B1F] pb-0.5"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
