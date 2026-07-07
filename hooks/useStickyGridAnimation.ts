"use client";

/**
 * useStickyGridAnimation.ts
 *
 * Replicates the tympanus StickyGridScroll animation for Aevitas Ceramics:
 *
 * ANIMATION SEQUENCE:
 * 1. On page load: Big full-screen preview image shown (no scroll needed)
 *    → Load-in: image fades in from slightly scaled state
 *
 * 2. As user scrolls (pin phase 1 — first half of scroll distance):
 *    → Full-screen image fades out
 *    → 3 image columns rise from below the viewport at different speeds:
 *        Left col  — slowest  (translateY 100vh → 0)
 *        Centre col— medium   (translateY 120vh → 0, small offset)
 *        Right col — fastest  (translateY  90vh → 0)
 *    → Title overlay fades in when columns start appearing
 *
 * 3. Pin phase 2 — second half of scroll distance:
 *    → Columns continue rising PAST their natural position (negative Y)
 *    → Title stays centred (mix-blend-mode: multiply for magazine feel)
 *    → Subtitle + CTA fade in at bottom
 *
 * All driven by GSAP ScrollTrigger scrub on the outer 350vh wrapper.
 * Lenis smooth scroll is handled globally by SmoothScroll provider.
 */

import { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface StickyGridRefs {
  wrapRef:       RefObject<HTMLDivElement | null>;
  stickyRef:     RefObject<HTMLDivElement | null>;
  fullImgRef:    RefObject<HTMLDivElement | null>;
  gridRef:       RefObject<HTMLDivElement | null>;
  colLRef:       RefObject<HTMLDivElement | null>;
  colCRef:       RefObject<HTMLDivElement | null>;
  colRRef:       RefObject<HTMLDivElement | null>;
  titleRef:      RefObject<HTMLDivElement | null>;
  subtitleRef:   RefObject<HTMLDivElement | null>;
  scrollHintRef: RefObject<HTMLDivElement | null>;
}

export function useStickyGridAnimation(refs: StickyGridRefs) {
  const {
    wrapRef, stickyRef, fullImgRef, gridRef,
    colLRef, colCRef, colRRef,
    titleRef, subtitleRef, scrollHintRef,
  } = refs;

  useGSAP(
    () => {
      // Guard
      if (
        !wrapRef.current || !stickyRef.current || !fullImgRef.current ||
        !gridRef.current || !colLRef.current || !colCRef.current ||
        !colRRef.current || !titleRef.current || !subtitleRef.current
      ) return;

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const ctx = gsap.context(() => {
        const vh = window.innerHeight;

        // ─────────────────────────────────────────────────
        // INITIAL STATES
        // ─────────────────────────────────────────────────
        gsap.set(fullImgRef.current,  { opacity: 0, scale: 1.06 });
        gsap.set(colLRef.current,     { y: vh });
        gsap.set(colCRef.current,     { y: vh * 1.2 });
        gsap.set(colRRef.current,     { y: vh * 0.9 });
        gsap.set(titleRef.current,    { opacity: 0 });
        gsap.set(subtitleRef.current, { opacity: 0, y: 30 });

        // ─────────────────────────────────────────────────
        // LOAD-IN — full image fades in
        // ─────────────────────────────────────────────────
        const loadTl = gsap.timeline({ delay: 0.15 });

        loadTl.to(fullImgRef.current, {
          opacity: 1,
          scale: 1,
          duration: prefersReduced ? 0 : 1.4,
          ease: "power2.out",
        });

        if (scrollHintRef.current) {
          loadTl.fromTo(
            scrollHintRef.current,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
            0.9
          );
        }

        // ─────────────────────────────────────────────────
        // SCROLL TIMELINE
        // Trigger: outer wrapper (350vh)
        // Pin: handled by CSS sticky
        // ─────────────────────────────────────────────────
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: prefersReduced ? 0 : 1.2,
          },
        });

        // ── Phase 1 (0% → 40%): full image fades out, columns rise in ──
        tl.to(fullImgRef.current, {
          opacity: 0,
          scale: 1.03,
          ease: "power1.in",
          duration: 0.3,
        }, 0);

        // Fade out scroll hint with image
        if (scrollHintRef.current) {
          tl.to(scrollHintRef.current, {
            opacity: 0,
            duration: 0.15,
            ease: "none",
          }, 0);
        }

        // Columns rise from below — different speeds = different start Y + duration
        // Left: slowest → starts at vh, ends at 0 at progress=0.55
        tl.to(colLRef.current, {
          y: 0,
          ease: "none",
          duration: 0.55,
        }, 0.08); // slight delay so full image fades first

        // Centre: medium → slightly offset start
        tl.to(colCRef.current, {
          y: 0,
          ease: "none",
          duration: 0.5,
        }, 0.05);

        // Right: fastest → same total but less start Y
        tl.to(colRRef.current, {
          y: 0,
          ease: "none",
          duration: 0.45,
        }, 0.05);

        // Title fades in as columns start rising
        tl.to(titleRef.current, {
          opacity: 1,
          ease: "power1.out",
          duration: 0.25,
        }, 0.15);

        // ── Phase 2 (55% → 100%): columns continue past — move UP ──
        // Left: slowest upward drift
        tl.to(colLRef.current, {
          y: -vh * 0.25,
          ease: "none",
          duration: 0.45,
        }, 0.55);

        // Centre: medium upward drift
        tl.to(colCRef.current, {
          y: -vh * 0.3,
          ease: "none",
          duration: 0.45,
        }, 0.55);

        // Right: fastest upward drift
        tl.to(colRRef.current, {
          y: -vh * 0.38,
          ease: "none",
          duration: 0.45,
        }, 0.55);

        // Subtitle + CTA fades in near end
        tl.to(subtitleRef.current, {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          duration: 0.25,
        }, 0.7);

        // ─────────────────────────────────────────────────
        // Mouse parallax — very subtle on columns
        // ─────────────────────────────────────────────────
        if (!prefersReduced) {
          let raf = 0;
          let mx = 0;

          const onMove = (e: MouseEvent) => {
            mx = (e.clientX / window.innerWidth - 0.5) * 2;
          };

          const tick = () => {
            if (colLRef.current && colRRef.current) {
              const cur = gsap.getProperty(colLRef.current, "x") as number;
              const targetL = mx * -8;
              const targetR = mx * 8;
              gsap.quickSetter(colLRef.current, "x", "px")(
                cur + (targetL - cur) * 0.08
              );
              gsap.quickSetter(colRRef.current, "x", "px")(
                (gsap.getProperty(colRRef.current, "x") as number) +
                  (targetR - (gsap.getProperty(colRRef.current, "x") as number)) * 0.08
              );
            }
            raf = requestAnimationFrame(tick);
          };

          window.addEventListener("mousemove", onMove, { passive: true });
          raf = requestAnimationFrame(tick);

          return () => {
            window.removeEventListener("mousemove", onMove);
            cancelAnimationFrame(raf);
          };
        }
      }, wrapRef);

      return () => ctx.revert();
    },
    { scope: wrapRef }
  );
}
