"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const CARDS = [
  { size: "800x1600",  image: "/images/previews/liso/HONEY_WHITE.jpg.jpg" },
  { size: "800x2400",  image: "/images/previews/carving/ADLINE STATUARIO_EN-CR.jpg.jpg" },
  { size: "1200x1800", image: "/images/previews/Glossy/AMO BIANCO.jpg.jpg" },
  { size: "1200x2400", image: "/images/previews/carving/MOCA RIVER.png.jpg" },
];

// Cards spaced 90° apart: Right=0°, Bottom=90°, Left=180°, Top=270°
const START_ANGLES = [0, 90, 180, 270];

// Bigger card sizes (desktop px)
const CARD_W = [240, 210, 290, 260];
const CARD_H = [460, 610, 435, 540];

// Ease-in-out helper (0→1)
const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

// How close to the true front-center (sinV = 1) a card must be
// before it starts taking over from the text. Lower start = wider "hero" window.
const FRONT_START = 0.7; // sinV threshold where the takeover begins
const FRONT_END   = 1.0; // sinV where takeover is fully complete

export default function TileSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef      = useRef<HTMLDivElement>(null);
  const cardRefs     = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      { isDesktop: "(min-width: 768px)", isMobile: "(max-width: 767px)" },
      (context) => {
        // @ts-expect-error matchMedia conditions
        const { isMobile } = context.conditions;

        const W = window.innerWidth;
        const H = window.innerHeight;

        // Ellipse radii — oval / planet-orbit shape
        const Rx = isMobile ? W * 0.34 : W * 0.40;
        const Ry = isMobile ? H * 0.15 : H * 0.23;

        // Shift the center of the orbit upward
        const yOffset = isMobile ? -H * 0.05 : -H * 0.08;

        gsap.set(textRef.current, { xPercent: -50, yPercent: -50 });

        // ── Helper: get depth-driven visual props ──────────────────────────
        const depthProps = (sinV: number, fade = 1) => {
          const depth      = (sinV + 1) / 2;
          const scale      = 0.5 + depth * 0.7;
          const zIndex     = sinV >= 0 ? 10 : 2;
          const alpha      = (0.2 + depth * 0.8) * fade;
          const brightness = 0.15 + depth * 1.0;
          return { scale, zIndex, alpha, brightness };
        };

        // How "front-and-center" a card is right now (0 = not, 1 = fully hero)
        const frontFactor = (sinV: number) => {
          const t = (sinV - FRONT_START) / (FRONT_END - FRONT_START);
          return Math.min(1, Math.max(0, t));
        };

        // ── Helper: set a card at ellipse position ─────────────────────────
        const setCardOnEllipse = (
          card: HTMLDivElement,
          angleDeg: number,
          fade = 1,
        ) => {
          const rad  = (angleDeg * Math.PI) / 180;
          const x    = Math.cos(rad) * Rx;
          const y    = Math.sin(rad) * Ry + yOffset;
          const sinV = Math.sin(rad);
          const { scale, zIndex, alpha, brightness } = depthProps(sinV, fade);
          const front = frontFactor(sinV);

          gsap.set(card, {
            xPercent: -50, yPercent: -50,
            x, y, scale,
            zIndex: front > 0 ? 20 : zIndex, // pop above text when it's the hero card
            opacity: gsap.utils.interpolate(alpha, 1, front),
            display: "block",
            filter: `brightness(${gsap.utils.interpolate(brightness, 1.15, front).toFixed(2)})`,
          });

          return front;
        };

        // ── Initial state: all cards hidden at bottom-center ───────────────
        cardRefs.current.forEach((card) => {
          if (!card) return;
          gsap.set(card, {
            xPercent: -50, yPercent: -50,
            x: 0, y: H * 0.75,
            scale: 0.3, opacity: 0, zIndex: 2,
            display: "none",
            filter: "brightness(0.2)",
          });
        });

        // ── ScrollTrigger ──────────────────────────────────────────────────
        ScrollTrigger.create({
          trigger: containerRef.current,
          start:   "top top",
          end:     "+=900%",     // 9× viewport — slow, cinematic
          scrub:   1.5,
          pin:     true,
          anticipatePin:       1,
          invalidateOnRefresh: true,

          onUpdate(self) {
            const p = self.progress;

            // ── PHASE 1 (0 → 0.14): Rise from bottom, spread to orbital positions
            if (p <= 0.14) {
              // No hero takeover during entry — keep header text fully visible
              if (textRef.current) gsap.set(textRef.current, { opacity: 1 });

              const t  = p / 0.14;
              const e  = easeInOut(t);

              cardRefs.current.forEach((card, i) => {
                if (!card) return;
                const rad    = (START_ANGLES[i] * Math.PI) / 180;
                const orbX   = Math.cos(rad) * Rx;
                const orbY   = Math.sin(rad) * Ry + yOffset;
                const sinV   = Math.sin(rad);
                const { scale: sOrb, zIndex, brightness } = depthProps(sinV, 1);

                gsap.set(card, {
                  xPercent: -50, yPercent: -50,
                  x:       orbX * e,
                  y:       H * 0.75 + (orbY - H * 0.75) * e,
                  scale:   0.3 + (sOrb - 0.3) * e,
                  zIndex,
                  opacity: e,
                  display: e > 0.05 ? "block" : "none",
                  filter:  `brightness(${(0.2 + brightness * e).toFixed(2)})`,
                });
              });
            }

            // ── PHASE 2 (0.14 → 0.82): Full 360° elliptical orbit
            else if (p <= 0.82) {
              const rotation = ((p - 0.14) / 0.68) * 360;

              // First pass: compute each card's front-ness so we know the max
              const fronts = cardRefs.current.map((_, i) => {
                const angleDeg = START_ANGLES[i] + rotation;
                const rad = (angleDeg * Math.PI) / 180;
                return frontFactor(Math.sin(rad));
              });
              const maxFront = Math.max(0, ...fronts);

              // Second pass: place cards (setCardOnEllipse already applies the
              // per-card hero look based on its own front factor)
              cardRefs.current.forEach((card, i) => {
                if (!card) return;
                setCardOnEllipse(card, START_ANGLES[i] + rotation, 1);
              });

              // Header text fades out as a card takes the front-center spot
              // (video stays visible underneath at all times)
              if (textRef.current) {
                gsap.set(textRef.current, { opacity: 1 - maxFront });
              }
            }

            // ── PHASE 3 (0.82 → 1.0): Sink back to bottom, fade out
            else {
              // Exit phase — bring header text back
              if (textRef.current) gsap.set(textRef.current, { opacity: 1 });

              const t  = (p - 0.82) / 0.18;
              const e  = easeInOut(t);   // 0 → 1

              cardRefs.current.forEach((card, i) => {
                if (!card) return;
                // Cards completed 360° — end angle = START_ANGLES[i] + 360
                const endDeg = START_ANGLES[i] + 360;
                const rad    = (endDeg * Math.PI) / 180;
                const orbX   = Math.cos(rad) * Rx;
                const orbY   = Math.sin(rad) * Ry + yOffset;
                const sinV   = Math.sin(rad);
                const { scale: sOrb, zIndex, brightness } = depthProps(sinV, 1);
                const opacity = 1 - e;

                gsap.set(card, {
                  xPercent: -50, yPercent: -50,
                  x:       orbX  + (0        - orbX)  * e,
                  y:       orbY  + (H * 0.85 - orbY)  * e,
                  scale:   sOrb  + (0.3      - sOrb)  * e,
                  zIndex,
                  opacity: opacity,
                  display: opacity > 0.05 ? "block" : "none",
                  filter:  `brightness(${(brightness * (1 - e * 0.7)).toFixed(2)})`,
                });
              });
            }
          },
        });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative z-0 h-screen w-full bg-black flex items-center justify-center"
    >
      {/* VIDEO — z:5, always visible, cards orbit in front (z:20/10) and behind (z:2) */}
      <div
        className="absolute overflow-hidden rounded-2xl bg-zinc-900 shadow-2xl border border-white/5
                   w-[92vw] h-[52vh] md:w-[46vw] md:h-[62vh]"
        style={{ zIndex: 5 }}
      >
        <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-65">
          <source src="/videos/tile-section-vid.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />
      </div>

      {/* HEADER TEXT — fades out only while a card passes front-and-center over the video */}
      <div
        ref={textRef}
        className="absolute top-1/2 left-1/2 text-center pointer-events-none select-none"
        style={{ zIndex: 12, willChange: "opacity" }}
      >
        <h2 className="text-white text-3xl md:text-6xl font-bold tracking-tighter uppercase italic leading-tight">
          Premium Collections
        </h2>
        <p className="text-white/50 text-[9px] md:text-sm mt-2 font-light tracking-[0.4em] uppercase">
          Crafted for Elegance
        </p>
      </div>

      {/* ORBITING CARDS */}
      {CARDS.map((card, i) => (
        <div
          key={card.size}
          ref={(el) => { cardRefs.current[i] = el; }}
          className="absolute pointer-events-auto"
          style={{
            top:    "50%",
            left:   "50%",
            width:  `${CARD_W[i]}px`,
            height: `${CARD_H[i]}px`,
            willChange: "transform, filter, opacity",
          }}
        >
          <Link
            href={`/collections?size=${card.size}`}
            className="relative flex w-full h-full rounded-2xl overflow-hidden shadow-2xl cursor-pointer block
                       border border-white/10 hover:border-orange-500/60
                       hover:shadow-[0_0_40px_rgba(249,115,22,0.25)]
                       transition-all duration-500 group"
          >
            {/* Full tile image — no dark overlay */}
            <Image
              src={card.image}
              alt={card.size}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 150px, 300px"
            />

            {/* Corner accents */}
            <span className="absolute top-0 left-0  w-4 h-4 border-t-2 border-l-2 border-orange-500 z-10 group-hover:w-5 group-hover:h-5 transition-all duration-300" />
            <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-orange-500 z-10 group-hover:w-5 group-hover:h-5 transition-all duration-300" />
            <span className="absolute bottom-0 left-0  w-4 h-4 border-b-2 border-l-2 border-orange-500 z-10 group-hover:w-5 group-hover:h-5 transition-all duration-300" />
            <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-orange-500 z-10 group-hover:w-5 group-hover:h-5 transition-all duration-300" />

            {/* Centered size — bold italic, no box */}
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none select-none">
              <span
                className="text-[8px] md:text-[11px] tracking-[0.35em] text-orange-400 uppercase font-semibold mb-1"
                style={{ textShadow: "0 2px 12px rgba(0,0,0,0.9)" }}
              >
                Dimensions
              </span>
              <h3
                className="text-lg md:text-3xl lg:text-4xl font-black italic text-white tracking-tighter leading-none"
                style={{ textShadow: "0 4px 24px rgba(0,0,0,0.95), 0 1px 4px rgba(0,0,0,0.8)" }}
              >
                {card.size}
              </h3>
              <span
                className="text-[7px] md:text-[10px] text-orange-400 mt-1 font-bold tracking-[0.4em] uppercase"
                style={{ textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}
              >
                MM
              </span>
            </div>
          </Link>

        </div>
      ))}
    </section>
  );
}