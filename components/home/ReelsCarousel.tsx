"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import gsap from "gsap";

const REELS_DATA = [
  {
    title: "Reel 1",
    instagramLink: "https://www.instagram.com/reel/DVyHzTzk_rE/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    videoSrc: "/videos/reel1.mp4"
  },
  {
    title: "Reel 2",
    instagramLink: "https://www.instagram.com/reel/DVyLUz3kwO2/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    videoSrc: "/videos/reel2.mp4"
  },
  {
    title: "Reel 3",
    instagramLink: "https://www.instagram.com/reel/DVyLUz3kwO2/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    videoSrc: "/videos/reel3.mp4"
  },
  {
    title: "Reel 4",
    instagramLink: "https://www.instagram.com/reel/DZsAkMvDHvd/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    videoSrc: "/videos/reel4.mp4"
  },
  {
    title: "Reel 5",
    instagramLink: "https://www.instagram.com/reel/DZbohI-E5gD/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    videoSrc: "/videos/reel5.mp4"
  },
  {
    title: "Reel 6",
    instagramLink: "https://www.instagram.com/reel/DZborLqlCiZ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    videoSrc: "/videos/reel6.mp4"
  }
];

interface ReelRow {
  title: string;
  instagramLink: string;
  videoSrc: string;
}

export default function InstagramCarousel() {
  const originalLength = REELS_DATA.length;
  const [reels] = useState<ReelRow[]>([...REELS_DATA, ...REELS_DATA, ...REELS_DATA]);
  const [currentIndex, setCurrentIndex] = useState(originalLength);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);

  // Set initial position without animation on mount
  useEffect(() => {
    if (!trackRef.current || !cardRef.current) return;
    const cardWidth = cardRef.current.offsetWidth;
    const gap = window.innerWidth < 768 ? 24 : 40; 
    gsap.set(trackRef.current, { x: -(originalLength * (cardWidth + gap)) });
  }, [originalLength]);

  const slide = useCallback((direction: number) => {
    if (!trackRef.current || !cardRef.current || reels.length === 0 || isAnimating.current) return;
    isAnimating.current = true;

    const cardWidth = cardRef.current.offsetWidth;
    const gap = window.innerWidth < 768 ? 24 : 40; 
    const newIndex = currentIndex + direction;
    
    setCurrentIndex(newIndex);
    
    gsap.to(trackRef.current, { 
      x: -(newIndex * (cardWidth + gap)), 
      duration: 0.8, 
      ease: "expo.out",
      onComplete: () => {
        isAnimating.current = false;
        let resetIndex = newIndex;
        
        // If we scroll past the middle clone set (forward)
        if (newIndex >= originalLength * 2) {
          resetIndex = newIndex - originalLength;
        } 
        // If we scroll past the middle clone set (backward)
        else if (newIndex <= originalLength - 1) {
          resetIndex = newIndex + originalLength;
        }

        // Seamlessly jump to the identical slide in the middle set
        if (resetIndex !== newIndex) {
          setCurrentIndex(resetIndex);
          gsap.set(trackRef.current, { x: -(resetIndex * (cardWidth + gap)) });
        }
      }
    });
  }, [currentIndex, originalLength, reels.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      slide(1);
    }, 3000);
    return () => clearInterval(timer);
  }, [slide]);

  return (
    <section className="w-full bg-[#F3F0EB] py-20 md:py-40 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <h2 className="text-4xl md:text-6xl font-serif italic text-[#3D2B1F]">Latest Stories</h2>
          <div className="flex gap-4">
            <button onClick={() => { slide(-1); }} className="w-10 h-10 border text-black border-black/30 rounded-full hover:bg-black/5 transition-colors">←</button>
            <button onClick={() => { slide(1); }} className="w-10 h-10 border text-black border-black/30 rounded-full hover:bg-black/5 transition-colors">→</button>
          </div>
        </div>

        <div className="relative">
          <div ref={trackRef} className="flex gap-6 md:gap-10 will-change-transform">
            {reels.map((reel, i) => (
              <div key={i} ref={i === 0 ? cardRef : null} className="shrink-0 flex flex-col gap-4">
                <ReelCard reel={reel} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Subcomponent to optimize video memory & load time
function ReelCard({ reel }: { reel: ReelRow }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isHovered) {
      video.play().catch(() => {});
    } else {
      video.pause();
      video.currentTime = 0; // Reset to start
    }
  }, [isHovered]);

  return (
    <div 
      className="video-card-root w-[75vw] md:w-[320px] h-[500px] md:h-[580px] bg-black shadow-xl relative overflow-hidden rounded-2xl group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <video
        ref={videoRef}
        src={reel.videoSrc}
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      
      {/* Subtle Dark Gradient Overlay at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/80 to-transparent pointer-events-none z-10"></div>
      
      {/* Play Icon Indicator overlay (hidden when playing) */}
      <div className={`absolute inset-0 flex items-center justify-center bg-black/10 z-20 pointer-events-none transition-opacity duration-300 ${isHovered ? 'opacity-0' : 'opacity-100'}`}>
        <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/25 shadow-lg">
          <svg className="w-6 h-6 text-white translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>

      {/* Instagram Logo and 'Reel' Text */}
      <div className="absolute bottom-5 left-5 z-20 flex items-center gap-2 text-white/90">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
        <span className="text-[15px] font-medium tracking-wide">Reel</span>
      </div>

      {/* Link to Instagram */}
      <a href={reel.instagramLink} target="_blank" rel="noreferrer" className="absolute inset-0 z-30 block"></a>
    </div>
  );
}