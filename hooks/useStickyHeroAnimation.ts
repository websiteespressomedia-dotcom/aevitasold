"use client";

/**
 * useStickyHeroAnimation.ts
 *
 * GSAP + ScrollTrigger animation hook for the Aevitas Ceramics StickyHero.
 *
 * ANIMATION PHILOSOPHY (inspired by tympanus StickyGridScroll):
 *  • Hero section is PINNED for ~200vh of scroll distance.
 *  • Left column moves UP (slow) as scroll progresses.
 *  • Right column moves DOWN (fast) as scroll progresses.
 *  • Centre headline + subtitle reveal on load with split stagger.
 *  • Featured centre image fades IN on load, fades OUT near end of pin.
 *  • Subtle mouse parallax on image columns.
 *  • Full cleanup on unmount.
 */

import { RefObject, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

interface StickyHeroRefs {
  outerRef: RefObject<HTMLDivElement | null>;
  stickyRef: RefObject<HTMLDivElement | null>;
  leftColRef: RefObject<HTMLDivElement | null>;
  rightColRef: RefObject<HTMLDivElement | null>;
  headlineRef: RefObject<HTMLDivElement | null>;
  subtitleRef: RefObject<HTMLDivElement | null>;
  ctaRef: RefObject<HTMLDivElement | null>;
  featuredRef: RefObject<HTMLDivElement | null>;
}

export function useStickyHeroAnimation(refs: StickyHeroRefs) {
  const {
    outerRef,
    stickyRef,
    leftColRef,
    rightColRef,
    headlineRef,
    subtitleRef,
    ctaRef,
    featuredRef,
  } = refs;

  useGSAP(
    () => {
      // ── Respect prefers-reduced-motion ────────────────────────────
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (
        !outerRef.current ||
        !stickyRef.current ||
        !leftColRef.current ||
        !rightColRef.current ||
        !headlineRef.current ||
        !subtitleRef.current ||
        !ctaRef.current ||
        !featuredRef.current
      )
        return;

      const ctx = gsap.context(() => {
        // ── 1. LOAD-IN TIMELINE ───────────────────────────────────────
        const loadTl = gsap.timeline({ delay: 0.2 });

        // Featured background image reveal
        loadTl.fromTo(
          featuredRef.current,
          { opacity: 0, scale: 1.08 },
          {
            opacity: 1,
            scale: 1,
            duration: prefersReduced ? 0 : 1.6,
            ease: "power2.out",
          },
          0
        );

        // Headline: split into lines then stagger up
        let headlineSplit: SplitType | null = null;
        const headlineEl = headlineRef.current?.querySelector("h1");
        if (headlineEl && !prefersReduced) {
          headlineSplit = new SplitType(headlineEl, { types: "lines" });
          gsap.set(headlineSplit.lines, { yPercent: 110, opacity: 0 });
          loadTl.to(
            headlineSplit.lines!,
            {
              yPercent: 0,
              opacity: 1,
              duration: 1.1,
              stagger: 0.12,
              ease: "power3.out",
            },
            0.3
          );
        } else if (headlineEl) {
          gsap.set(headlineEl, { opacity: 1 });
        }

        // Subtitle lines stagger up
        let subtitleSplit: SplitType | null = null;
        const subtitleEl = subtitleRef.current?.querySelector("p");
        if (subtitleEl && !prefersReduced) {
          subtitleSplit = new SplitType(subtitleEl, { types: "lines" });
          gsap.set(subtitleSplit.lines, { yPercent: 100, opacity: 0 });
          loadTl.to(
            subtitleSplit.lines!,
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.55
          );
        }

        // Eyebrow
        const eyebrow = document.getElementById("hero-eyebrow");
        if (eyebrow) {
          gsap.set(eyebrow, { opacity: 0, y: 12 });
          loadTl.to(
            eyebrow,
            { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
            0.2
          );
        }

        // CTA buttons
        loadTl.fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
          0.8
        );

        // Left & right columns: stagger cards in from below
        const leftCards = gsap.utils.toArray<HTMLElement>(
          leftColRef.current!.querySelectorAll("a")
        );
        const rightCards = gsap.utils.toArray<HTMLElement>(
          rightColRef.current!.querySelectorAll("a")
        );

        if (!prefersReduced) {
          gsap.set([...leftCards, ...rightCards], {
            opacity: 0,
            y: 60,
            scale: 1.05,
          });
          loadTl.to(
            leftCards,
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1.0,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.4
          );
          loadTl.to(
            rightCards,
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1.0,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.55
          );
        }

        // ── 2. SCROLL TIMELINE (pinned) ───────────────────────────────
        // The outer div is 300vh. We pin the sticky viewport and drive
        // the image column parallax via scrub.
        const mm = gsap.matchMedia();

        mm.add("(min-width: 768px)", () => {
          const scrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: outerRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 1.4,
              pin: false, // sticky is handled by CSS `position: sticky`
            },
          });

          // Left column moves UP (slow) — negative translateY
          scrollTl.to(
            leftColRef.current,
            {
              y: "-35%",
              ease: "none",
              duration: 1,
            },
            0
          );

          // Right column moves DOWN (fast) — positive translateY
          scrollTl.to(
            rightColRef.current,
            {
              y: "35%",
              ease: "none",
              duration: 1,
            },
            0
          );

          // Featured image scale + fade out near end
          scrollTl.to(
            featuredRef.current,
            {
              opacity: 0,
              scale: 1.06,
              ease: "power1.in",
              duration: 0.5,
            },
            0.6
          );

          // Headline content shifts slightly upward with scroll
          scrollTl.to(
            headlineRef.current,
            {
              y: "-8%",
              ease: "none",
              duration: 1,
            },
            0
          );

          return () => {
            ScrollTrigger.getAll().forEach((t) => t.kill());
          };
        });

        // ── 3. MOUSE PARALLAX ──────────────────────────────────────────
        if (!prefersReduced) {
          let mouseX = 0;
          let mouseY = 0;
          let raf = 0;

          const onMouseMove = (e: MouseEvent) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 2; // -1 → +1
            mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
          };

          const tick = () => {
            if (leftColRef.current && rightColRef.current) {
              // Left column nudges in the opposite direction of the mouse
              gsap.quickSetter(leftColRef.current, "x", "px")(mouseX * -10);
              gsap.quickSetter(rightColRef.current, "x", "px")(mouseX * 10);
            }
            raf = requestAnimationFrame(tick);
          };

          window.addEventListener("mousemove", onMouseMove, { passive: true });
          raf = requestAnimationFrame(tick);

          // Cleanup mouse parallax
          return () => {
            window.removeEventListener("mousemove", onMouseMove);
            cancelAnimationFrame(raf);
            headlineSplit?.revert();
            subtitleSplit?.revert();
            mm.revert();
          };
        }

        return () => {
          headlineSplit?.revert();
          subtitleSplit?.revert();
          mm.revert();
        };
      }, outerRef);

      return () => ctx.revert();
    },
    { scope: outerRef }
  );
}
