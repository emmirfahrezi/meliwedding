"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import ScrollReveal from "../ui/ScrollReveal";
import { VintageFleuronDivider } from "../ui/VintageOrnaments";
import { WEDDING_DATA } from "../../utils/weddingData";

interface CountDateProps {
  handleAddToCalendar: () => void;
}

export default function CountDate({ handleAddToCalendar }: CountDateProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const targetTime = new Date(WEDDING_DATA.eventIsoDate).getTime();

    const updateCountdown = () => {
      const now = Date.now();
      const diff = targetTime - now;

      if (diff <= 0) {
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  const countdownItems = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <section className="px-5 py-20 border-t border-double border-[#bda37c]/70 relative overflow-hidden">
      {/* Full-Bleed Romantic Vintage Couple Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/aset_gambar/story-4.webp"
          alt="Latar Foto Mempelai Save The Date"
          fill
          sizes="(max-width: 430px) 100vw, 430px"
          className="object-cover object-center vintage-photo-tone"
        />
        <div className="absolute inset-0 bg-[#23170f]/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1e130c]/75 via-[#2a1c12]/35 to-[#1e130c]/80" />
      </div>

      {/* 1930s Grand Vintage Almanac Ticket Floating Over Couple Backdrop */}
      <ScrollReveal direction="up" className="relative z-10">
        <div className="vintage-ticket p-4 drop-shadow-[0_22px_34px_rgba(18,10,5,0.48)]">
          {/* Inner Engraved Double Brass Border */}
          <div className="border-2 border-[#9e7840]/80 p-1">
            <div className="border border-dashed border-[#9e7840]/75 px-4 py-8 text-center">
              {/* Top Ticket Serial Bar */}
              <div className="flex items-center justify-between text-[8.5px] font-cinzel tracking-[0.22em] text-[#7c5d33] border-b border-[#c9b28d] pb-2.5 mb-5">
                <span>ADMIT ONE</span>
                <span>✦ {WEDDING_DATA.romanDate} ✦</span>
                <span>NO. 016</span>
              </div>

              <p className="font-cormorant italic text-base text-[#7b312b]">
                Menuju Hari Bahagia
              </p>
              <h2 className="font-cinzel text-[24px] tracking-[0.18em] text-[#3a281a] mt-1">
                SAVE THE DATE
              </h2>
              <p className="font-cormorant font-semibold text-lg text-[#553e2b] mt-1.5">
                {WEDDING_DATA.events.akad.dayDate}
              </p>

              <VintageFleuronDivider className="my-5" />

              {/* Antique Mechanical Split-Flap Counter Grid */}
              <div className="grid grid-cols-4 gap-2 max-w-[300px] mx-auto">
                {countdownItems.map((item) => (
                  <div key={item.label} className="flex flex-col items-center">
                    <div className="relative w-full py-3 rounded-sm bg-[#2b1e15] text-[#f7ecd7] border border-[#b8955c]/70 shadow-[0_6px_14px_rgba(32,19,10,0.28)] overflow-hidden">
                      <div className="absolute inset-x-0 top-1/2 h-[1px] bg-black/55 z-10 pointer-events-none" />
                      <div className="absolute inset-x-0 top-0 h-1/2 bg-white/[0.04] pointer-events-none" />
                      <span className="relative z-20 font-cinzel font-semibold text-[22px] leading-none tracking-wider">
                        {item.value}
                      </span>
                    </div>
                    <span className="font-cinzel text-[8.5px] tracking-[0.2em] uppercase text-[#6d5239] mt-2">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Ticket Perforation Line */}
              <div className="my-6 border-t border-dashed border-[#b5996e]" />

              {/* Vintage Burgundy Wax-Toned Calendar Button */}
              <button
                type="button"
                onClick={handleAddToCalendar}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-sm wax-seal-surface text-[#fbf4e8] font-cinzel text-[10.5px] font-semibold tracking-[0.2em] uppercase border border-[#e3bfae]/35 transition-transform active:scale-95 cursor-pointer"
              >
                <svg
                  className="w-3.5 h-3.5 text-[#f4d7cb]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.7}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span>Simpan ke Kalender</span>
              </button>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
