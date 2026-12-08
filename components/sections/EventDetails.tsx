"use client";

import ScrollReveal from "../ui/ScrollReveal";
import {
  VictorianCorners,
  VintageFleuronDivider,
} from "../ui/VintageOrnaments";
import { WEDDING_DATA } from "../../utils/weddingData";

export default function EventDetails() {
  const { akad, resepsi, mapsEmbedUrl, primaryLocationLabel, primaryMapsUrl } =
    WEDDING_DATA.events;

  const eventCards = [akad, resepsi];

  return (
    <section className="px-5 py-16 border-t border-double border-[#bda37c]/70 relative">
      {/* Section Header */}
      <ScrollReveal direction="up" className="text-center mb-10">
        <p className="font-cinzel text-[9.5px] uppercase tracking-[0.3em] text-[#7b312b]">
          Rangkaian Acara
        </p>
        <h2 className="font-cinzel text-[24px] tracking-[0.16em] text-[#3a281a] mt-1">
          WAKTU &amp; TEMPAT
        </h2>
        <VintageFleuronDivider className="mt-4" />
      </ScrollReveal>

      {/* Two Engraved Letterpress Event Cards */}
      <div className="space-y-6">
        {eventCards.map((ev, idx) => (
          <ScrollReveal key={ev.title} direction="up" delay={idx * 90}>
            <div className="relative vintage-cardstock border border-[#b99d73] px-6 py-7 text-center">
              <VictorianCorners className="text-[#9e7840]/80" />

              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#9e7840] bg-[#efe6d5] font-cinzel text-xs font-semibold text-[#7b312b] mb-3">
                {ev.romanNumeral}
              </span>

              <h3 className="font-cinzel text-[20px] tracking-[0.16em] text-[#3a281a]">
                {ev.title}
              </h3>

              <div className="my-3.5 py-2.5 border-y border-dashed border-[#c7ae85]">
                <p className="font-cormorant font-bold text-[19px] text-[#3a281a]">
                  {ev.dayDate}
                </p>
                <p className="font-montserrat text-[12px] font-medium tracking-wider text-[#7b312b] mt-1">
                  {ev.time}
                </p>
              </div>

              <p className="font-cormorant font-bold text-[18px] text-[#3a281a]">
                {ev.venue}
              </p>
              <p className="font-montserrat text-[11.5px] leading-relaxed text-[#624a34] mt-1">
                {ev.address}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Antique Sepia Cartography Map Frame */}
      <ScrollReveal direction="up" delay={140} className="mt-8">
        <div className="relative vintage-cardstock border-2 border-[#9e7840]/80 p-3.5 text-center">
          {/* Compass Rose Cartography Header */}
          <div className="flex items-center justify-between px-1 pb-2.5 mb-2.5 border-b border-[#c9b28d]">
            <span className="font-cinzel text-[9.5px] tracking-[0.22em] uppercase text-[#6d5239]">
              PETA LOKASI ACARA
            </span>
            {/* Classic Compass Rose SVG */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              className="text-[#7b312b]"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
              <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill="currentColor" fillOpacity="0.85" />
              <circle cx="12" cy="12" r="1.8" fill="#f6efe2" />
            </svg>
          </div>

          {/* Sepia-Tinted Map Viewport */}
          <div className="relative border border-[#9e7840]/70 overflow-hidden bg-[#e5d8c1]">
            <iframe
              title="Peta Lokasi Pernikahan Ayu & Kasep"
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[215px] border-0 vintage-map-tone"
            />
          </div>

          <p className="font-cormorant italic text-[14.5px] leading-snug text-[#553e2b] mt-3.5 px-2">
            {primaryLocationLabel}
          </p>

          <a
            href={primaryMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-sm bg-[#3a281a] hover:bg-[#553b27] text-[#f7ecd7] font-cinzel text-[10.5px] font-semibold tracking-[0.18em] uppercase border border-[#c9a76a]/55 transition-colors"
          >
            <svg
              className="w-3.5 h-3.5 text-[#d9bc86]"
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
            <span>Buka Peta Lokasi</span>
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}
