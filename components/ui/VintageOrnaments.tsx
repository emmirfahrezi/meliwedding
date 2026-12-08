"use client";

import Image from "next/image";
import { WEDDING_DATA } from "../../utils/weddingData";

/**
 * Authentic Embossed Crimson Wax Seal Emblem (stamped with A & K)
 */
export function WaxSealEmblem({
  size = "md",
  initials = WEDDING_DATA.coupleInitials,
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  initials?: string;
  className?: string;
}) {
  const dims = {
    sm: "w-11 h-11 text-[10px]",
    md: "w-14 h-14 text-[12px]",
    lg: "w-16 h-16 text-[13px]",
  }[size];

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full wax-seal-surface select-none ${dims} ${className}`}
      aria-hidden="true"
    >
      {/* Organic imperfect melted wax outer edge */}
      <svg
        viewBox="0 0 100 100"
        className="absolute -inset-1.5 w-[calc(100%+12px)] h-[calc(100%+12px)] pointer-events-none"
      >
        <path
          d="M50 3 C64 2, 76 8, 86 18 C95 29, 98 42, 96 56 C94 70, 86 84, 74 91 C61 98, 44 98, 30 93 C16 87, 6 74, 4 59 C2 44, 7 26, 18 16 C29 6, 38 4, 50 3 Z"
          fill="#6e2923"
          fillOpacity="0.45"
        />
      </svg>
      {/* Inner recessed stamp ring */}
      <div className="relative z-10 w-[78%] h-[78%] rounded-full border border-[#e9bfb5]/45 flex items-center justify-center shadow-[inset_0_2px_4px_rgba(38,10,8,0.55)]">
        <span className="font-cinzel font-semibold tracking-wider text-[#f7dfd3] drop-shadow-[0_1px_1px_rgba(40,10,8,0.7)]">
          {initials}
        </span>
      </div>
    </div>
  );
}

/**
 * Classic Antique Photo-Album Corner Mounts (black/bronze triangles pinning vintage prints)
 */
export function PhotoAlbumCorners({ color = "#4d3624" }: { color?: string }) {
  return (
    <>
      <span
        className="absolute -top-1 -left-1 w-5 h-5 pointer-events-none z-20"
        style={{
          background: `linear-gradient(135deg, ${color} 48%, transparent 50%)`,
          filter: "drop-shadow(1px 1px 1px rgba(40,25,12,0.28))",
        }}
      />
      <span
        className="absolute -top-1 -right-1 w-5 h-5 pointer-events-none z-20"
        style={{
          background: `linear-gradient(225deg, ${color} 48%, transparent 50%)`,
          filter: "drop-shadow(-1px 1px 1px rgba(40,25,12,0.28))",
        }}
      />
      <span
        className="absolute -bottom-1 -left-1 w-5 h-5 pointer-events-none z-20"
        style={{
          background: `linear-gradient(45deg, ${color} 48%, transparent 50%)`,
          filter: "drop-shadow(1px -1px 1px rgba(40,25,12,0.28))",
        }}
      />
      <span
        className="absolute -bottom-1 -right-1 w-5 h-5 pointer-events-none z-20"
        style={{
          background: `linear-gradient(315deg, ${color} 48%, transparent 50%)`,
          filter: "drop-shadow(-1px -1px 1px rgba(40,25,12,0.28))",
        }}
      />
    </>
  );
}

/**
 * Ornate Victorian Engraving Corner Brackets for Cards & Frames
 */
export function VictorianCorners({ className = "text-[#9e7840]" }: { className?: string }) {
  const cornerSvg = (flipClass: string) => (
    <svg
      viewBox="0 0 42 42"
      fill="none"
      className={`absolute w-8 h-8 pointer-events-none ${className} ${flipClass}`}
      aria-hidden="true"
    >
      <path
        d="M2 40 L2 10 C2 5, 5 2, 10 2 L40 2"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M7 32 L7 13 C7 9, 9 7, 13 7 L32 7"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeOpacity="0.65"
      />
      <circle cx="11.5" cy="11.5" r="1.8" fill="currentColor" />
      <path
        d="M15 2 C15 7, 11 11, 2 15"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.75"
      />
    </svg>
  );

  return (
    <>
      {cornerSvg("top-2 left-2")}
      {cornerSvg("top-2 right-2 -scale-x-100")}
      {cornerSvg("bottom-2 left-2 -scale-y-100")}
      {cornerSvg("bottom-2 right-2 -scale-x-100 -scale-y-100")}
    </>
  );
}

/**
 * Vintage Letterpress Typographic Fleuron Rule (❦)
 */
export function VintageFleuronDivider({
  label,
  className = "my-6",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <div className="h-[1px] flex-1 max-w-[85px] bg-gradient-to-r from-transparent via-[#9e7840]/60 to-[#9e7840]/85" />
      {label ? (
        <span className="font-cinzel text-[10px] tracking-[0.26em] uppercase text-[#7c5d33]">
          {label}
        </span>
      ) : (
        <svg
          width="28"
          height="16"
          viewBox="0 0 36 20"
          fill="none"
          className="text-[#9e7840]"
          aria-hidden="true"
        >
          <path
            d="M18 3 C14 7, 10 9, 5 10 C10 11, 14 13, 18 17 C22 13, 26 11, 31 10 C26 9, 22 7, 18 3 Z"
            stroke="currentColor"
            strokeWidth="1.1"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <circle cx="18" cy="10" r="2.2" fill="currentColor" />
          <circle cx="2" cy="10" r="1.2" fill="currentColor" />
          <circle cx="34" cy="10" r="1.2" fill="currentColor" />
        </svg>
      )}
      <div className="h-[1px] flex-1 max-w-[85px] bg-gradient-to-l from-transparent via-[#9e7840]/60 to-[#9e7840]/85" />
    </div>
  );
}

/**
 * Vintage Perforated Postage Stamp Badge (for Postcard RSVP / Letter Header)
 */
export function VintagePostageStamp({
  topText = "WEDDING POST",
  centerText = WEDDING_DATA.coupleInitials,
  bottomText = WEDDING_DATA.yearOnly,
  className = "",
}: {
  topText?: string;
  centerText?: string;
  bottomText?: string;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex flex-col items-center justify-between w-[66px] h-[78px] p-1.5 bg-[#f7f0e1] border-2 border-dashed border-[#a68657] shadow-xs select-none ${className}`}
      aria-hidden="true"
    >
      <div className="w-full h-full border border-[#8e6d3f]/70 flex flex-col items-center justify-between py-1 px-0.5 bg-[#efe4cf]/65">
        <span className="font-montserrat text-[6.5px] font-semibold tracking-[0.12em] uppercase text-[#6e5232]">
          {topText}
        </span>
        <span className="font-cinzel text-[13px] font-semibold tracking-wider text-[#7b312b]">
          {centerText}
        </span>
        <span className="font-cinzel text-[7.5px] tracking-[0.2em] text-[#6e5232]">
          {bottomText}
        </span>
      </div>
    </div>
  );
}

