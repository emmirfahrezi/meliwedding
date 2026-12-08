"use client";

import Image from "next/image";

export default function BackgroundVideo() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none flex justify-center overflow-hidden">
      <div className="relative w-full max-w-[430px] h-full bg-[#f7f3e8]">
        {/* Seamless Vintage Cream Watercolor Paper & Peony Texture */}
        <Image
          src="/aset_gambar/bg-vintage-paper.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 430px) 100vw, 430px"
          className="object-cover object-right opacity-90"
        />
        {/* Soft warm parchment veil for high text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#f7f3e8]/30 via-transparent to-[#f3ece0]/45" />
      </div>
    </div>
  );
}
