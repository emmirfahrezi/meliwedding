"use client";

import Image from "next/image";
import ScrollReveal from "../ui/ScrollReveal";
import {
  PhotoAlbumCorners,
  VintageFleuronDivider,
} from "../ui/VintageOrnaments";

// 100% unik — tidak duplikat dengan Cover, IntroQuote, GroomBride, maupun LoveStory
export const GALLERY_IMAGES: string[] = [
  "/aset_gambar/gallery-1.webp",
  "/aset_gambar/gallery-2.webp",
  "/aset_gambar/gallery-3.webp",
  "/aset_gambar/gallery-4.webp",
];

const ALBUM_CAPTIONS = [
  { frameNo: "FRAME 01A", caption: "Awal yang Abadi", isHero: true },
  { frameNo: "FRAME 02A", caption: "Langkah Bersama", isHero: false },
  { frameNo: "FRAME 03A", caption: "Janji Suci", isHero: false },
  { frameNo: "FRAME 04A", caption: "Dua Hati Satu Irama", isHero: true },
];

interface GalleryProps {
  setSelectedImage: (idx: number) => void;
}

export default function Gallery({ setSelectedImage }: GalleryProps) {
  return (
    <section className="px-5 py-16 border-t border-double border-[#bda37c]/70 relative">
      {/* Vintage Photo Album Masthead */}
      <ScrollReveal direction="up" className="text-center mb-8">
        <p className="font-cinzel text-[9.5px] uppercase tracking-[0.3em] text-[#7b312b]">
          Arsip Potret Klasik
        </p>
        <h2 className="font-cinzel text-[24px] tracking-[0.16em] text-[#3a281a] mt-1">
          ALBUM KENANGAN
        </h2>
        <div className="mt-2 inline-flex items-center gap-2 px-3 py-0.5 border border-[#b49664] bg-[#f6efe2] font-cinzel text-[9.5px] tracking-[0.2em] uppercase text-[#6d5239]">
          <span>{GALLERY_IMAGES.length} Potret Film</span>
        </div>
        <VintageFleuronDivider className="mt-4" />
      </ScrollReveal>

      {/* Mounted Polaroid / Album Collage Grid */}
      <div className="grid grid-cols-2 gap-3.5">
        {GALLERY_IMAGES.map((src, idx) => {
          const meta = ALBUM_CAPTIONS[idx];
          const isHero = meta.isHero;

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
                className="group relative block w-full text-left vintage-cardstock border border-[#bfa57d] p-2.5 pb-3 shadow-[0_10px_22px_rgba(48,32,18,0.14)] cursor-pointer transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="relative">
                  <PhotoAlbumCorners color="#4d3624" />
                  <div
                    className={`relative w-full overflow-hidden bg-[#ddd0b8] border border-[#c7ae85] ${
                      isHero ? "aspect-[4/5]" : "aspect-[3/4]"
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`Album Kenangan ${idx + 1} — ${meta.caption}`}
                      fill
                      sizes={
                        isHero
                          ? "(max-width: 430px) 90vw, 370px"
                          : "(max-width: 430px) 44vw, 180px"
                      }
                      className="object-cover object-center vintage-photo-tone transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 shadow-[inset_0_0_22px_rgba(46,29,15,0.28)] pointer-events-none" />
                  </div>
                </div>

                {/* Vintage Film-Sheet Footnote & Caption */}
                <div className="mt-2.5 flex items-baseline justify-between gap-2 px-0.5">
                  <span className="font-cormorant italic text-[14px] text-[#3a281a] truncate">
                    {meta.caption}
                  </span>
                  <span className="font-mono text-[8.5px] tracking-widest text-[#8a6d48] flex-shrink-0">
                    {meta.frameNo}
                  </span>
                </div>
              </button>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
