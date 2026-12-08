"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  VictorianCorners,
  VintageFleuronDivider,
  VintagePostageStamp,
} from "../ui/VintageOrnaments";
import { WEDDING_DATA } from "../../utils/weddingData";

interface IntroQuoteProps {
  toggleMusic: () => void;
  isPlayingMusic: boolean;
}

export default function IntroQuote({
  toggleMusic,
  isPlayingMusic,
}: IntroQuoteProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const photoWrapRef = useRef<HTMLDivElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const revealedCaptionRef = useRef<HTMLDivElement | null>(null);

  const quoteText = WEDDING_DATA.quote.text;
  const firstLetter = quoteText.charAt(0);
  const restOfQuote = quoteText.slice(1);

  useEffect(() => {
    let rafId = 0;

    const applyParallax = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      const raw = scrollable > 0 ? -rect.top / scrollable : 0;
      const p = Math.max(0, Math.min(1, raw));

      // Phase 1 (0 -> 0.72): Quote card glides downward & unveils the full couple photo
      const revealPhase = Math.min(1, p / 0.72);
      const easedReveal = 1 - Math.pow(1 - revealPhase, 2.2);

      // Phase 2 (0.64 -> 0.92): Subtle bottom caption fades in while full photo is held
      const captionPhase = Math.max(0, Math.min(1, (p - 0.64) / 0.26));

      // 1. Photo parallax zoom-out & gentle vertical drift
      if (photoWrapRef.current) {
        const scale = 1.12 - p * 0.12;
        const translateY = -12 + p * 24;
        photoWrapRef.current.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
      }

      // 2. Bottom parchment mist clears away so the couple's full portrait shines brightly
      if (veilRef.current) {
        veilRef.current.style.opacity = String(Math.max(0, 1 - easedReveal * 1.15));
      }

      // 3. Top couple title subtly floats upward with parallax
      if (headerRef.current) {
        headerRef.current.style.transform = `translate3d(0, ${-easedReveal * 14}px, 0)`;
      }

      // 4. Illuminated Q.S. Ar-Rum card glides smoothly downward out of frame
      if (cardRef.current) {
        const cardY = easedReveal * 118;
        const cardOpacity = Math.max(0, 1 - revealPhase * 1.25);
        cardRef.current.style.transform = `translate3d(0, ${cardY}%, 0)`;
        cardRef.current.style.opacity = String(cardOpacity);
        cardRef.current.style.pointerEvents = cardOpacity < 0.1 ? "none" : "auto";
      }

      // 5. Minimalist film caption appears once the couple is fully revealed
      if (revealedCaptionRef.current) {
        const captionY = (1 - captionPhase) * 16;
        revealedCaptionRef.current.style.opacity = String(captionPhase);
        revealedCaptionRef.current.style.transform = `translate3d(0, ${captionY}px, 0)`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(applyParallax);
    };

    applyParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      {/* Sticky Antique Vinyl Record / Gramophone Music Button */}
      <div className="sticky top-4 z-40 self-end mr-4 -mb-12 pointer-events-none">
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={isPlayingMusic ? "Jeda musik latar" : "Putar musik latar"}
          className="pointer-events-auto relative w-11 h-11 rounded-full bg-[#2a1d15] hover:bg-[#3a281a] text-[#f5e7ce] border-2 border-[#c9a76a]/85 shadow-[0_6px_18px_rgba(36,22,12,0.42)] flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
        >
          <span
            className={`absolute inset-1 rounded-full border border-[#c9a76a]/30 ${
              isPlayingMusic ? "animate-spin [animation-duration:5s]" : ""
            }`}
          />
          <span
            className={`relative z-10 w-5 h-5 rounded-full bg-[#7b312b] border border-[#e5c998]/70 flex items-center justify-center ${
              isPlayingMusic ? "animate-spin [animation-duration:5s]" : ""
            }`}
          >
            {isPlayingMusic ? (
              <span className="w-1.5 h-1.5 rounded-full bg-[#f5e7ce]" />
            ) : (
              <svg
                className="w-2.5 h-2.5 text-[#f5e7ce]"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </span>
        </button>
      </div>

      {/*
        STICKY PARALLAX RUNWAY (215dvh):
        Saat user scroll ke bawah, layar tetap menempel (sticky) sementara kartu ayat
        meluncur turun membuka foto penuh mempelai terlebih dahulu, lalu barulah scroll
        berlanjut ke section berikutnya.
      */}
      <section ref={sectionRef} className="relative h-[215dvh]">
        <div className="sticky top-0 h-dvh w-full overflow-hidden flex flex-col justify-between bg-[#1e140d]">
          {/* Parallax Couple Background Photograph */}
          <div
            ref={photoWrapRef}
            className="absolute inset-0 z-0 pointer-events-none will-change-transform"
            style={{ transform: "translate3d(0, -12px, 0) scale(1.12)" }}
          >
            <Image
              src="/aset_gambar/quote-arch.webp"
              alt={`Latar Klasik ${WEDDING_DATA.coupleShort}`}
              fill
              priority
              sizes="(max-width: 430px) 100vw, 430px"
              className="object-cover object-center vintage-photo-tone"
            />
          </div>

          {/* Permanent Subtle Top & Edge Film Vignette */}
          <div className="absolute inset-x-0 top-0 h-[32%] bg-gradient-to-b from-[#1a1009]/78 via-[#1a1009]/35 to-transparent pointer-events-none z-[1]" />
          <div className="absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-[#180f09]/75 via-[#180f09]/25 to-transparent pointer-events-none z-[1]" />

          {/* Soft Parchment Lower Mist that fades out as user scrolls */}
          <div
            ref={veilRef}
            className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#efe6d5] via-[#efe6d5]/70 to-transparent pointer-events-none z-[2]"
          />

          {/* Top Editorial Title */}
          <div
            ref={headerRef}
            className="relative z-10 px-6 pt-14 text-center text-[#fbf4e6] will-change-transform"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 border border-[#e3c896]/50 bg-[#23160e]/45 text-[9px] font-cinzel tracking-[0.28em] uppercase text-[#f0dab1]">
              <span>Lembar Pertama</span>
              <span>✦</span>
              <span>{WEDDING_DATA.shortDate}</span>
            </div>
            <h2 className="font-alex-brush text-[50px] leading-[1.08] text-[#fff8ec] drop-shadow-[0_4px_16px_rgba(24,14,7,0.75)] mt-2.5">
              {WEDDING_DATA.coupleShort}
            </h2>
            <p className="font-cinzel text-[10px] tracking-[0.34em] text-[#ecd5aa] drop-shadow-sm mt-1">
              {WEDDING_DATA.romanDate}
            </p>
          </div>

          {/* Sliding Parchment Quote Card — glides downward on scroll to unveil full couple photo */}
          <div
            ref={cardRef}
            className="relative z-20 px-5 pb-7 will-change-transform"
          >
            <div className="relative vintage-cardstock border border-[#b99d73]/90 px-5 pt-4 pb-5 shadow-[0_18px_40px_rgba(32,19,10,0.28)]">
              <VictorianCorners className="text-[#9e7840]/85" />

              {/* Compact Letterpress Header + Postage Stamp */}
              <div className="flex items-center justify-between gap-2 border-b border-double border-[#bda37c] pb-2.5 mb-3.5">
                <div className="text-left">
                  <p className="font-cinzel text-[8.5px] tracking-[0.26em] uppercase text-[#7b312b]">
                    Firman Suci
                  </p>
                  <p className="font-cinzel text-[13px] font-semibold tracking-[0.14em] text-[#3a281a] mt-0.5">
                    {WEDDING_DATA.quote.source}
                  </p>
                </div>
                <VintagePostageStamp
                  topText="SURAT CINTA"
                  centerText={WEDDING_DATA.coupleInitials}
                  bottomText={WEDDING_DATA.yearOnly}
                  className="scale-[0.78] -my-2.5 rotate-3 flex-shrink-0"
                />
              </div>

              {/* Illuminated Book Quote with Antique Drop-Cap */}
              <blockquote className="font-cormorant italic text-[15px] leading-[1.64] text-[#3a281a] text-justify">
                <span className="float-left font-cinzel not-italic text-[38px] leading-[0.82] pr-2 pt-1 text-[#7b312b]">
                  {firstLetter}
                </span>
                {restOfQuote}
              </blockquote>

              <VintageFleuronDivider className="mt-4 mb-2" />

              <div className="flex flex-col items-center gap-1 opacity-80">
                <span className="font-cinzel text-[8.5px] uppercase tracking-[0.28em] text-[#7c5d33]">
                  Gulir Untuk Melihat Potret
                </span>
                <svg
                  className="w-4 h-4 text-[#7b312b] animate-bounce"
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
          </div>

          {/* Revealed Full-Portrait Floating Caption (fades in once card clears away) */}
          <div
            ref={revealedCaptionRef}
            style={{ opacity: 0, transform: "translate3d(0, 16px, 0)" }}
            className="absolute inset-x-0 bottom-8 z-10 px-6 text-center pointer-events-none will-change-transform"
          >
            <div className="inline-flex flex-col items-center gap-2">
              <div className="flex items-center gap-3 text-[9.5px] font-cinzel tracking-[0.3em] uppercase text-[#f4e0ba] drop-shadow-sm">
                <span className="w-8 h-[1px] bg-[#e5c485]/70" />
                <span>The Beginning of Forever</span>
                <span className="w-8 h-[1px] bg-[#e5c485]/70" />
              </div>
              <svg
                className="w-4 h-4 text-[#f0dab1] animate-bounce mt-0.5"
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
        </div>
      </section>
    </>
  );
}
