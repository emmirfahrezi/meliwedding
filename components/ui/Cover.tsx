"use client";

import Image from "next/image";
import { WEDDING_DATA } from "../../utils/weddingData";

interface CoverProps {
  stage: "cover" | "sliding-up" | "curtain-opening" | "opened";
  isCoverSlidUp: boolean;
  handleOpenInvitation: () => void;
  guestName: string;
}

export default function Cover({
  stage,
  isCoverSlidUp,
  handleOpenInvitation,
  guestName,
}: CoverProps) {
  if (stage === "opened") return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-center transition-transform duration-[1150ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isCoverSlidUp ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      <div className="relative w-full max-w-[430px] h-dvh overflow-hidden bg-[#1e140d] shadow-2xl">
        {/* Full-Bleed Vintage Prewedding Photograph */}
        <Image
          src="/aset_gambar/cover.webp"
          alt={`Sampul Undangan ${WEDDING_DATA.coupleShort}`}
          priority
          fill
          sizes="(max-width: 430px) 100vw, 430px"
          className="object-cover object-center animate-ken-burns vintage-photo-tone"
        />

        {/* Airy Top & Bottom Film Vignettes — keeps the couple completely clear in center */}
        <div className="absolute inset-x-0 top-0 h-[38%] bg-gradient-to-b from-[#1a1009]/82 via-[#1a1009]/40 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#160d07]/92 via-[#1a1009]/58 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_44%,rgba(22,13,7,0.42)_100%)] pointer-events-none" />

        {/* Delicate Hairline Arch-Top Antique Brass Frame */}
        <div className="absolute inset-4 rounded-t-[200px] border border-[#e6cc9a]/40 pointer-events-none">
          <div className="absolute inset-1.5 rounded-t-[194px] border border-[#e6cc9a]/18" />
        </div>

        {/* Clean, Airy Luxury Vintage Editorial Layout */}
        <div className="relative z-10 h-full flex flex-col justify-between items-center text-center px-8 pt-16 pb-12 text-[#fbf5e9]">
          {/* Top Editorial Masthead */}
          <div className="flex flex-col items-center">
            <p className="font-cinzel text-[9.5px] uppercase tracking-[0.42em] text-[#ecd5a7]/95 drop-shadow-sm">
              The Wedding Of
            </p>

            {/* Refined High-Fashion Vintage Display Title */}
            <h1 className="mt-2.5 flex items-baseline justify-center gap-2.5 font-cormorant font-medium text-[44px] leading-none tracking-[0.12em] text-[#fffaf0] drop-shadow-[0_4px_16px_rgba(20,11,5,0.65)]">
              <span>{WEDDING_DATA.bride.nickname.toUpperCase()}</span>
              <span className="font-alex-brush text-[46px] text-[#e5c485] font-normal px-0.5">
                &amp;
              </span>
              <span>{WEDDING_DATA.groom.nickname.toUpperCase()}</span>
            </h1>

            <div className="mt-3 flex items-center gap-3 text-[9.5px] font-cinzel tracking-[0.34em] text-[#e8d1a4]/90">
              <span className="w-8 h-[1px] bg-[#e5c485]/60" />
              <span>{WEDDING_DATA.shortDate}</span>
              <span className="w-8 h-[1px] bg-[#e5c485]/60" />
            </div>
          </div>

          {/* Bottom Airy Guest Greeting & Sleek Vintage Button (No Bulky Box!) */}
          <div className="flex flex-col items-center w-full max-w-[300px]">
            {/* Minimalist Antique Diamond Ornament */}
            <div className="flex items-center gap-3 mb-3.5 opacity-80">
              <span className="w-10 h-[1px] bg-gradient-to-r from-transparent to-[#e5c485]/80" />
              <span className="text-[9px] text-[#e5c485]">✦</span>
              <span className="w-10 h-[1px] bg-gradient-to-l from-transparent to-[#e5c485]/80" />
            </div>

            <p className="font-cormorant italic text-[14px] tracking-wide text-[#f0dec0]/90">
              Kepada Yth. Bapak/Ibu/Saudara/i
            </p>
            <p className="font-cormorant font-semibold text-[27px] leading-snug text-[#fffaf0] mt-1 mb-6 drop-shadow-[0_2px_12px_rgba(18,10,4,0.8)] break-words">
              {guestName}
            </p>

            {/* Sleek Translucent Sepia-Gold Glass Button */}
            <button
              type="button"
              onClick={handleOpenInvitation}
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-8 py-3 rounded-full bg-[#24170f]/60 hover:bg-[#7b312b]/90 text-[#fbf5e9] border border-[#e6cc9a]/75 shadow-[0_12px_30px_rgba(12,6,2,0.55)] backdrop-blur-sm transition-all duration-300 cursor-pointer active:scale-95"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#f7e4bc]/30 to-transparent group-hover:animate-shimmer pointer-events-none" />
              <svg
                className="w-3.5 h-3.5 text-[#ebd29f]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.6}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span className="font-cinzel text-[10.5px] font-semibold tracking-[0.26em] uppercase">
                Buka Undangan
              </span>
            </button>

            <p className="mt-4 font-montserrat text-[9.5px] tracking-[0.14em] text-[#e8d5b3]/65">
              Mohon maaf apabila ada kesalahan penulisan nama/gelar
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
