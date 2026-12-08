"use client";

import ScrollReveal from "../ui/ScrollReveal";
import {
  VictorianCorners,
  VintageCabinetPortrait,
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
          className="pointer-events-auto relative w-11 h-11 rounded-full bg-[#2a1d15] hover:bg-[#3a281a] text-[#f5e7ce] border-2 border-[#c9a76a]/85 shadow-[0_6px_18px_rgba(36,22,12,0.38)] flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
        >
          {/* Vinyl record grooves */}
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

      {/* Heirloom Vintage Frontispiece Letter Page */}
      <section className="min-h-dvh flex flex-col justify-between px-5 pt-10 pb-10 relative">
        <div className="relative flex-1 flex flex-col justify-between vintage-cardstock border border-[#bfa57d]/80 px-5 pt-7 pb-7">
          <VictorianCorners className="text-[#9e7840]/85" />

          {/* Vintage Stationery Header Bar with Postage Stamp */}
          <ScrollReveal direction="down" className="relative z-10">
            <div className="flex items-start justify-between gap-2 border-b border-double border-[#bda37c] pb-4">
              <div className="text-left">
                <p className="font-cinzel text-[9px] tracking-[0.26em] uppercase text-[#7c5d33]">
                  Lembar Pertama &bull; No. 01
                </p>
                <h2 className="font-alex-brush text-[40px] leading-[1.08] text-[#3a281a] mt-1">
                  {WEDDING_DATA.coupleShort}
                </h2>
                <p className="font-cinzel text-[10px] tracking-[0.26em] text-[#7b312b] mt-0.5">
                  {WEDDING_DATA.romanDate}
                </p>
              </div>

              <VintagePostageStamp
                topText="SURAT CINTA"
                centerText={WEDDING_DATA.coupleInitials}
                bottomText={WEDDING_DATA.yearOnly}
                className="rotate-3 flex-shrink-0"
              />
            </div>
          </ScrollReveal>

          {/* Center 1920s Studio Cabinet Card Print */}
          <ScrollReveal direction="zoom" delay={120} className="my-7">
            <VintageCabinetPortrait
              src="/aset_gambar/quote-arch.webp"
              alt={`Potret Klasik ${WEDDING_DATA.coupleShort}`}
              caption={`"${WEDDING_DATA.coupleShort} — ${WEDDING_DATA.shortDate}"`}
              tilt="none"
              priority
            />
          </ScrollReveal>

          {/* Antique Illuminated Book Quote (with Brass Drop-Cap) */}
          <ScrollReveal direction="up" delay={180} className="relative z-10 px-1">
            <VintageFleuronDivider label={WEDDING_DATA.quote.source} className="mb-4" />

            <blockquote className="font-cormorant italic text-[16px] leading-[1.72] text-[#3a281a] text-justify">
              <span className="float-left font-cinzel not-italic text-[42px] leading-[0.82] pr-2 pt-1 text-[#7b312b]">
                {firstLetter}
              </span>
              {restOfQuote}
            </blockquote>

            <VintageFleuronDivider className="mt-5 mb-2" />
          </ScrollReveal>

          {/* Subtle Vintage Scroll Prompt */}
          <div className="flex flex-col items-center gap-1 pt-2 opacity-75">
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
      </section>
    </>
  );
}