/**
 * Vintage Circular Rubber Postmark Stamp (e.g., "2021 • MEMORIES")
 */
export function VintagePostmark({
  year,
  subtitle = "KENANGAN",
  className = "",
}: {
  year: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex flex-col items-center justify-center w-14 h-14 rounded-full border-[1.5px] border-double border-[#7b312b]/65 text-[#7b312b]/80 -rotate-12 select-none bg-[#f6efe2]/70 ${className}`}
    >
      <span className="font-montserrat text-[6.5px] tracking-[0.16em] uppercase">
        {subtitle}
      </span>
      <span className="font-cinzel font-bold text-xs tracking-wider leading-tight border-y border-[#7b312b]/40 px-1 my-0.5">
        {year}
      </span>
      <span className="font-montserrat text-[6px] tracking-[0.18em]">✦ ✦</span>
    </div>
  );
}

/**
 * Authentic 1920s Studio Cabinet Card Portrait Frame (distinct from Oriana oval!)
 */
export function VintageCabinetPortrait({
  src,
  alt,
  caption,
  tilt = "left",
  priority = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  tilt?: "left" | "right" | "none";
  priority?: boolean;
}) {
  const rotateClass =
    tilt === "left"
      ? "-rotate-[1deg] hover:rotate-0"
      : tilt === "right"
        ? "rotate-[1deg] hover:rotate-0"
        : "";

  return (
    <div
      className={`relative mx-auto w-full max-w-[264px] bg-[#f8f2e6] p-3 pb-4 border border-[#c8b28d] shadow-[0_14px_30px_rgba(48,32,18,0.18)] transition-transform duration-500 ${rotateClass}`}
    >
      {/* Embossed Inner Cardstock Rule */}
      <div className="relative border border-[#b49664]/65 p-1.5 bg-[#efe4d0]">
        <PhotoAlbumCorners color="#543b27" />
        <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#ddd0b8]">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 430px) 68vw, 250px"
            className="object-cover object-top vintage-photo-tone transition-transform duration-700 hover:scale-105"
          />
          {/* Subtle antique daguerreotype edge darkening */}
          <div className="absolute inset-0 shadow-[inset_0_0_26px_rgba(46,29,15,0.34)] pointer-events-none" />
        </div>
      </div>

      {/* Engraved Studio Footnote Caption */}
      {caption && (
        <div className="mt-3 text-center">
          <p className="font-cormorant italic text-[13px] tracking-[0.08em] text-[#6d5239]">
            {caption}
          </p>
        </div>
      )}
    </div>
  );
}
