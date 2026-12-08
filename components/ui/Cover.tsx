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
      <div className="relative w-full max-w-[430px] h-dvh overflow-hidden bg-[#2b2118] shadow-2xl">
        {/* Background Vintage Prewedding Photograph */}
        <Image
          src="/aset_gambar/cover.webp"
          alt={`Cover Undangan ${WEDDING_DATA.coupleShort}`}
          priority
          fill
          sizes="(max-width: 430px) 100vw, 430px"
          className="object-cover object-center animate-ken-burns"
        />

        {/* Warm Sepia Top & Bottom Scrims — keeps couple brightly visible in middle */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#2f2014]/55 via-transparent to-[#24180f]/82 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,rgba(36,24,15,0.42)_100%)] pointer-events-none" />

        {/* Subtle Inner Vintage Frame Border */}
        <div className="absolute inset-4 rounded-t-[190px] border border-[#f5e7cf]/30 pointer-events-none" />

        {/* Foreground Typography & CTA (Matching Vintage Cream Page 1) */}
        <div className="relative z-10 h-full flex flex-col justify-between items-center text-center px-6 pt-16 pb-14 text-[#fbf7ef]">
          {/* Top Title Block */}
          <div className="flex flex-col items-center">
            <p className="text-[11px] font-montserrat uppercase tracking-[0.34em] text-[#f5ebd9]/90 drop-shadow-sm">
              THE WEDDING OF
            </p>
            <h1 className="font-alex-brush text-[52px] leading-[1.15] text-[#fffaf0] drop-shadow-[0_4px_14px_rgba(38,24,12,0.55)] mt-2">
              {WEDDING_DATA.coupleShort}
            </h1>
          </div>

          {/* Bottom Guest Greeting & Open Button */}
          <div className="flex flex-col items-center w-full max-w-[290px]">
            <p className="font-cormorant text-[15px] tracking-wide text-[#f6eee0]/95 drop-shadow-sm">
              Kepada Yth.
            </p>
            <p className="font-cormorant text-[14px] tracking-wide text-[#f1e5d2]/90">
              Bapak/Ibu/Saudara/i
            </p>
            <p className="font-cormorant font-semibold text-2xl text-[#fffaf2] mt-1 mb-6 drop-shadow-[0_2px_10px_rgba(30,19,10,0.65)] break-words">
              {guestName}
            </p>

            <button
              type="button"
              onClick={handleOpenInvitation}
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-8 py-3 rounded-full bg-[#765d45]/92 hover:bg-[#5f4a36] text-[#fbf8f2] border border-[#e7d4b5]/45 shadow-[0_10px_28px_rgba(24,15,8,0.45)] backdrop-blur-sm transition-all duration-300 cursor-pointer active:scale-95"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#f6e6c8]/30 to-transparent group-hover:animate-shimmer pointer-events-none" />
              <svg
                className="w-4 h-4 text-[#f4e4c7]"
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
              <span className="font-montserrat text-xs font-medium tracking-[0.16em]">
                Open Invitation
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
