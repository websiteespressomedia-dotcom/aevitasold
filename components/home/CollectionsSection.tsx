"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const SLIDES = [
  {
    title: "ADRIANA CHOCO",
    subtitle: "Contemporary Spaces",
    leftImg: "/images/previews/high_glossy/ADRIANA CHOCO (1347).jpg",
    rightImg: "/images/products/1200x1800/Highglossy/ADRIANA CHOCO (1347) F1 copy.jpg.jpg",
  },
  {
    title: "ALEXA MOON",
    subtitle: "Carving Finish",
    leftImg: "/images/previews/carving/ALEXA MOON_EN.jpg.jpg",
    rightImg: "/images/products/1200x1800/Carving/ALEXA MOON_EN_F1 copy.jpg",
  },
  {
    title: "HONEY WHITE",
    subtitle: "Liso Finish",
    leftImg: "/images/previews/liso/HONEY_WHITE.jpg.jpg",
    rightImg: "/images/products/1200x1800/Liso/HONEY WHITE F1 copy.jpg.jpg",
  },
  {
    title: "CARRARA DELCICATO",
    subtitle: "Liso Finish",
    leftImg: "/images/previews/liso/CARRARA DELCICATO 2K.png.jpg",
    rightImg: "/images/products/1200x1800/Liso/CARRARA DELCICATO_F1.jpg.jpg",
  },
];

