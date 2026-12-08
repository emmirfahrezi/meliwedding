"use client";

import Image from "next/image";
import ScrollReveal from "../ui/ScrollReveal";

// 100% unik — tidak duplikat dengan Cover, Quote, GroomBride, maupun LoveStory
export const GALLERY_IMAGES: string[] = [
  "/aset_gambar/gallery-1.webp",
  "/aset_gambar/gallery-2.webp",
  "/aset_gambar/gallery-3.webp",
  "/aset_gambar/gallery-4.webp",
];

const CARD_METAS: Record<
  number,
  { eyebrow: string; title: string; isHero: boolean }
> = {
  0: {
    eyebrow: "THE PORTRAIT",
    title: "A Timeless Beginning",
    isHero: true,
  },
  3: {
    eyebrow: "SACRED LOVE",
    title: "Two Souls, One Rhythm",
    isHero: true,
  },
};

interface GalleryProps {
  setSelectedImage: (idx: number) => void;
}

export default function Gallery({ setSelectedImage }: GalleryProps) {
  return (
    <section className="px-5 py-16 border-t border-[#cbb89d]/45 relative">
      {/* Header matching Vintage Cream Page 7 ("OUR MEMORIES") */}
      <ScrollReveal direction="up" className="text-center mb-8">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[#8a7259]">
          Captured Timelessly
        </p>
        <h2 className="font-cinzel text-[26px] tracking-[0.18em] text-[#5d4735] mt-1">
          OUR MEMORIES
        </h2>
        <div className="mt-3 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f0e7d8] border border-[#d6c2a1] text-[10px] tracking-[0.18em] uppercase text-[#765d45]">
          <span>{GALLERY_IMAGES.length} Moments</span>
        </div>
      </ScrollReveal>

      {/* Editorial 2-Column Vintage Bento Collage Grid */}
      <div className="grid grid-cols-2 gap-3">
        {GALLERY_IMAGES.map((src, idx) => {
          const meta = CARD_METAS[idx];
          const isHero = Boolean(meta?.isHero);

          return (
            <ScrollReveal
              key={src}
              direction="zoom"
              delay={idx * 70}
              className={isHero ? "col-span-2" : "col-span-1"}
            >
              <button
                type="button"
                onClick={() => setSelectedImage(idx)}
                className={`group relative block w-full overflow-hidden text-left bg-[#e6dccb] shadow-[0_8px_22px_rgba(75,57,42,0.12)] cursor-pointer ${
                  isHero
                    ? "aspect-[4/5] rounded-2xl border border-[#c7ab76]/70"
                    : "aspect-[3/4] rounded-xl border border-[#d8c7af]"
                }`}
              >
                <Image
                  src={src}
                  alt={`Our Memories ${idx + 1}`}
                  fill
                  sizes={
                    isHero
                      ? "(max-width: 430px) 92vw, 390px"
                      : "(max-width: 430px) 46vw, 190px"
                  }
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                {/* Subtle warm vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2b1f15]/60 via-transparent to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

                {/* Hero Card Ornaments & Editorial Caption */}
                {isHero && meta && (
                  <>
                    <span className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#f2dec0]/75 pointer-events-none" />
                    <span className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#f2dec0]/75 pointer-events-none" />
                    <span className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#f2dec0]/75 pointer-events-none" />
                    <span className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#f2dec0]/75 pointer-events-none" />

                    <div className="absolute inset-x-4 bottom-4 flex items-end justify-between text-[#fbf8f2]">
                      <div>
                        <p className="text-[9px] tracking-[0.26em] uppercase text-[#edd8b5]">
                          {meta.eyebrow}
                        </p>
                        <p className="font-cormorant italic text-xl leading-tight mt-0.5">
                          {meta.title}
                        </p>
                      </div>
                      <span className="w-8 h-8 rounded-full bg-[#765d45]/80 border border-[#edd8b5]/50 flex items-center justify-center backdrop-blur-xs">
                        <svg
                          className="w-3.5 h-3.5 text-[#fbf8f2]"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.8}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                          />
                        </svg>
                      </span>
                    </div>
                  </>
                )}
              </button>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
