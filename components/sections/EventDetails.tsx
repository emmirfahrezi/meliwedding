"use client";

import ScrollReveal from "../ui/ScrollReveal";
import { WEDDING_DATA } from "../../utils/weddingData";

export default function EventDetails() {
  const { akad, resepsi, mapsEmbedUrl, primaryLocationLabel, primaryMapsUrl } =
    WEDDING_DATA.events;

  const isDifferentVenue = akad.address !== resepsi.address;

  return (
    <section className="px-4 py-16 border-t border-[#cbb89d]/45 relative overflow-hidden">
      <ScrollReveal direction="up" className="relative">
        {/* Classical European Pillar Arch Frame (Matching Vintage Cream Page 6) */}
        <div className="relative bg-[#fcf9f2]/88 border-y border-[#c7b190]/60 px-7 py-12 shadow-[0_12px_34px_rgba(75,57,42,0.08)]">
          {/* Left Classical Fluted Column SVG */}
          <svg
            viewBox="0 0 36 420"
            preserveAspectRatio="none"
            className="absolute left-0 top-0 h-full w-6 pointer-events-none opacity-85"
            aria-hidden="true"
          >
            <rect x="0" y="0" width="36" height="420" fill="#ede4d4" />
            <line x1="6" y1="24" x2="6" y2="396" stroke="#b59d7e" strokeWidth="1.5" />
            <line x1="14" y1="24" x2="14" y2="396" stroke="#c9b497" strokeWidth="1.5" />
            <line x1="22" y1="24" x2="22" y2="396" stroke="#b59d7e" strokeWidth="1.5" />
            <line x1="32" y1="0" x2="32" y2="420" stroke="#8e775c" strokeWidth="1.8" />
            {/* Top & Bottom Capitals */}
            <rect x="0" y="0" width="36" height="26" fill="#e2d5be" stroke="#9d8567" strokeWidth="1.2" />
            <rect x="0" y="394" width="36" height="26" fill="#e2d5be" stroke="#9d8567" strokeWidth="1.2" />
          </svg>

          {/* Right Classical Fluted Column SVG */}
          <svg
            viewBox="0 0 36 420"
            preserveAspectRatio="none"
            className="absolute right-0 top-0 h-full w-6 pointer-events-none opacity-85"
            aria-hidden="true"
          >
            <rect x="0" y="0" width="36" height="420" fill="#ede4d4" />
            <line x1="14" y1="24" x2="14" y2="396" stroke="#b59d7e" strokeWidth="1.5" />
            <line x1="22" y1="24" x2="22" y2="396" stroke="#c9b497" strokeWidth="1.5" />
            <line x1="30" y1="24" x2="30" y2="396" stroke="#b59d7e" strokeWidth="1.5" />
            <line x1="4" y1="0" x2="4" y2="420" stroke="#8e775c" strokeWidth="1.8" />
            {/* Top & Bottom Capitals */}
            <rect x="0" y="0" width="36" height="26" fill="#e2d5be" stroke="#9d8567" strokeWidth="1.2" />
            <rect x="0" y="394" width="36" height="26" fill="#e2d5be" stroke="#9d8567" strokeWidth="1.2" />
          </svg>

          {/* Top Arch Scroll Flourish */}
          <svg
            viewBox="0 0 320 44"
            fill="none"
            className="w-full max-w-[310px] mx-auto -mt-4 mb-2 pointer-events-none opacity-75"
            aria-hidden="true"
          >
            <path
              d="M8 38 C45 6, 108 6, 160 6 C212 6, 275 6, 312 38"
              stroke="#9a8061"
              strokeWidth="1.4"
            />
            <path
              d="M20 38 C54 14, 112 13, 160 13 C208 13, 266 14, 300 38"
              stroke="#c9ad79"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <circle cx="160" cy="9" r="3" fill="#b89352" />
          </svg>

          {/* Section Title */}
          <div className="text-center mb-6">
            <h2 className="font-cinzel text-[26px] tracking-[0.18em] text-[#5d4735]">
              LOKASI
            </h2>
            <div className="w-14 h-[1px] bg-[#b89352]/60 mx-auto mt-2" />
          </div>

          {/* Embedded Google Maps Card */}
          <div className="relative rounded-xl overflow-hidden border border-[#c9b597] shadow-[0_8px_22px_rgba(75,57,42,0.12)] bg-[#ece4d5]">
            <iframe
              title="Peta Lokasi Acara Pernikahan"
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[225px] border-0"
            />
          </div>

          {/* Venue Address Details */}
          <div className="mt-6 text-center px-2">
            <p className="font-cormorant font-semibold text-lg text-[#4b392a]">
              {akad.venue}
            </p>
            <p className="font-montserrat text-[12px] leading-relaxed text-[#6b5744] mt-1.5">
              {primaryLocationLabel}
            </p>

            {/* Optional second venue details if Akad & Resepsi differ */}
            {isDifferentVenue && (
              <div className="mt-4 pt-3 border-t border-[#d8c7af]/70 text-left space-y-2 text-[11px] text-[#5d4735]">
                <div>
                  <span className="font-semibold text-[#765d45]">Akad Nikah: </span>
                  {akad.venue} — {akad.address}
                </div>
                <div>
                  <span className="font-semibold text-[#765d45]">Resepsi: </span>
                  {resepsi.venue} — {resepsi.address}
                </div>
              </div>
            )}

            {/* Direction Pill Button (Matching Page 6) */}
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              <a
                href={primaryMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-full bg-[#765d45] hover:bg-[#5e4834] text-[#fbf8f2] text-xs font-medium tracking-[0.08em] shadow-[0_6px_16px_rgba(75,57,42,0.22)] border border-[#d7be89]/40 transition-all active:scale-95"
              >
                <svg
                  className="w-3.5 h-3.5 text-[#f3e3c6]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>Petunjuk Ke Lokasi</span>
              </a>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
