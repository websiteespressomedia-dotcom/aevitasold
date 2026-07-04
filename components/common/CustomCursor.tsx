"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // Only activate on true mouse/pointer devices
    const isTouchOnly =
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (isTouchOnly) {
      cursor.style.display = "none";
      return;
    }

    // Show cursor and hide native cursor via injected style
    cursor.style.display = "block";

    const style = document.createElement("style");
    style.id = "hide-native-cursor";
    style.innerHTML = `* { cursor: none !important; }`;
    document.head.appendChild(style);

    // Center and position cursor on the pointer
    gsap.set(cursor, { xPercent: -50, yPercent: -50, x: -100, y: -100 });

    const onMouseMove = (e: MouseEvent) => {
      // Check if cursor is inside a [data-no-cursor] zone
      const noCursorZone = (e.target as Element)?.closest("[data-no-cursor]");

      if (noCursorZone) {
        // Hide orange dot only — keep native cursor hidden so only View circle shows
        gsap.to(cursor, { opacity: 0, scale: 0, duration: 0.15, overwrite: "auto" });
        // Ensure native cursor stays hidden inside the zone
        if (!document.getElementById("hide-native-cursor")) {
          const s = document.createElement("style");
          s.id = "hide-native-cursor";
          s.innerHTML = `* { cursor: none !important; }`;
          document.head.appendChild(s);
        }
      } else {
        // Show orange cursor outside no-cursor zones
        if (!document.getElementById("hide-native-cursor")) {
          const s = document.createElement("style");
          s.id = "hide-native-cursor";
          s.innerHTML = `* { cursor: none !important; }`;
          document.head.appendChild(s);
        }
        gsap.to(cursor, {
          x: e.clientX,
          y: e.clientY,
          opacity: 1,
          scale: 1,
          duration: 0.08,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };

    const onMouseEnterInteractive = () => {
      gsap.to(cursor, {
        scale: 2.2,
        backgroundColor: "#f97316",
        opacity: 0.85,
        duration: 0.2,
        ease: "power2.out",
      });
    };

    const onMouseLeaveInteractive = () => {
      gsap.to(cursor, {
        scale: 1.0,
        backgroundColor: "#ea580c",
        opacity: 1,
        duration: 0.2,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", onMouseMove);

    const attachListeners = () => {
      document
        .querySelectorAll(
          'a, button, [role="button"], input, select, textarea, .cursor-pointer'
        )
        .forEach((el) => {
          // Don't attach scale-up on interactive elements inside no-cursor zones
          if (!el.closest("[data-no-cursor]")) {
            el.addEventListener("mouseenter", onMouseEnterInteractive);
            el.addEventListener("mouseleave", onMouseLeaveInteractive);
          }
        });
    };

    attachListeners();

    const observer = new MutationObserver(attachListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      observer.disconnect();
      document.getElementById("hide-native-cursor")?.remove();
    };
  }, []);


  return (
    <div
      ref={cursorRef}
      style={{
        display: "none",
        position: "fixed",
        top: 0,
        left: 0,
        width: "14px",
        height: "14px",
        borderRadius: "50%",
        backgroundColor: "#ea580c",
        pointerEvents: "none",
        userSelect: "none",
        zIndex: 999999,
        boxShadow: "0 0 10px rgba(234, 88, 12, 0.7)",
        willChange: "transform",
      }}
    />
  );
}
