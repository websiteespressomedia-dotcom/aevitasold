"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";

const FOOTER_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about-aevitas-ceramics" },
  { name: "Collection", href: "/porcelain-floor-tiles" },
  { name: "Catalogue", href: "/tile-catalogue" },
  { name: "Contact", href: "/contact" },
];

const LEGAL_LINKS = [
  { name: "Privacy Policy", href: "#" },
  { name: "Terms of Service", href: "#" },
];

const SOCIALS = [
  { name: "Whatsapp", href: "https://wa.me/918758117559" },
  { name: "Facebook", href: "https://www.facebook.com" },
  { name: "Linkedin", href: "https://www.linkedin.com" },
  { name: "Instagram", href: "https://www.instagram.com" },
  { name: "Email", href: "mailto:website.espressomedia@gmail.com" },
];

export default function Footer() {
  const [time, setTime] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      });
      setTime(formatted);
      setMounted(true);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer id="main-footer" className="relative w-full bg-white text-black font-sans border-t border-black/10">
      <div className="flex flex-col">
        
        {/* TOP SECTION: BRANDING & CLOCK */}
        <div className="px-6 md:px-10 py-10 flex flex-col lg:flex-row justify-between lg:items-center border-b border-black/10 gap-10">
          <div className="w-full lg:w-2/3">
            <div className="relative">
              <div className="w-full max-w-[600px] mb-6">
                <Image 
                  src="/images/logo/Aevitas_Logo_B.png" 
                  alt="Logo" 
                  width={800} 
                  height={200} 
                  className="w-full h-auto object-contain" 
                  priority={true} 
                />
              </div>
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-serif font-normal text-zinc-600 tracking-normal leading-tight">
                — Tiles and Slab Manufacturer
              </h2>
            </div>
          </div>

          <div className="flex flex-col items-start lg:items-end text-left lg:text-right">
            <div className="flex items-center lg:justify-end gap-2 mb-2">
              <div className="w-2.5 h-2.5 border-[3px] rounded-full border-orange-600 animate-pulse" />
              <p className="text-lg md:text-xl lg:text-2xl font-medium leading-snug">
                Based in Morbi <br className="hidden md:block" />
              </p>
            </div>
            <p className="text-4xl md:text-5xl font-medium tracking-tighter tabular-nums">
              {mounted ? time : "00:00:00"}
            </p>
            <p className="text-[12px] text-zinc-400 mt-1 uppercase tracking-widest">
              ⊕ Timezone (IST - GMT+5:30)
            </p>
          </div>
        </div>

        {/* NAVIGATION & NEWSLETTER ROW */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-black/10">
          {/* Main Links */}
          <div className="col-span-1 md:col-span-2 p-6 md:p-10 border-b md:border-b-0 md:border-r border-black/10 grid grid-cols-2 gap-8">
            <div className="flex flex-col gap-4">
              <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-2">Explore</p>
              {FOOTER_LINKS.map((link) => (
                <Link key={link.name} href={link.href} className="group text-xl md:text-2xl font-medium hover:text-orange-600 transition-colors">
                  {link.name}
                  <div className="w-0 group-hover:w-6 h-px bg-orange-600 transition-all duration-300 mt-1" />
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-2">Legal</p>
              {LEGAL_LINKS.map((link) => (
                <Link key={link.name} href={link.href} className="group text-xl md:text-2xl font-medium hover:text-orange-600 transition-colors">
                  {link.name}
                  <div className="w-0 group-hover:w-6 h-px bg-orange-600 transition-all duration-300 mt-1" />
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div className="col-span-1 p-6 md:p-10 border-b md:border-b-0 md:border-r border-black/10 flex flex-col justify-center">
            <h3 className="text-2xl md:text-3xl font-semibold mb-4">Connect us now:</h3>
            <a 
              href="tel:+918758117559" 
              className="text-xl md:text-2xl font-bold text-orange-600 hover:opacity-85 transition-opacity duration-300"
            >
              +91 8758117559
            </a>
          </div>

          {/* Social Links Section */}
          <div className="grid grid-cols-1">
            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="flex justify-between items-center p-6 border-b border-black/10 last:border-0 hover:bg-zinc-50 transition-colors text-lg font-medium group"
              >
                {social.name}
                <span className="text-orange-600 transition-transform group-hover:translate-x-1">▶</span>
              </a>
            ))}
          </div>
        </div>

        {/* BOTTOM COMPANY INFO ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <div className="p-6 md:p-10 border-b sm:border-b-0 sm:border-r border-black/10 flex flex-col justify-between min-h-[180px]">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-zinc-400 mb-4">Offline</p>
              <p className="text-sm leading-relaxed">
                <span className="font-bold text-orange-600">Aevitas Ceramics</span> <br />
                Morbi, 363641 Gujarat 
              </p>
            </div>
            <h4 className="text-3xl md:text-4xl font-bold tracking-tighter mt-6 leading-none whitespace-nowrap">
              (91) 8758117559
            </h4>
          </div>

          <div className="p-6 md:p-10 border-b sm:border-b-0 lg:border-r border-black/10 flex items-center">
            <p className="text-xs md:text-sm text-zinc-500 leading-relaxed">
              Aevitas Ceramics is a trusted porcelain tile exporter from India — supplying high-performance porcelain floor tiles, large format tiles, and slab solutions to importers, distributors, and project suppliers across global markets.
            </p>
          </div>

          <div className="p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-black/10 flex flex-col justify-center gap-4">
            <p className="text-xs text-zinc-500">© 2025 Aevitas Ceramics — All rights reserved.</p>
            <div className="flex items-center gap-2">
              <div className="w-6 h-4 border border-black rounded-full flex items-center justify-center text-[8px] font-black">
                Ω
              </div>
              <p className="text-[10px] font-bold uppercase tracking-tighter">designed by the Espresso Media</p>
            </div>
          </div>

          <div className="p-10 flex items-center justify-center">
             <div className="flex flex-col gap-1.5 items-center">
                <div className="flex gap-1.5">
                   <div className="w-2.5 h-2.5 bg-transparent" />
                   <div className="w-2.5 h-2.5 bg-orange-600" />
                   <div className="w-2.5 h-2.5 bg-transparent" />
                </div>
                <div className="flex gap-1.5">
                   <div className="w-2.5 h-2.5 bg-orange-600" />
                   <div className="w-2.5 h-2.5 bg-orange-600" />
                   <div className="w-2.5 h-2.5 bg-orange-600" />
                </div>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
}