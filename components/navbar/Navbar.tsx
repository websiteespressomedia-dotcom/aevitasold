"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { MdOutlineEmail } from "react-icons/md";

const navLinks = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about-aevitas-ceramics" },
  { title: "Collections", href: "/porcelain-floor-tiles" },
  { title: "Catalogue", href: "/tile-catalogue" },
  { title: "Contact", href: "/contact" },
];

const socialLinks = [
  { name: "WA", icon: <FaWhatsapp size={18} />, href: "https://wa.me/918758117559" },
  { name: "FB", icon: <FaFacebookF size={18} />, href: "https://www.facebook.com" },
  { name: "IG", icon: <FaInstagram size={18} />, href: "https://www.instagram.com" },
  { name: "LI", icon: <FaLinkedinIn size={18} />, href: "https://www.linkedin.com" },
  { name: "EMAIL", icon: <MdOutlineEmail size={20} />, href: "mailto:website.espressomedia@gmail.com" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [footerInView, setFooterInView] = useState(false); 
  const pathname = usePathname();

  const isDarkPage = 
    pathname === "/tile-catalogue" || 
    pathname === "/contact" || 
    pathname.startsWith("/porcelain-floor-tiles") || 
    pathname.startsWith("/large-format-porcelain-tiles") || 
    pathname.startsWith("/porcelain-slab-tiles") || 
    pathname === "/about-aevitas-ceramics";
  const showWhiteLogo = (isDarkPage || isOpen) && !footerInView;
  const isCollectionsPage = 
    pathname.startsWith("/porcelain-floor-tiles") || 
    pathname.startsWith("/large-format-porcelain-tiles") || 
    pathname.startsWith("/porcelain-slab-tiles");

  useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      // This will now only be true when the top of the footer 
      // hits the top area of the viewport
      setFooterInView(entry.isIntersecting);
    },
    {
      /* rootMargin: [top, right, bottom, left]
         -100% bottom margin means the "trigger zone" is reduced to a 
         thin line at the very top of the browser window.
      */
      rootMargin: "0px 0px -90% 0px",
      threshold: 0,
    }
  );

  const footer = document.getElementById("main-footer");
  if (footer) observer.observe(footer);

  return () => {
    if (footer) observer.unobserve(footer);
  };
}, [pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-[999]">
        <nav
          className={`flex items-center justify-between px-6 md:px-10 py-4 md:py-6 transition-colors duration-500 ${
            isOpen || footerInView ? "text-black" : "text-orange-500"
          }`}
        >
          {/* BACKGROUND BLUR OVERLAY */}
          <div
            className="absolute inset-0 h-24 md:h-32 pointer-events-none transition-all duration-500"
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              backdropFilter: "blur(8px) saturate(150%)",
              WebkitBackdropFilter: "blur(8px) saturate(150%)",
              maskImage: "linear-gradient(to bottom, black 0%, black 40%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 40%, transparent 100%)",
            }}
          />

          {/* LEFT SOCIAL LINKS (Desktop Only) */}
          <div className="hidden md:flex relative gap-6 text-[12px] font-black tracking-[0.1em] z-10">
            {socialLinks.map((l) => (
              <a key={l.name} href={l.href} target={l.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" className={`hover:opacity-50 transition-opacity flex items-center justify-center ${footerInView ? "opacity-0" : "opacity-100"}`}>
                {l.icon}
              </a>
            ))}
          </div>

          {/* CENTER LOGO */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <Link
              href="/"
              id="nav-logo"
              className={`relative block transition-opacity duration-500 ${
                 isCollectionsPage ? "opacity-0 pointer-events-none" : "opacity-100" 
              }`}
              onClick={() => setIsOpen(false)}
            >
              {/* Responsive Logo Container: Smaller on mobile (110px), larger on desktop (150px) */}
              <div className="relative w-[110px] h-[40px] md:w-[150px] md:h-[50px]">
                <Image
                  src="/images/logo/Aevitas_Logo_W.png"
                  alt="Aevitas White"
                  fill
                  className={`object-contain transition-opacity duration-500 ${showWhiteLogo  ? "opacity-100" : "opacity-0"}`}
                  priority
                />
                <Image
                  src="/images/logo/Aevitas_Logo_B.png"
                  alt="Aevitas Black"
                  fill
                  className={`object-contain transition-opacity duration-500 ${footerInView || showWhiteLogo ? "opacity-0" : "opacity-100"}`}
                  priority
                />
              </div>
            </Link>
          </div>

          {/* HAMBURGER BUTTON (Right side) */}
          <div className="flex-1 flex justify-end z-[1001]">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex flex-col gap-1.5 z-[1001] outline-none relative"
            aria-label="Toggle Menu"
          >
            <motion.span
              animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }}
              className={`w-7 md:w-8 h-[2px] ${isOpen  ? "bg-white" : "bg-orange-500"}`}
            />
            <motion.span
              animate={{ opacity: isOpen ? 0 : 1 }}
              className={`w-7 md:w-8 h-[2px] ${isOpen  ? "bg-white" : "bg-orange-500"}`}
            />
            <motion.span
              animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }}
              className={`w-7 md:w-8 h-[2px] ${isOpen  ? "bg-white" : "bg-orange-500"}`}
            />
          </button>
          </div>
        </nav>
      </header>

      {/* FULL SCREEN MENU */}
      <AnimatePresence mode="wait">
  {isOpen && (
    <motion.div
      key="navigation-menu-overlay"
      initial={{ clipPath: "circle(0% at 95% 5%)" }}
      animate={{ clipPath: "circle(150% at 95% 5%)" }}
      exit={{ clipPath: "circle(0% at 95% 5%)" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      // CHANGED: Darker background overlay
      className="fixed inset-0 bg-black/60 backdrop-blur-lg z-[990] flex flex-col justify-center px-6 md:px-20 text-white"
    >
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center w-full max-w-[1400px] mx-auto gap-12 md:gap-0">
        
        {/* LEFT SIDE: Slogan & Clock (Hidden on very small mobile if needed) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="hidden md:flex flex-col justify-between h-[30vh] border-l border-white/10 pl-8"
        >
          <div className="max-w-[200px]">
            <p className="text-xs md:text-sm uppercase tracking-[0.2em] leading-relaxed font-light text-white/60">
              Curating <br /> 
              <span className="text-white font-bold italic">Modern Perspectives</span> <br /> 
              in Architectural <br /> Design.
            </p>
          </div>
        
        </motion.div>

        {/* RIGHT SIDE: Navigation Links */}
        <div className="flex flex-col gap-2 md:gap-4 text-right">
          <p className="text-[10px] uppercase tracking-[0.4em] mb-4 opacity-30">Menu</p>
          {navLinks.map((link, i) => (
            <div key={link.title} className="overflow-hidden">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.1 + 0.2, // Offset start
                  ease: [0.76, 0, 0.24, 1],
                }}
              >
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`group relative text-[14vw] md:text-[5vw] leading-[1] font-bold uppercase transition-all
                    ${pathname === link.href ? "text-orange-500" : "text-white hover:text-orange-500"}
                  `}
                >
                  <span className="relative z-10">{link.title}</span>
                  {/* Subtle hover strike-through or dot could go here */}
                </Link>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER AREA INSIDE MENU */}
      <div className="absolute bottom-10 left-6 md:left-20 right-6 md:right-20 flex justify-between items-end">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex gap-6"
        >
           {socialLinks.map((l) => (
            <a key={l.name} href={l.href} target={l.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" className="text-white hover:text-orange-500 transition-colors flex items-center justify-center">
              {l.icon}
            </a>
           ))}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-white/30 text-[9px] md:text-[10px] font-medium uppercase tracking-[0.3em]"
        >
          Aevitas &copy; 2026
        </motion.div>
      </div>
    </motion.div>
  )}
</AnimatePresence>
    </>
  );
}