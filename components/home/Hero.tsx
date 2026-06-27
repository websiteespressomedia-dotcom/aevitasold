"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import Link from "next/link";

interface HeroProduct {
  src: string;
  finish: string;
  size: string;
}

export default function Hero({ products = [] }: { products?: HeroProduct[] }) {
  // Ensure we have a reasonable list size for dynamic loop
  let displayList = products.slice(0, 16);
  if (displayList.length > 0 && displayList.length < 8) {
    displayList = [...displayList, ...displayList, ...displayList];
  }

  const galleryImages = displayList.length > 0 ? displayList : [
    { src: "/images/products/1200x1800/Highglossy/CRYSTAL%20GOLD_F3.jpg.jpg", finish: "Highglossy", size: "1200x1800" },
    { src: "/images/products/1200x1800/Liso/CARRARA%20DELCICATO_F1.jpg.jpg", finish: "Liso", size: "1200x1800" },
    { src: "/images/products/1200x1800/Carving/ADLINE%20STATUARIO.jpg", finish: "Carving", size: "1200x1800" },
    { src: "/images/products/1200x1800/Liso%2BCarving/ASH%20FORD%20TUNISIA_F1.jpg.jpg", finish: "Liso+Carving", size: "1200x1800" },
    { src: "/images/products/1200x1800/Glossy/ARCTIC%20ONYX%20F1.jpg.png", finish: "Glossy", size: "1200x1800" },
  ];
  const containerRef = useRef<HTMLDivElement>(null);
  const mainTitleRef = useRef<HTMLDivElement>(null);
  const mainImageRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const placeholderRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    // MOBILE CONFIGURATION
    mm.add("(max-width: 767px)", () => {
      if (!scrollWrapperRef.current) return;

      const wrapper = scrollWrapperRef.current;
      const totalWidth = wrapper.scrollWidth;

      // Create a seamless infinite loop
      const loop = gsap.to(wrapper, {
        x: `-${totalWidth / 2}`,
        duration: 20, // Adjust for speed
        ease: "none",
        repeat: -1,
      });

      return () => loop.kill();
    });

    // DESKTOP CONFIGURATION
    mm.add("(min-width: 768px)", () => {
      if (
        !mainImageRef.current ||
        !placeholderRef.current ||
        !carouselRef.current ||
        !scrollWrapperRef.current
      )
        return;

      let marqueeTween: gsap.core.Tween | null = null;

      const startMarquee = () => {
        if (marqueeTween) return;

        // Hide absolute gliding card and reveal placeholder content inside track
        gsap.to(mainImageRef.current, { opacity: 0, duration: 0.3, pointerEvents: "none" });
        const placeholderImg = placeholderRef.current?.querySelector(".desktop-img-content");
        if (placeholderImg) {
          gsap.to(placeholderImg, { opacity: 1, duration: 0.3 });
        }

        // Start horizontal marquee animation
        const totalWidth = scrollWrapperRef.current!.scrollWidth;
        marqueeTween = gsap.to(scrollWrapperRef.current, {
          x: `-${totalWidth / 2}`,
          duration: 35,
          ease: "none",
          repeat: -1,
          overwrite: "auto",
        });
      };

      const resetMarquee = () => {
        if (marqueeTween) {
          marqueeTween.kill();
          marqueeTween = null;
        }

        // Show absolute gliding card and hide placeholder content inside track
        gsap.to(mainImageRef.current, { opacity: 1, duration: 0.3, pointerEvents: "auto" });
        const placeholderImg = placeholderRef.current?.querySelector(".desktop-img-content");
        if (placeholderImg) {
          gsap.to(placeholderImg, { opacity: 0, duration: 0.3 });
        }

        // Reset track scroll position
        gsap.set(scrollWrapperRef.current, { x: 0 });
      };

      // Add mouse events to slow down marquee on hover for better UX
      const handleMouseEnter = () => {
        if (marqueeTween) {
          gsap.to(marqueeTween, { timeScale: 0.15, duration: 0.8, ease: "power1.out" });
        }
      };
      const handleMouseLeave = () => {
        if (marqueeTween) {
          gsap.to(marqueeTween, { timeScale: 1, duration: 0.8, ease: "power1.out" });
        }
      };

      scrollWrapperRef.current.addEventListener("mouseenter", handleMouseEnter);
      scrollWrapperRef.current.addEventListener("mouseleave", handleMouseLeave);

      // Initial layout settings
      gsap.set(carouselRef.current, { top: "110%", yPercent: 0 });
      gsap.set(mainImageRef.current, {
        top: "75%",
        left: "50%",
        width: 250,
        height: 350,
        rotation: 14,
        xPercent: -50,
      });

      // Temporarily measure target slot coordinates
      gsap.set(carouselRef.current, { top: "50%", yPercent: -50 });
      const slotRect = placeholderRef.current.getBoundingClientRect();
      gsap.set(mainImageRef.current, {
        top: "50%",
        yPercent: -50,
        width: 300,
        height: 400,
        rotation: 0,
      });
      const heroRect = mainImageRef.current.getBoundingClientRect();
      const finalXOffset = slotRect.left - heroRect.left;

      // Reset positions for timeline execution
      gsap.set(carouselRef.current, { top: "110%", yPercent: 0 });
      gsap.set(mainImageRef.current, { top: "75%", rotation: 14 });

      // Create ScrollTrigger Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=150%",
          scrub: 1,
          pin: true,
          onUpdate: (self) => {
            if (self.progress > 0.99) {
              startMarquee();
            } else if (self.progress < 0.95) {
              resetMarquee();
            }
          },
        },
      });

      tl.to(mainTitleRef.current, { y: "-110%", opacity: 0, duration: 2 }, 0)
        .to(carouselRef.current, { top: "50%", yPercent: -50, duration: 2 }, 0)
        .to(
          mainImageRef.current,
          {
            top: "50%",
            yPercent: -50,
            x: finalXOffset,
            width: 300,
            height: 400,
            rotation: 0,
            duration: 2,
          },
          0,
        );

      return () => {
        if (marqueeTween) marqueeTween.kill();
        if (scrollWrapperRef.current) {
          scrollWrapperRef.current.removeEventListener("mouseenter", handleMouseEnter);
          scrollWrapperRef.current.removeEventListener("mouseleave", handleMouseLeave);
        }
      };
    });

    return () => mm.revert();
  }, []);

  return (  
    <section
      ref={containerRef}
      className="hero-section relative w-full h-screen bg-black overflow-hidden flex flex-col justify-center"
    >
      {/* Background Video */}
      <div className="absolute inset-0 z-0 bg-black">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-35 pointer-events-none"
        >
          <source src="/videos/reel1.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* TITLE */}
      <div
        ref={mainTitleRef}
        className="relative z-10 text-center px-4 mb-10 md:mb-20"
      >
        <h1 className="text-[7.2vw] md:text-[5vw] leading-[1.25] md:leading-[1.15] font-serif uppercase text-white tracking-wide max-w-[95%] mx-auto">
          Porcelain <br />
          Floor Tile <br />
          Manufacturer <span className="font-serif italic text-orange-500 lowercase mx-1 md:mx-2 font-normal">&amp;</span> Exporter
        </h1>

      </div>


      {/* CAROUSEL CONTAINER */}
      <div
        ref={carouselRef}
        className="relative md:absolute md:left-0 w-full z-40 overflow-hidden"
      >
        <div
          ref={scrollWrapperRef}
          className="flex items-center gap-4 px-2 w-max md:px-10 md:gap-10"
        >
          {[...galleryImages, ...galleryImages].map((item, i) => {
            const isTarget = i === 2;

            return (
              <div
                key={i}
                ref={isTarget ? placeholderRef : null}
                className="relative shrink-0 w-[45vw] h-[60vw] md:w-[300px] md:h-[400px] rounded-sm shadow-xl block"
              >
                {/* Mobile View Link */}
                <Link 
                  href={`/collections?filter=${encodeURIComponent(item.finish)}&size=${encodeURIComponent(item.size)}#product-listing`} 
                  className="md:hidden block w-full h-full relative cursor-pointer"
                >
                  <Image
                    src={item.src}
                    alt={`${item.finish} ${item.size}`}
                    fill
                    className="object-cover rounded-sm"
                  />
                  <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[9px] uppercase tracking-wider px-2 py-1 rounded">
                    {item.finish} | {item.size}
                  </div>
                </Link>

                {/* Desktop View Cards */}
                <div className="hidden md:block w-full h-full">
                  {!isTarget ? (
                    <Link 
                      href={`/collections?filter=${encodeURIComponent(item.finish)}&size=${encodeURIComponent(item.size)}#product-listing`} 
                      className="block w-full h-full relative cursor-pointer"
                    >
                      <Image
                        src={item.src}
                        alt={`${item.finish} ${item.size}`}
                        fill
                        className="object-cover rounded-sm hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[9px] uppercase tracking-wider px-2 py-1 rounded pointer-events-none">
                        {item.finish} | {item.size}
                      </div>
                    </Link>
                  ) : (
                    // Center gliding placeholder content (initially hidden, fades in once flight completes)
                    <div className="desktop-img-content w-full h-full opacity-0">
                      <Link 
                        href={`/collections?filter=${encodeURIComponent(item.finish)}&size=${encodeURIComponent(item.size)}#product-listing`} 
                        className="block w-full h-full relative cursor-pointer"
                      >
                        <Image
                          src={item.src}
                          alt={`${item.finish} ${item.size}`}
                          fill
                          className="object-cover rounded-sm hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[9px] uppercase tracking-wider px-2 py-1 rounded pointer-events-none">
                          {item.finish} | {item.size}
                        </div>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* DESKTOP ONLY: Gliding main image (Active flight overlay) */}
      <div
        ref={mainImageRef}
        className="hidden md:block absolute z-50 left-1/2 -translate-x-1/2 shadow-2xl"
      >
        <Link 
          href={`/collections?filter=${encodeURIComponent(galleryImages[2].finish)}&size=${encodeURIComponent(galleryImages[2].size)}#product-listing`} 
          className="block w-full h-full relative cursor-pointer group"
        >
          <Image
            src={galleryImages[2].src}
            alt={`${galleryImages[2].finish} ${galleryImages[2].size}`}
            fill
            className="object-cover rounded-sm group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[9px] uppercase tracking-wider px-2 py-1 rounded pointer-events-none">
            {galleryImages[2].finish} | {galleryImages[2].size}
          </div>
        </Link>
      </div>

      {/* Mobile / Interaction Hint */}
      <div className="relative z-10 text-center mt-6 text-[10px] text-white uppercase tracking-widest opacity-50 font-bold">
        Scroll down to reveal • Hover to slow down
      </div>
    </section>
  );
}
