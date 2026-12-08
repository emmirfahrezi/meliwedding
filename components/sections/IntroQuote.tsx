"use client";

import Image from "next/image";
import ScrollReveal from "../ui/ScrollReveal";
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
  const quoteText = WEDDING_DATA.quote.text;
  const firstLetter = quoteText.charAt(0);
  const restOfQuote = quoteText.slice(1);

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
              <svg className="w-2.5 h-2.5 text-[#f5e7ce]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </span>
        </button>
      </div>

      {/* Full-Bleed Atmospheric Vintage Couple Backdrop + Illuminated Letter */}
      <section className="min-h-dvh flex flex-col justify-between relative overflow-hidden">
        {/* Background Couple Photograph (Sunlit Vintage Archway) */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/aset_gambar/quote-arch.webp"
            alt={`Latar Klasik ${WEDDING_DATA.coupleShort}`}
            fill
            priority
            sizes="(max-width: 430px) 100vw, 430px"
            className="object-cover object-top vintage-photo-tone"
          />
          {/* Rich atmospheric sepia scrim top + smooth parchment blend at bottom */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#20140c]/68 via-[#261910]/28 to-[#efe6d5]" />
          <div className="absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-[#efe6d5] via-[#efe6d5]/92 to-transparent" />
        </div>

        {/* Top Editorial Hero Title over Visible Couple Portrait */}
        <div className="relative z-10 px-6 pt-16 pb-6 text-center text-[#fbf4e6]">
          <ScrollReveal direction="down" className="flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 border border-[#e3c896]/50 bg-[#23160e]/45 text-[9px] font-cinzel tracking-[0.28em] uppercase text-[#f0dab1]">
              <span>Lembar Pertama</span>
              <span>✦</span>
              <span>{WEDDING_DATA.shortDate}</span>
            </div>
            <h2 className="font-alex-brush text-[52px] leading-[1.1] text-[#fff8ec] drop-shadow-[0_4px_16px_rgba(24,14,7,0.72)] mt-3">
              {WEDDING_DATA.coupleShort}
            </h2>
            <p className="font-cinzel text-[10px] tracking-[0.34em] text-[#ecd5aa] drop-shadow-sm mt-1">
              {WEDDING_DATA.romanDate}
            </p>
          </ScrollReveal>
        </div>

        {/* Spacer allowing the couple portrait in the archway to shine clearly */}
        <div className="relative z-10 min-h-[175px]" />

        {/* Bottom Floating Aged Parchment Illuminated Quote Card */}
        <div className="relative z-10 px-5 pb-10">
          <ScrollReveal direction="up" delay={140}>
            <div className="relative vintage-cardstock border border-[#b99d73]/90 px-5 pt-5 pb-6 shadow-[0_18px_40px_rgba(32,19,10,0.22)]">
              <VictorianCorners className="text-[#9e7840]/85" />

              {/* Compact Letterpress Header + Postage Stamp */}
              <div className="flex items-center justify-between gap-2 border-b border-double border-[#bda37c] pb-3 mb-4">
                <div className="text-left">
                  <p className="font-cinzel text-[9px] tracking-[0.26em] uppercase text-[#7b312b]">
                    Firman Suci
                  </p>
                  <p className="font-cinzel text-sm font-semibold tracking-[0.14em] text-[#3a281a] mt-0.5">
                    {WEDDING_DATA.quote.source}
                  </p>
                </div>
                <VintagePostageStamp
                  topText="SURAT CINTA"
                  centerText={WEDDING_DATA.coupleInitials}
                  bottomText={WEDDING_DATA.yearOnly}
                  className="scale-[0.82] -my-2 rotate-3 flex-shrink-0"
                />
              </div>

              {/* Illuminated Book Quote with Antique Drop-Cap */}
              <blockquote className="font-cormorant italic text-[16px] leading-[1.7] text-[#3a281a] text-justify">
                <span className="float-left font-cinzel not-italic text-[40px] leading-[0.82] pr-2 pt-1 text-[#7b312b]">
                  {firstLetter}
                </span>
                {restOfQuote}
              </blockquote>

              <VintageFleuronDivider className="mt-5 mb-2" />

              {/* Subtle Scroll Cue */}
              <div className="flex flex-col items-center gap-1 pt-1 opacity-75">
                <span className="font-cinzel text-[8.5px] uppercase tracking-[0.3em] text-[#7c5d33]">
                  Gulir ke Bawah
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
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
