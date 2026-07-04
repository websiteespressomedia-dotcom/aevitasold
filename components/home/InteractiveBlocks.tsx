/* eslint-disable */
"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface BlockData {
  id: string;
  num: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  imageLeft: boolean;
  href: string;
}

const BLOCKS_DATA: BlockData[] = [
  {
    id: "manufacturing-strength",
    num: "01",
    title: "India's Manufacturing Strength. Global Design Standards.",
    description: "At Aevitas Ceramics, we combine advanced Indian manufacturing capabilities with internationally inspired design to deliver porcelain tiles that meet the expectations of discerning buyers worldwide. Whether you are sourcing for residential projects, commercial developments, or large-scale infrastructure, our collections offer the consistency, durability, and aesthetic precision your clients demand.We work with importers, wholesalers, and project suppliers across Europe, North America, the Middle East, and beyond — building long-term trade partnerships grounded in reliability and product excellence.",
    features: [],
    image: "/images/hero/img1.png",
    imageLeft: false,
    href: "/about-aevitas-ceramics"
  },
  {
    id: "porcelain-slab-tiles",
    num: "02",
    title: "Porcelain Slab Tiles",
    description: "Aevitas porcelain slabs are crafted for statement applications — countertops, kitchen surfaces, bathroom walls, and architectural cladding. With expansive slab dimensions and a refined surface finish, these tiles bring a luxury material feel with the durability and hygiene benefits of porcelain.",
    features: [
      "Ultra-large formats for seamless countertop and wall applications",
      "Scratch, heat, and stain resistant surfaces",
      "Suitable for book-matching and veining continuity",
      "Available in marble-look, stone-look, and solid finishes"
    ],
    image: "/images/hero/img2.png",
    imageLeft: true,
    href: "/porcelain-slab-tiles"
  }
];

export default function InteractiveBlocks() {
  const containerRef = useRef<HTMLElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [clickedId, setClickedId] = useState<string | null>(null);

  const activeId = clickedId || hoveredId;

  return (
    <section
      ref={containerRef}
      className="w-full bg-[#F3F0EB] py-16 md:py-24 px-4 md:px-12 lg:px-20 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto space-y-8 md:space-y-12">
        {BLOCKS_DATA.map((block) => {
          const isActive = activeId === block.id;

          return (
            <motion.div
              key={block.id}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
              className="interactive-row w-full bg-white/50 backdrop-blur-md border border-[#3D2B1F]/10 rounded-[16px] overflow-hidden transition-all duration-500 shadow-[0_4px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(61,43,31,0.06)]"
              onMouseEnter={() => !clickedId && setHoveredId(block.id)}
              onMouseLeave={() => !clickedId && setHoveredId(null)}
              onClick={() => setClickedId(clickedId === block.id ? null : block.id)}
            >
              <div 
                className="flex flex-col lg:flex-row items-stretch"
                style={{ direction: block.imageLeft ? "rtl" : "ltr" }}
              >
                {/* ── TEXT / CONTENT AREA ── */}
                <motion.div
                  layout
                  transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                  className="flex-1 p-8 md:p-12 lg:p-16 flex flex-col justify-between"
                  style={{ 
                    direction: "ltr",
                    flexGrow: isActive ? 1.6 : 1,
                    flexShrink: 1,
                    flexBasis: 0
                  }}
                >
                  <div className="flex flex-col">
                    {/* Top Row: Number and Discovery Button */}
                    <div className="flex items-center justify-between mb-8">
                      <span className="text-[12px] uppercase tracking-[0.25em] font-bold text-[#A87B5D]">
                        {block.num}
                      </span>

                      
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif italic text-[#3D2B1F] tracking-tight leading-tight mb-8">
                      {block.title}
                    </h3>

                    {/* Expandable Section */}
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#3D2B1F]/10 pt-6 mt-2 space-y-6">
                            {/* Description */}
                            <p className="text-[14px] md:text-[15px] text-[#3D2B1F]/70 leading-relaxed font-serif">
                              {block.description}
                            </p>

                             {/* Key Features */}
                             {block.features.length > 0 && (
                               <div>
                                 <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A87B5D] mb-3">
                                   KEY FEATURES:
                                 </p>
                                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                   {block.features.map((feat, idx) => (
                                     <div key={idx} className="flex items-start gap-2.5">
                                       {/* Custom checkmark circle */}
                                       <div className="w-4 h-4 rounded-full border border-[#A87B5D] flex items-center justify-center text-[#A87B5D] text-[9px] shrink-0 mt-0.5">
                                         ✓
                                       </div>
                                       <span className="text-[12px] text-[#3D2B1F]/80 leading-normal font-serif">
                                         {feat}
                                       </span>
                                     </div>
                                   ))}
                                 </div>
                               </div>
                             )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* CTA link (only visible when expanded) */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.3 }}
                        className="mt-8 pt-4"
                      >
                        <Link
                          href={block.href}
                          className="group inline-flex items-center gap-2 pb-1 border-b border-[#3D2B1F] text-[#3D2B1F] hover:text-orange-600 hover:border-orange-600 transition-all duration-300"
                        >
                          <span className="text-[10px] uppercase tracking-[0.2em] font-bold">
                            View Details
                          </span>
                          <span className="text-[11px] transform group-hover:translate-x-1 transition-transform">→</span>
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* ── IMAGE AREA ── */}
                <motion.div
                  layout
                  transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                  className="relative min-h-[300px] lg:min-h-[480px] w-full overflow-hidden bg-[#EBE7E1] cursor-pointer"
                  style={{ 
                    flexGrow: isActive ? 0.9 : 1,
                    flexShrink: 1,
                    flexBasis: 0
                  }}
                >
                  <Image
                    src={block.image}
                    alt={block.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  {/* Subtle elegant gradient overlay */}
                  <div className="absolute inset-0 bg-[#3D2B1F]/5 mix-blend-multiply pointer-events-none" />
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