export default function Collections() {
  const [index, setIndex] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const leftTrackRef = useRef<HTMLDivElement>(null);
  const rightTrackRef = useRef<HTMLDivElement>(null);
  const textTrackRef = useRef<HTMLDivElement>(null);
  const path1Ref = useRef<SVGTextPathElement>(null);
  const path2Ref = useRef<SVGTextPathElement>(null);

  const isAnimating = useRef(false);
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const totalSlides = SLIDES.length;
  const paddedSlides = [SLIDES[totalSlides - 1], ...SLIDES, SLIDES[0]];

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      // Set initial track positions
      gsap.set(
        [leftTrackRef.current, rightTrackRef.current, textTrackRef.current],
        { xPercent: -100 },
      );

      const mm = gsap.matchMedia();

      mm.add("(min-width: 0px)", () => {
        // Rotating SVG Text Animation
        gsap.to([path1Ref.current, path2Ref.current], {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
          attr: { startOffset: (i) => (i === 0 ? "100%" : "0%") },
          ease: "none",
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  const changeSlide = useCallback(
    (direction: number) => {
      if (!leftTrackRef.current || !textTrackRef.current || isAnimating.current)
        return;
      isAnimating.current = true;

      const targetIndex = index + direction;
      const currentIndex = index;

      if (activeTimelineRef.current) {
        activeTimelineRef.current.kill();
      }

      const tl = gsap.timeline({
        onComplete: () => {
          if (!leftTrackRef.current || !rightTrackRef.current || !textTrackRef.current) {
            isAnimating.current = false;
            return;
          }
          // HANDLE THE INFINITE JUMP
          if (targetIndex === totalSlides + 1) {
            gsap.set(
              [
                leftTrackRef.current,
                rightTrackRef.current,
                textTrackRef.current,
              ],
              { xPercent: -100 },
            );
            setIndex(1);
          } else if (targetIndex === 0) {
            gsap.set(
              [
                leftTrackRef.current,
                rightTrackRef.current,
                textTrackRef.current,
              ],
              { xPercent: -100 * totalSlides },
            );
            setIndex(totalSlides);
          } else {
            setIndex(targetIndex);
          }
          isAnimating.current = false;
        },
      });

      activeTimelineRef.current = tl;

      const slides = textTrackRef.current.querySelectorAll(".w-full");
      const currentSlide = slides[currentIndex];
      const targetSlide = slides[targetIndex];

      if (!currentSlide || !targetSlide) {
        isAnimating.current = false;
        return;
      }

      const currentChars = currentSlide.querySelectorAll(".char");
      const currentWrappers = currentSlide.querySelectorAll(".char-wrapper");
      const targetChars = targetSlide.querySelectorAll(".char");
      const targetWrappers = targetSlide.querySelectorAll(".char-wrapper");

      // --- CRITICAL ADDITION: RESET ALL OTHER SLIDES ---
      // This ensures no slide is stuck in "disappeared" state
      slides.forEach((slide, i) => {
        if (i !== currentIndex && i !== targetIndex) {
          gsap.set(slide.querySelectorAll(".char"), {
            yPercent: 0,
            rotationY: 0,
            opacity: 1,
          });
          gsap.set(slide.querySelectorAll(".char-wrapper"), {
            paddingLeft: "0.05em",
            paddingRight: "0.05em",
          });
        }
      });

      slides.forEach((slide) => {
        const chars = slide.querySelectorAll(".char");
        // If it's not the slide we are moving to, reset it completely
        if (slide !== slides[targetIndex]) {
          gsap.set(chars, {
            clearProps: "all", // Remove all GSAP-injected styles
          });
        }
      });

      tl.add("start")
        // 1. OUTGOING: Current slide letters spin and fall down
        .to(
          currentChars,
          {
            rotationY: 180,
            y: 120,
            opacity: 0,
            x: (i) => {
              // Dynamic Spacing: Letters move left/right from the center
              const mid = currentChars.length / 2;
              return (i - mid) * 40;
            },
            stagger: {
              each: 0.03,
              from: "center", // Animation starts from the middle out
            },
            duration: 1.2,
            ease: "power4.in",
          },
          "start",
        )
        .to(
          currentWrappers,
          {
            paddingLeft: "0.05em",
            paddingRight: "0.05em",
            duration: 0.6,
            ease: "power2.in",
          },
          "start",
        )

        // 2. MOVE: Main track movement
        .to(
          [leftTrackRef.current, rightTrackRef.current, textTrackRef.current],
          {
            xPercent: -100 * targetIndex,
            duration: 1.3,
            ease: "power1.out",
          },
          "start+=1.4",
        )

        // 3. INCOMING: Force-reset target then animate in
        .set(targetChars, { y: 120, rotationY: 180, opacity: 0 }, "start+=1.4")
        .set(
          targetWrappers,
          { paddingLeft: "0.05em", paddingRight: "0.05em" },
          "start+=1.4",
        )
        .fromTo(
          targetChars,
          {
            y: 120,
            opacity: 0,
            rotationY: -180,
            filter: "blur(8px)",
            x: (i) => (i - targetChars.length / 2) * 60,
          },
          {
            y: 0,
            x: 0, // Returns to normal spacing
            rotationY: 0,
            opacity: 1,
            filter: "blur(0px)",
            stagger: { each: 0.03, from: "edges" },
            duration: 1.2,
            ease: "power4.out", // Subtle bounce as letters settle
            onComplete: () => {
              gsap.set(targetChars, {
                clearProps: "transform,filter,opacity",
              });
            },
          },
          "start+=2.2",
        );
    },
    [index, totalSlides],
  );

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => changeSlide(1), 6000);
  }, [changeSlide]);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (activeTimelineRef.current) {
        activeTimelineRef.current.kill();
      }
    };
  }, [startTimer]);

  const handleNext = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    changeSlide(1);
    startTimer();
  };

  const handlePrev = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    changeSlide(-1);
    startTimer();
  };

  const textContent =
    "/ \u00A0\u00A0 Contemporary Aesthetic Of Spaces \u00A0\u00A0";

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[#F3F0EB] overflow-hidden min-h-screen py-20"
    >
      {/* Responsive Title */}
      <div className="px-6 md:p-10 md:pt-20 mb-10 md:mb-0">
        <h1 className="text-5xl md:text-8xl text-black font-serif italic uppercase tracking-tight leading-[0.9]">
          View <br /> Collections
        </h1>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center relative min-h-[80vh] md:h-screen overflow-hidden gap-10 md:gap-0">
        {/* LEFT WINDOW (SQUARE) */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-full flex items-center justify-center relative z-10 px-6 md:px-0">
          <div className="relative w-full md:w-[90%] aspect-square overflow-hidden rounded-sm bg-white">
            <div ref={leftTrackRef} className="flex h-full">
              {paddedSlides.map((slide, i) => (
                <div key={i} className="relative w-full h-full shrink-0">
                  <Image
                    src={slide.leftImg}
                    alt=""
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="absolute inset-0 bg-black/10 pointer-events-none" />

            {/* Slide Text Overlay */}
            <div className="relative bottom-1/3 left-0 md:bottom-1/2 md:left-0 w-full overflow-visible z-20">
              <div ref={textTrackRef} className="flex text-white">
                {paddedSlides.map((slide, i) => (
                  <div key={i} className="w-full shrink-0 flex items-center justify-center text-center">
                    <h2 className="min-h-[2.5em] text-2xl md:text-6xl font-serif uppercase flex justify-center items-center px-4 leading-tight">
                      {slide.title.split("").map((char, charIdx) => (
                        <span
                          key={charIdx}
                          className="char-wrapper inline-flex px-[0.05em] overflow-visible"
                          style={{ perspective: "1000px" }}
                        >
                          <span
                            className="char inline-block translate-y-0 opacity-100 will-change-transform"
                            style={{ backfaceVisibility: "hidden" }}
                          >
                            {char === " " ? "\u00A0" : char}
                          </span>
                        </span>
                      ))}
                    </h2>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Navigation Controls: Positioned at the bottom for Mobile */}
        <div className="md:hidden mt-0 md:mt-0 md:absolute md:top-1/2 w-full flex justify-between px-10 md:-translate-y-1/2 z-50 pointer-events-none">
          <button
            onClick={handlePrev}
            className="pointer-events-auto text-[11px] md:text-[11px] text-black uppercase font-bold tracking-[0.2em] border-b border-black pb-1 hover:opacity-50"
          >
            Prev
          </button>
          <button
            onClick={handleNext}
            className="pointer-events-auto text-[11px] md:text-[11px] text-black uppercase font-bold tracking-[0.2em] border-b border-black pb-1 hover:opacity-50"
          >
            Next
          </button>
        </div>
        {/* RIGHT OVAL WINDOW AREA */}
        <div className="w-full md:w-1/2 h-[60vh] md:h-full flex flex-col items-center justify-center p-6 md:p-12 relative">
          {/* THE SYNC CONTAINER: Responsive Sizing */}
          <div className="relative w-[70vw] h-[90vw] md:w-[320px] md:h-[430px]">
            {/* The Image (Middle Layer) */}
            <div className="relative w-full h-full rounded-[140px/180px] md:rounded-[160px/220px] overflow-hidden shadow-2xl z-20 bg-white">
              <div ref={rightTrackRef} className="flex h-full">
                {paddedSlides.map((slide, i) => (
                  <div key={i} className="relative w-full h-full shrink-0">
                    <Image
                      src={slide.rightImg}
                      alt=""
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* THE SVG (Rotating Text) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180%] h-[140%] md:w-[180%] md:h-[140%] pointer-events-none z-10">
              <svg
                className="w-full h-full overflow-visible"
                viewBox="0 0 500 500"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <path
                    id="globalOvalPath"
                    d="M401.5 243.67C401.5 300.363 383.902 351.672 355.472 388.796C327.043 425.92 287.804 448.839 244.5 448.839C201.196 448.839 161.957 425.92 133.528 388.796C105.098 351.672 87.5 300.363 87.5 243.67C87.5 186.976 105.098 135.667 133.528 98.5432C161.957 61.4195 201.196 38.5 244.5 38.5C287.804 38.5 327.043 61.4195 355.472 98.5432C383.902 135.667 401.5 186.976 401.5 243.67Z"
                    fill="none"
                  />
                </defs>
                <text className="text-[17px] md:text-[17px] uppercase tracking-[0.25em] fill-black/40 font-medium">
                  <textPath
                    ref={path1Ref}
                    href="#globalOvalPath"
                    startOffset="0%"
                  >
                    {textContent} {textContent}
                  </textPath>
                  <textPath
                    ref={path2Ref}
                    href="#globalOvalPath"
                    startOffset="-100%"
                  >
                    {textContent} {textContent}
                  </textPath>
                </text>
              </svg>
            </div>
          </div>

          <button
            onClick={handlePrev}
            className="hidden md:flex absolute left-10 top-1/2 -translate-y-1/2 z-[100] group cursor-pointer text-[14px] text-black uppercase font-bold tracking-[0.2em] pb-1 overflow-hidden"
          >
            <div className="relative flex flex-col h-[1.2em] overflow-hidden">
              <span className="inline-block transition-transform duration-500 ease-in-out group-hover:-translate-y-full">
                Prev
              </span>
              <span className="absolute top-full left-0 inline-block transition-transform duration-500 ease-in-out group-hover:-translate-y-full">
                Prev
              </span>
            </div>
          </button>
          
          <button
            onClick={handleNext}
            className="hidden md:flex absolute right-10 top-1/2 -translate-y-1/2 z-[100] group cursor-pointer text-[14px] text-black uppercase font-bold tracking-[0.2em] pb-1 overflow-hidden"
          >
            <div className="relative flex flex-col h-[1.2em] overflow-hidden">
              <span className="inline-block transition-transform duration-500 ease-in-out group-hover:-translate-y-full">
                Next
              </span>
              <span className="absolute top-full left-0 inline-block transition-transform duration-500 ease-in-out group-hover:-translate-y-full">
                Next
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
