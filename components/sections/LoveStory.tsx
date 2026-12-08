"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ScrollReveal from "../ui/ScrollReveal";
import {
  PhotoAlbumCorners,
  VintageFleuronDivider,
  VintagePostmark,
} from "../ui/VintageOrnaments";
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
    <section className="px-5 py-16 border-t border-double border-[#bda37c]/70 relative">
      {/* Scrapbook Header */}
      <ScrollReveal direction="up" className="text-center mb-10">
        <p className="font-cinzel text-[9.5px] uppercase tracking-[0.3em] text-[#7b312b]">
          Catatan Perjalanan
        </p>
        <h2 className="font-cinzel text-[24px] tracking-[0.16em] text-[#3a281a] mt-1">
          KISAH CINTA KAMI
        </h2>
        <VintageFleuronDivider className="mt-4" />
      </ScrollReveal>

      {/* Scroll-Driven Fountain-Pen Brass & Sepia Timeline */}
      <div ref={containerRef} className="relative pl-7">
        {/* Static Vintage Ink Track */}
        <div className="absolute left-[9px] top-2 bottom-2 w-[2px] bg-[#bfa57d]/55" />

        {/* Dynamic Glowing Antique Brass & Burgundy Progress Line */}
        <div
          className="absolute left-[9px] top-2 w-[2px] bg-gradient-to-b from-[#9e7840] via-[#b88642] to-[#7b312b] shadow-[0_0_10px_rgba(158,120,64,0.75)]"
          style={{ height: `${Math.max(0, lineHeight - 8)}px` }}
        >
          {lineHeight > 12 && (
            <span className="absolute -bottom-1.5 -left-[4px] w-[10px] h-[10px] rounded-full bg-[#7b312b] border border-[#e7cfa0] shadow-[0_0_10px_rgba(123,49,43,0.8)]">
              <span className="absolute inset-0 rounded-full bg-[#c9a76a] animate-ping opacity-75" />
            </span>
          )}
        </div>

        {/* 4 Vintage Scrapbook Chapters */}
        <div className="flex flex-col gap-10">
          {WEDDING_DATA.loveStory.map((story, idx) => {
            const tiltClass = idx % 2 === 0 ? "-rotate-[0.7deg]" : "rotate-[0.7deg]";
            return (
              <ScrollReveal key={story.year + story.title} direction="up" delay={idx * 70}>
                <div className="relative">
                  {/* Active Brass Milestone Pin */}
                  <div
                    ref={(el) => {
                      dotRefs.current[idx] = el;
                    }}
                    className={`absolute -left-[26px] top-3 w-3.5 h-3.5 rounded-full border-2 transition-all duration-500 ${
                      activeDots[idx]
                        ? "bg-[#7b312b] border-[#d9bc86] shadow-[0_0_10px_rgba(158,120,64,0.85)] scale-110"
                        : "bg-[#efe6d5] border-[#9e7840]"
                    }`}
                  />

                  {/* Scrapbook Parchment Entry */}
                  <div
                    className={`relative vintage-cardstock border border-[#bfa57d] p-4 transition-transform duration-500 hover:rotate-0 ${tiltClass}`}
                  >
                    {/* Top-right Vintage Rubber Postmark Stamp */}
                    <div className="absolute -top-3 -right-2 z-20">
                      <VintagePostmark year={story.year} subtitle={story.chapter} />
                    </div>

                    <p className="font-cinzel text-[9.5px] tracking-[0.24em] uppercase text-[#7b312b]">
                      {story.chapter} &bull; {story.year}
                    </p>
                    <h3 className="font-cormorant font-bold text-[25px] leading-snug text-[#3a281a] mt-1 pr-12">
                      {story.title}
                    </h3>
                    <p className="font-cormorant italic text-[15px] leading-relaxed text-[#553e2b] mt-1.5 mb-4">
                      {story.description}
                    </p>

                    {/* Vintage Mounted Photograph with Album Corners */}
                    <div className="relative p-1.5 bg-[#f8f3e8] border border-[#c7ae85]">
                      <PhotoAlbumCorners color="#543b27" />
                      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#ddd0b8]">
                        <Image
                          src={story.image}
                          alt={`${story.year} — ${story.title}`}
                          fill
                          sizes="(max-width: 430px) 84vw, 340px"
                          className="object-cover vintage-photo-tone transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(46,29,15,0.28)] pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
