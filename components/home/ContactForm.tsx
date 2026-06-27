"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function ContactSection() {
  const [role, setRole] = useState("buyer");
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        y: 80,
        opacity: 0,
        duration: 1.5,
        stagger: 0.15,
        ease: "power4.out",
      });

      gsap.from(".form-container", {
        y: 50,
        opacity: 0,
        duration: 1.2,
        delay: 0.5,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-[#F3F0EB] py-20 md:py-32 px-4 md:px-20 overflow-hidden flex flex-col items-center"
    >
      {/* 1. THE HERO HEADING */}
      <div className="relative mb-16 md:mb-[8vw] z-0 text-center pointer-events-none select-none">
        <h1 className="flex flex-col font-serif italic text-[#3D2B1F] leading-[0.85] md:leading-none tracking-[-0.05em] opacity-80">
          <span className="hero-line text-[14vw] md:text-[8vw] uppercase">Find New</span>
          <span className="hero-line text-[16vw] md:text-[12vw] uppercase -mt-[1vw] md:-mt-[2vw] ml-[2vw] md:ml-[4vw]">Creations</span>
          <span className="hero-line text-[14vw] md:text-[8vw] uppercase -mt-[1vw] md:-mt-[2vw]">For Your</span>
          <span className="hero-line text-[16vw] md:text-[12vw] uppercase -mt-[1vw] md:-mt-[2vw] mr-[3vw] md:mr-[6vw]">Space</span>
        </h1>
        
        {/* Responsive Response Time Note */}
        <div className="hero-line mt-8 md:absolute md:-bottom-12 md:right-[-10%] text-center md:text-left">
           <p className="text-[9px] md:text-[11px] uppercase tracking-[0.2em] font-bold text-[#3D2B1F] mb-1">
             If you have any questions send us a message
           </p>
           <p className="text-xs md:text-base font-serif italic text-[#3D2B1F]/60 flex items-center justify-center md:justify-start gap-2">
             <span className="w-1 h-1 bg-[#3D2B1F]/40 rounded-full" />
             Avg. response 12 hours
           </p>
        </div>
      </div>

      {/* 2. THE CONTACT FORM BOX */}
      <div className="form-container relative z-10 max-w-[1200px] w-full bg-white/90 backdrop-blur-sm p-8 md:p-20 shadow-2xl border border-black/5">
        <form className="space-y-10 md:space-y-16">
          <div className="text-xl md:text-3xl font-serif leading-[2.2] md:leading-[1.8] text-[#3D2B1F]">
            <span className="inline-block whitespace-nowrap">Hello! My name is </span>
            <input
              type="text"
              placeholder="type..."
              className="border-b border-black/20 bg-transparent focus:outline-none focus:border-[#3D2B1F] w-full md:w-64 placeholder:opacity-30 placeholder:italic transition-all px-2 mb-2 md:mb-0"
            />
            <span className="inline-block whitespace-nowrap">, this is my email </span>
            <input
              type="email"
              placeholder="type..."
              className="border-b border-black/20 bg-transparent focus:outline-none focus:border-[#3D2B1F] w-full md:w-80 placeholder:opacity-30 placeholder:italic transition-all px-2 mb-2 md:mb-0"
            />
            <br className="hidden lg:block" />
            <span className="inline-block whitespace-nowrap">and my phone number </span>
            <input
              type="tel"
              placeholder="type..."
              className="border-b border-black/20 bg-transparent focus:outline-none focus:border-[#3D2B1F] w-full md:w-64 placeholder:opacity-30 placeholder:italic transition-all px-2"
            />

            <div className="flex flex-wrap items-center gap-x-6 md:gap-x-8 gap-y-2 mt-4 md:mt-8">
              <span className="text-lg md:text-2xl">i&apos;m the </span>
              {["buyer", "designer", "artist"].map((item) => (
                <label key={item} className="flex items-center gap-2 md:gap-3 cursor-pointer group">
                  <div className="relative w-3.5 h-3.5 md:w-4 md:h-4 rounded-full border border-black/30 flex items-center justify-center">
                    {role === item && <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#3D2B1F]" />}
                    <input type="radio" className="hidden" checked={role === item} onChange={() => setRole(item)} />
                  </div>
                  <span className={`text-xl md:text-3xl transition-all ${role === item ? "opacity-100 italic" : "opacity-20 group-hover:opacity-50"}`}>
                    {item}
                  </span>
                </label>
              ))}
            </div>

            <div className="mt-4 md:mt-8">
              <span>i&apos;m looking for </span>
              <input
                type="text"
                placeholder="type..."
                className="border-b border-black/20 bg-transparent focus:outline-none focus:border-[#3D2B1F] w-full placeholder:opacity-30 placeholder:italic transition-all px-2"
              />
            </div>
          </div>

          {/* Footer of Form */}
          <div className="mt-16 md:mt-24 flex flex-col md:flex-row justify-between items-center md:items-end gap-12 md:gap-16">
            <div className="w-full md:max-w-xs text-center md:text-left">
              <p className="text-[9px] md:text-[10px] text-black/50 leading-loose mb-8 uppercase tracking-widest font-bold">
                By clicking the button, you agree to discover market 
                <a href="#" className="underline ml-1 hover:text-black">Terms of Use</a> and 
                <a href="#" className="underline ml-1 hover:text-black">Privacy Policy</a>.
              </p>
              <button type="submit" className="w-full md:w-auto group relative bg-[#4A3B31] text-white px-12 py-5 text-[10px] uppercase tracking-[0.3em] font-bold overflow-hidden transition-all">
                <span className="relative z-10">Submit Message</span>
                <div className="absolute inset-0 bg-[#3D2B1F] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </div>

            {/* Contact Details */}
            <div className="w-full md:w-auto flex flex-col sm:flex-row md:flex-col justify-between md:text-right gap-8 border-t md:border-t-0 border-black/10 pt-8 md:pt-0">
              <div>
                <p className="text-[9px] uppercase tracking-[0.4em] text-black/30 font-bold mb-2">Phone</p>
                <p className="text-lg md:text-xl text-[#3D2B1F] font-serif italic">+91 8758117559</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-[0.4em] text-black/30 font-bold mb-2">E-mail</p>
                <p className="text-lg md:text-xl text-[#3D2B1F] font-serif italic underline underline-offset-4">website.espressomedia@gmail.com
</p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}