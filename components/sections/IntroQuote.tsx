"use client";

import ScrollReveal from "../ui/ScrollReveal";
import { BaroqueOvalFrame, FloralSprayDivider } from "../ui/VintageOrnaments";
import { WEDDING_DATA } from "../../utils/weddingData";

interface IntroQuoteProps {
  toggleMusic: () => void;
  isPlayingMusic: boolean;
}

export default function IntroQuote({
  toggleMusic,
  isPlayingMusic,
}: IntroQuoteProps) {
  return (
    <>
      {/* Sticky Floating Audio Button (Warm Taupe-Brown Circle matching Vintage Cream PDF) */}
      <div className="sticky top-4 z-40 self-end mr-4 -mb-12 pointer-events-none">
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={isPlayingMusic ? "Jeda musik latar" : "Putar musik latar"}
          className="pointer-events-auto w-10 h-10 rounded-full bg-[#765d45]/92 hover:bg-[#5e4834] text-[#fbf8f2] border border-[#e3cfa9]/60 shadow-[0_6px_18px_rgba(75,57,42,0.28)] backdrop-blur-sm flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
        >
          {isPlayingMusic ? (
            <svg
              className="w-4 h-4 animate-spin [animation-duration:6s]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"
              />
            </svg>
          ) : (
            <svg
              className="w-4 h-4 opacity-85"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Main Intro & Quote Section (Matching Vintage Cream Page 2) */}
      <section className="min-h-dvh flex flex-col justify-between px-5 pt-10 pb-10 text-center relative">
        {/* Soft Warm Arch Panel */}
        <div className="flex-1 flex flex-col justify-between rounded-t-[200px] bg-[#f4eee4]/82 border border-[#decfae]/55 px-6 pt-12 pb-8 shadow-[0_12px_36px_rgba(75,57,42,0.06)]">
          {/* Top Subtle Header */}
          <ScrollReveal direction="down" className="flex flex-col items-center">
            <p className="text-[10px] uppercase tracking-[0.34em] text-[#8a7259]">
              The Wedding Of
            </p>
            <h2 className="font-alex-brush text-[38px] leading-tight text-[#5d4735] mt-1">
              {WEDDING_DATA.coupleShort}
            </h2>
            <p className="font-cinzel text-[11px] tracking-[0.28em] text-[#7c654d] mt-1">
              {WEDDING_DATA.shortDate}
            </p>
          </ScrollReveal>

          {/* Center Ornate Baroque Mirror Frame + Floral Bouquet */}
          <ScrollReveal direction="zoom" delay={120} className="my-6">
            <BaroqueOvalFrame
              src="/aset_gambar/quote-arch.webp"
              alt={`Momen ${WEDDING_DATA.coupleShort}`}
              withFloralCluster
              priority
              sizeClass="w-[218px] h-[278px]"
            />
          </ScrollReveal>

          {/* Q.S. Ar-Rum : 21 Verse */}
          <ScrollReveal direction="up" delay={200} className="mt-2">
            <blockquote className="font-cormorant italic text-[16.5px] leading-[1.68] text-[#4b392a] px-1">
              &ldquo;{WEDDING_DATA.quote.text}&rdquo;
            </blockquote>
            <p className="font-cormorant font-semibold text-base tracking-wide text-[#5d4735] mt-4">
              {WEDDING_DATA.quote.source}
            </p>
            <FloralSprayDivider className="mt-5 mb-2" />
          </ScrollReveal>

          {/* Subtle Scroll Indicator */}
          <div className="flex flex-col items-center gap-1 pt-2 opacity-70">
            <span className="text-[9px] uppercase tracking-[0.3em] text-[#7c654d]">
              Scroll Down
            </span>
            <svg
              className="w-4 h-4 text-[#765d45] animate-bounce"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.6}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </section>
    </>
  );
}
