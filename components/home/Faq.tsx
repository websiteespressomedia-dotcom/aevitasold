"use client";

import { useState, useRef } from "react";
import gsap from "gsap";

const FAQ_DATA = [
  { id: "01.", q: "WHAT IS THE PAYMENT PROCESS?", a: "Our process is secure and transparent. Once you select your piece, you can pay via credit card, bank transfer, or crypto. We hold the funds in escrow until the artwork is dispatched." },
  { id: "02.", q: "GUARANTEED REFUNDS, NO MATTER WHAT?", a: "We offer a 14-day 'no questions asked' return policy. If the piece doesn't fit your space as imagined, we will arrange a collection and full refund." },
  { id: "03.", q: "WHAT ARE MY PAYMENT OPTIONS?", a: "We accept all major credit cards (Visa, Mastercard, Amex), Apple Pay, and wire transfers for high-value acquisitions." },
  { id: "04.", q: "HOW DOES DELIVERY WORK? HOW LONG?", a: "Artworks are crated within 3-5 business days. Domestic shipping takes 2-4 days, while international transit typically takes 7-10 business days." },
  { id: "05.", q: "CAN I SWAP THE ARTWORK?", a: "Yes, we offer an exchange program for collectors. If you'd like to trade a piece from your collection for a new arrival, contact our curation team." },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState("Buyers");
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  const openFAQ = (index: number) => {
    if (openIndex !== null && openIndex !== index) {
      const prevIndex = openIndex;
      if (contentRefs.current[prevIndex]) {
        gsap.to(contentRefs.current[prevIndex], {
          height: 0,
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut",
          overwrite: "auto"
        });
      }
    }
    if (contentRefs.current[index]) {
      gsap.to(contentRefs.current[index], {
        height: "auto",
        opacity: 1,
        duration: 0.6,
        ease: "expo.inOut",
        overwrite: "auto"
      });
    }
    setOpenIndex(index);
  };

  const closeFAQ = (index: number) => {
    if (contentRefs.current[index]) {
      gsap.to(contentRefs.current[index], {
        height: 0,
        opacity: 0,
        duration: 0.4,
        ease: "power2.inOut",
        overwrite: "auto"
      });
    }
    setOpenIndex((prev) => (prev === index ? null : prev));
  };

  const toggleFAQ = (index: number) => {
    if (openIndex === index) {
      closeFAQ(index);
    } else {
      openFAQ(index);
    }
  };

  return (
    <section className="w-full bg-[#F3F0EB] py-16 md:py-24 px-6 md:px-16 min-h-screen flex flex-col justify-center">
      <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
        
        {/* LEFT SIDE */}
        <div className="flex flex-col justify-between">
          <div>
            {/* Adjusted leading and font sizes for mobile */}
            <h2 className="text-[14vw] sm:text-[10vw] lg:text-[5.5vw] leading-[0.85] lg:leading-[0.95] font-serif uppercase text-[#3D2B1F] tracking-tighter">
              Frequently <br /> 
              Asked <br /> 
              <span className="inline-block ml-[8%] lg:ml-[15%]">Questions</span>
            </h2>
          </div>

          <div className="mt-12 lg:mt-0 border-l border-black/20 pl-6 lg:pl-8 py-2">
            <p className="text-[12px] lg:text-[13px] font-light text-black/60 italic mb-6 max-w-[240px] leading-relaxed">
              Didn&apos;t find the answer to your question? Send it to us by email.
            </p>
            <button className="bg-[#3D2B1F] text-[#F3F0EB] text-[9px] lg:text-[10px] uppercase tracking-[0.25em] px-8 lg:px-10 py-4 hover:bg-black transition-all duration-300">
              Contact Us
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col mt-10 lg:mt-0">
          {/* Tab Switcher - Responsive font sizes */}
          <div className="flex gap-6 lg:gap-10 mb-8 lg:mb-14">
            {["Buyers", "Artists"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-2xl lg:text-4xl font-serif transition-all duration-700 ${
                  activeTab === tab ? "text-[#3D2B1F] italic translate-x-1 lg:translate-x-2" : "text-black/15 scale-95"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="border-t border-black/10">
            {FAQ_DATA.map((item, i) => (
              <div
                key={i}
                className="border-b border-black/10"
                onMouseEnter={() => openFAQ(i)}
                onMouseLeave={() => closeFAQ(i)}
              >
                <button
                  onClick={() => toggleFAQ(i)}
                  className="w-full py-6 lg:py-8 flex items-center text-left group"
                >
                  {/* ID hidden on very small screens or smaller margin */}
                  <span className="text-[9px] lg:text-[10px] font-bold mr-6 lg:mr-12 opacity-40 group-hover:opacity-100 transition-opacity">
                    {item.id}
                  </span>
                  <span className="text-[13px] md:text-[16px] font-bold uppercase tracking-[0.12em] lg:tracking-[0.18em] text-[#3D2B1F] grow pr-4">
                    {item.q}
                  </span>
                  
                  {/* Custom Plus/Minus Icon */}
                  <div className="relative w-3 h-3 lg:w-4 lg:h-4 flex items-center justify-center shrink-0">
                    <div className="absolute w-full h-[1.5px] bg-black" />
                    <div className={`absolute w-[1.5px] h-full bg-black transition-transform duration-500 ${openIndex === i ? "rotate-90 opacity-0" : ""}`} />
                  </div>
                </button>

                <div
                  ref={(el) => { contentRefs.current[i] = el; }}
                  className="h-0 opacity-0 overflow-hidden"
                >
                  {/* Reduced left padding on mobile (pl-9 instead of pl-20) */}
                  <div className="pb-8 pl-[38px] lg:pl-20 pr-4 lg:pr-10 text-black/70 text-[14px] lg:text-[15px] leading-relaxed max-w-xl font-light">
                    {item.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}