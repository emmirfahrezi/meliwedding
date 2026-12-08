"use client";

import Image from "next/image";
import { WEDDING_DATA } from "../../utils/weddingData";
import { VictorianCorners, WaxSealEmblem } from "./VintageOrnaments";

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
      <div className="relative w-full max-w-[430px] h-dvh overflow-hidden bg-[#231811] shadow-2xl">
        {/* Background Sepia-Toned Vintage Photograph */}
        <Image
          src="/aset_gambar/cover.webp"
          alt={`Sampul Undangan ${WEDDING_DATA.coupleShort}`}
          priority
          fill
          sizes="(max-width: 430px) 100vw, 430px"
          className="object-cover object-center animate-ken-burns vintage-photo-tone"
        />

        {/* Warm Heirloom Sepia Film Scrims */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#20140c]/75 via-[#2a1b10]/15 to-[#1c120b]/88 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_36%,rgba(28,17,10,0.52)_100%)] pointer-events-none" />

        {/* Engraved Double-Line Brass Editorial Border */}
        <div className="absolute inset-3.5 border border-[#e3c896]/45 pointer-events-none">
          <div className="absolute inset-1.5 border border-[#e3c896]/20" />
          <VictorianCorners className="text-[#e3c896]/75" />
        </div>

        {/* Foreground Editorial Layout */}
        <div className="relative z-10 h-full flex flex-col justify-between items-center text-center px-6 pt-12 pb-8">
          {/* Top 1930s Keepsake Masthead */}
          <div className="w-full flex flex-col items-center text-[#fbf4e6]">
            <div className="flex items-center gap-2.5 text-[9px] font-cinzel tracking-[0.28em] uppercase text-[#e6cfa2]/90">
              <span>EST. {WEDDING_DATA.yearOnly}</span>
              <span>✦</span>
              <span>UNDANGAN PERNIKAHAN</span>
            </div>

            <h1 className="font-alex-brush text-[56px] leading-[1.1] text-[#fff8ec] drop-shadow-[0_4px_16px_rgba(24,14,7,0.65)] mt-2">
              {WEDDING_DATA.coupleShort}
            </h1>

            <div className="mt-1.5 flex items-center gap-3 text-[10px] font-cinzel tracking-[0.32em] text-[#e7d0a5]">
              <span className="w-7 h-[1px] bg-[#e7d0a5]/60" />
              <span>{WEDDING_DATA.romanDate}</span>
              <span className="w-7 h-[1px] bg-[#e7d0a5]/60" />
            </div>
          </div>

          {/* Bottom Pinned Aged Parchment Envelope Slip + Wax Seal CTA */}
          <div className="relative w-full max-w-[320px] vintage-cardstock border border-[#b89763]/75 px-5 pt-7 pb-5 text-[#3a281a]">
            {/* Top Centered Crimson Wax Seal Overlapping Slip Edge */}
            <div className="absolute -top-7 left-1/2 -translate-x-1/2">
              <WaxSealEmblem size="md" />
            </div>

            <p className="font-cinzel text-[9.5px] tracking-[0.24em] uppercase text-[#7c5d33] mt-2">
              Kepada Yang Terhormat
            </p>
            <p className="font-cormorant italic text-[13px] text-[#6d5239]">
              Bapak / Ibu / Saudara / i
            </p>
            <p className="font-cormorant font-bold text-[24px] leading-tight text-[#3a281a] mt-1 pb-3 border-b border-dashed border-[#bfa57d] break-words">
              {guestName}
            </p>

            <button
              type="button"
              onClick={handleOpenInvitation}
              className="group relative overflow-hidden mt-4 w-full inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-sm wax-seal-surface text-[#fbf4e8] border border-[#e3bfae]/35 transition-all duration-300 cursor-pointer active:scale-[0.98]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#f8ddd3]/25 to-transparent group-hover:animate-shimmer pointer-events-none" />
              <svg
                className="w-4 h-4 text-[#f5d5c8]"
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
              <span className="font-cinzel text-[11px] font-semibold tracking-[0.22em] uppercase">
                Buka Undangan
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
