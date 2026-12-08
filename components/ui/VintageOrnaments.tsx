"use client";

import Image from "next/image";

/**
 * Ornate Baroque Antique Gold Oval Mirror Frame (matching Vintage Cream reference pages 2, 3, 4)
 */
export function BaroqueOvalFrame({
  src,
  alt,
  withFloralCluster = false,
  priority = false,
  sizeClass = "w-[225px] h-[290px]",
}: {
  src: string;
  alt: string;
  withFloralCluster?: boolean;
  priority?: boolean;
  sizeClass?: string;
}) {
  return (
    <div className={`relative mx-auto flex items-center justify-center ${sizeClass}`}>
      {/* Subtle antique warm glow behind frame */}
      <div className="absolute inset-4 rounded-full bg-[#c9ad79]/15 blur-xl pointer-events-none" />

      {/* Photo clipped neatly into oval */}
      <div className="relative w-[80%] h-[82%] rounded-[50%] overflow-hidden shadow-[inset_0_0_24px_rgba(75,57,42,0.28)] border-2 border-[#c2a062]/70 bg-[#e8dfd0]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 430px) 60vw, 240px"
          className="object-cover object-top transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 rounded-[50%] shadow-[inset_0_0_18px_rgba(58,41,25,0.28)] pointer-events-none" />
      </div>

      {/* Ornate Baroque Gold Filigree SVG Border */}
      <svg
        viewBox="0 0 260 330"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-[0_6px_12px_rgba(75,57,42,0.18)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="antiqueGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e5cf9c" />
            <stop offset="35%" stopColor="#b89251" />
            <stop offset="68%" stopColor="#8d6b36" />
            <stop offset="100%" stopColor="#d7ba7e" />
          </linearGradient>
          <linearGradient id="antiqueGoldHighlight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f3e2ba" />
            <stop offset="50%" stopColor="#aa8445" />
            <stop offset="100%" stopColor="#775829" />
          </linearGradient>
        </defs>

        {/* Outer beaded & molded oval ring */}
        <ellipse
          cx="130"
          cy="165"
          rx="105"
          ry="136"
          stroke="url(#antiqueGoldGrad)"
          strokeWidth="6.5"
        />
        <ellipse
          cx="130"
          cy="165"
          rx="111"
          ry="142"
          stroke="url(#antiqueGoldHighlight)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <ellipse
          cx="130"
          cy="165"
          rx="98"
          ry="129"
          stroke="#7f5f30"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />

        {/* Top Crown Crest */}
        <path
          d="M102 32 C108 16, 121 10, 130 6 C139 10, 152 16, 158 32 C148 25, 138 24, 130 29 C122 24, 112 25, 102 32 Z"
          fill="url(#antiqueGoldGrad)"
          stroke="#755628"
          strokeWidth="1"
        />
        <circle cx="130" cy="18" r="4" fill="#f5e7c6" stroke="#8d6b36" strokeWidth="1" />
        <path
          d="M84 42 C92 31, 102 28, 111 33 M176 42 C168 31, 158 28, 149 33"
          stroke="url(#antiqueGoldGrad)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Bottom Filigree Crest */}
        <path
          d="M104 298 C110 314, 121 320, 130 324 C139 320, 150 314, 156 298 C146 305, 138 306, 130 301 C122 306, 114 305, 104 298 Z"
          fill="url(#antiqueGoldGrad)"
          stroke="#755628"
          strokeWidth="1"
        />
        <circle cx="130" cy="312" r="3.5" fill="#f5e7c6" stroke="#8d6b36" strokeWidth="1" />

        {/* Left & Right Baroque Scroll Flourishes */}
        <path
          d="M24 140 C12 148, 12 182, 24 190 C18 176, 18 154, 24 140 Z"
          fill="url(#antiqueGoldGrad)"
        />
        <path
          d="M236 140 C248 148, 248 182, 236 190 C242 176, 242 154, 236 140 Z"
          fill="url(#antiqueGoldGrad)"
        />
        <circle cx="20" cy="165" r="3.2" fill="#f3e2ba" stroke="#8d6b36" strokeWidth="1" />
        <circle cx="240" cy="165" r="3.2" fill="#f3e2ba" stroke="#8d6b36" strokeWidth="1" />

        {/* Corner Acanthus Scrolls */}
        <path
          d="M44 74 C34 78, 30 92, 36 102 M216 74 C226 78, 230 92, 224 102 M44 256 C34 252, 30 238, 36 228 M216 256 C226 252, 230 238, 224 228"
          stroke="url(#antiqueGoldGrad)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Optional delicate cream floral bouquet at bottom of mirror (Page 2) */}
      {withFloralCluster && (
        <svg
          viewBox="0 0 220 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[195px] h-auto pointer-events-none"
          aria-hidden="true"
        >
          {/* Sage leaves */}
          <path d="M52 46 C34 42, 20 32, 12 22 C26 24, 42 32, 54 42 Z" fill="#9ba696" fillOpacity="0.82" />
          <path d="M168 46 C186 42, 200 32, 208 22 C194 24, 178 32, 166 42 Z" fill="#9ba696" fillOpacity="0.82" />
          <path d="M68 54 C48 58, 30 56, 18 48 C34 45, 52 46, 68 50 Z" fill="#82907d" fillOpacity="0.72" />
          <path d="M152 54 C172 58, 190 56, 202 48 C186 45, 168 46, 152 50 Z" fill="#82907d" fillOpacity="0.72" />
          {/* Cream roses */}
          <circle cx="82" cy="44" r="14" fill="#f7f0e2" stroke="#c9ad79" strokeWidth="1" />
          <circle cx="82" cy="44" r="8" fill="#efe3cd" stroke="#b89352" strokeWidth="0.8" />
          <circle cx="138" cy="44" r="14" fill="#f7f0e2" stroke="#c9ad79" strokeWidth="1" />
          <circle cx="138" cy="44" r="8" fill="#efe3cd" stroke="#b89352" strokeWidth="0.8" />
          <circle cx="110" cy="40" r="18" fill="#fdfaf3" stroke="#c2a062" strokeWidth="1.2" />
          <circle cx="110" cy="40" r="11" fill="#f3e8d2" stroke="#b89352" strokeWidth="0.9" />
          <circle cx="110" cy="40" r="5" fill="#d9be8b" />
          {/* Tiny accent buds */}
          <circle cx="62" cy="36" r="5" fill="#f8efe2" stroke="#c6a972" strokeWidth="0.8" />
          <circle cx="158" cy="36" r="5" fill="#f8efe2" stroke="#c6a972" strokeWidth="0.8" />
          <circle cx="96" cy="55" r="6" fill="#f6ecdc" stroke="#c6a972" strokeWidth="0.8" />
          <circle cx="124" cy="55" r="6" fill="#f6ecdc" stroke="#c6a972" strokeWidth="0.8" />
        </svg>
      )}
    </div>
  );
}

/**
 * Minimalist Dove / Bird Line-Art Divider (matching Page 5 between Akad Nikah, Resepsi & Countdown)
 */
export function DoveDivider({ className = "my-6" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <div className="h-[1px] flex-1 max-w-[92px] bg-[#765d45]/35" />
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#6a523b]"
        aria-hidden="true"
      >
        <path
          d="M11 22 C13 15, 20 11, 27 11 C25 14, 24 16, 26 18 C22 18, 19 20, 17 24 C15 27, 15 30, 18 33 C13 31, 10 27, 11 22 Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 17 C13 13, 13 9, 17 7 C18 11, 20 13, 22 14"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27 11 L30 12 L27 13.5"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="h-[1px] flex-1 max-w-[92px] bg-[#765d45]/35" />
    </div>
  );
}

/**
 * Delicate Botanical Floral Spray Divider (matching Page 2 bottom)
 */
export function FloralSprayDivider({ className = "my-5" }: { className?: string }) {
  return (
    <div className={`flex justify-center ${className}`} aria-hidden="true">
      <svg width="160" height="36" viewBox="0 0 180 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 22 C30 18, 48 16, 66 20" stroke="#9ba696" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M168 22 C150 18, 132 16, 114 20" stroke="#9ba696" strokeWidth="1.3" strokeLinecap="round" />
        <ellipse cx="36" cy="17" rx="8" ry="3.2" transform="rotate(-15 36 17)" fill="#9ba696" fillOpacity="0.65" />
        <ellipse cx="48" cy="24" rx="7" ry="2.8" transform="rotate(18 48 24)" fill="#889683" fillOpacity="0.55" />
        <ellipse cx="144" cy="17" rx="8" ry="3.2" transform="rotate(15 144 17)" fill="#9ba696" fillOpacity="0.65" />
        <ellipse cx="132" cy="24" rx="7" ry="2.8" transform="rotate(-18 132 24)" fill="#889683" fillOpacity="0.55" />
        <circle cx="72" cy="21" r="7" fill="#f7f0e2" stroke="#c2a062" strokeWidth="0.9" />
        <circle cx="108" cy="21" r="7" fill="#f7f0e2" stroke="#c2a062" strokeWidth="0.9" />
        <circle cx="90" cy="19" r="10" fill="#fdfaf2" stroke="#b89352" strokeWidth="1.1" />
        <circle cx="90" cy="19" r="4.5" fill="#dfcaa0" />
        <circle cx="58" cy="15" r="3" fill="#e8d6b2" />
        <circle cx="122" cy="15" r="3" fill="#e8d6b2" />
      </svg>
    </div>
  );
}

/**
 * Dusty Mauve Corner Botanical Flourish (matching Page 5 top left/right arch corners)
 */
export function DustyMauveCorner({ side }: { side: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 110 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`absolute top-2 ${side === "left" ? "left-1" : "right-1 -scale-x-100"} w-20 h-20 pointer-events-none opacity-65`}
      aria-hidden="true"
    >
      <path d="M8 92 C14 60, 32 34, 62 18" stroke="#b6879d" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M18 68 C6 58, 8 42, 22 40 C22 52, 22 60, 18 68 Z" fill="#c79bb0" fillOpacity="0.7" />
      <path d="M32 48 C22 36, 28 20, 42 22 C40 34, 37 42, 32 48 Z" fill="#b6879d" fillOpacity="0.65" />
      <path d="M48 30 C44 16, 56 6, 68 12 C62 22, 56 26, 48 30 Z" fill="#cfa6b9" fillOpacity="0.72" />
      <path d="M30 62 C44 58, 56 64, 58 76 C46 74, 38 69, 30 62 Z" fill="#cfa6b9" fillOpacity="0.55" />
      <path d="M46 44 C60 40, 72 44, 76 54 C64 53, 55 49, 46 44 Z" fill="#c79bb0" fillOpacity="0.5" />
      <circle cx="72" cy="24" r="2.2" fill="#d7be89" />
      <circle cx="24" cy="82" r="2" fill="#d7be89" />
    </svg>
  );
}
