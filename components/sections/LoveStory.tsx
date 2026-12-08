"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ScrollReveal from "../ui/ScrollReveal";
import { WEDDING_DATA } from "../../utils/weddingData";

export default function LoveStory() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [lineHeight, setLineHeight] = useState(0);
  const [activeDots, setActiveDots] = useState<boolean[]>(
    WEDDING_DATA.loveStory.map(() => false)
  );

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const focusPoint = window.innerHeight * 0.58;
      const progressPx = Math.max(0, Math.min(rect.height, focusPoint - rect.top));
      setLineHeight(progressPx);

      const nextDots = dotRefs.current.map((dot) => {
        if (!dot) return false;
        const dotRect = dot.getBoundingClientRect();
        return dotRect.top <= focusPoint;
      });
      setActiveDots(nextDots);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const resizeObserver = new ResizeObserver(onScroll);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <section className="px-6 py-16 border-t border-[#cbb89d]/45 relative">
      {/* Section Header */}
      <ScrollReveal direction="up" className="text-center mb-10">
        <p className="text-[10px] uppercase tracking-[0.32em] text-[#8a7259]">
          Our Journey
        </p>
        <h2 className="font-cinzel text-[24px] tracking-[0.16em] text-[#5d4735] mt-1">
          OUR LOVE STORY
        </h2>
        <div className="w-16 h-[1px] bg-[#b89352]/65 mx-auto mt-3" />
      </ScrollReveal>

      {/* Scroll-Driven Glowing Antique Gold Timeline */}
      <div ref={containerRef} className="relative pl-7">
        {/* Static Track */}
        <div className="absolute left-[9px] top-2 bottom-2 w-[2px] bg-[#c9b392]/45 rounded-full" />

        {/* Dynamic Glowing Gold Line */}
        <div
          className="absolute left-[9px] top-2 w-[2px] bg-gradient-to-b from-[#b89352] via-[#cfa862] to-[#765d45] rounded-full shadow-[0_0_10px_rgba(184,147,82,0.7)]"
          style={{ height: `${Math.max(0, lineHeight - 8)}px` }}
        >
          {/* Traveling Glowing Orb */}
          {lineHeight > 12 && (
            <span className="absolute -bottom-1.5 -left-[4px] w-[10px] h-[10px] rounded-full bg-[#b89352] shadow-[0_0_10px_rgba(184,147,82,0.9)]">
              <span className="absolute inset-0 rounded-full bg-[#d7be89] animate-ping opacity-75" />
            </span>
          )}
        </div>

        {/* 4 Chapters */}
        <div className="flex flex-col gap-10">
          {WEDDING_DATA.loveStory.map((story, idx) => (
            <ScrollReveal key={story.year + story.title} direction="up" delay={idx * 70}>
              <div className="relative">
                {/* Milestone Dot */}
                <div
                  ref={(el) => {
                    dotRefs.current[idx] = el;
                  }}
                  className={`absolute -left-[26px] top-1.5 w-3.5 h-3.5 rounded-full border-2 transition-all duration-500 ${
                    activeDots[idx]
                      ? "bg-[#765d45] border-[#d7be89] shadow-[0_0_10px_rgba(184,147,82,0.75)] scale-110"
                      : "bg-[#f7f3e8] border-[#c2aa89]"
                  }`}
                />

                {/* Vintage Editorial Story Card */}
                <div className="rounded-2xl bg-[#fcf9f2]/92 border border-[#decfae]/80 p-4 shadow-[0_8px_24px_rgba(75,57,42,0.07)]">
                  <span className="inline-block px-3 py-0.5 rounded-full bg-[#efe6d6] border border-[#d6c2a1] text-[10px] font-semibold tracking-[0.2em] text-[#765d45]">
                    {story.year}
                  </span>
                  <h3 className="font-cormorant font-semibold text-[26px] leading-snug text-[#5d4735] mt-2">
                    {story.title}
                  </h3>
                  <p className="font-montserrat text-[12px] leading-relaxed text-[#6b5744] mt-1.5 mb-4">
                    {story.description}
                  </p>

                  {/* 4:3 Vintage Film Photograph */}
                  <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-[#d6c2a1]/70 bg-[#e8dfd0]">
                    <Image
                      src={story.image}
                      alt={`${story.year} — ${story.title}`}
                      fill
                      sizes="(max-width: 430px) 84vw, 340px"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
