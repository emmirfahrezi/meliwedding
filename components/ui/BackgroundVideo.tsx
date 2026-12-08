"use client";

import Image from "next/image";

export default function BackgroundVideo() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none flex justify-center overflow-hidden">
      <div className="relative w-full max-w-[430px] h-full heirloom-parchment">
        {/* Subtle aged botanical watercolor watermark over warm cotton parchment */}
        <Image
          src="/aset_gambar/bg-vintage-paper.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 430px) 100vw, 430px"
          className="object-cover object-right opacity-45 mix-blend-multiply"
        />
        {/* Aged sepia parchment edge patina */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(112,78,44,0.18)_100%)]" />
      </div>
    </div>
  );
}
