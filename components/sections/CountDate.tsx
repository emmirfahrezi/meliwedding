"use client";

import { useEffect, useState } from "react";
import ScrollReveal from "../ui/ScrollReveal";
import { DoveDivider, DustyMauveCorner } from "../ui/VintageOrnaments";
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

  const { akad, resepsi } = WEDDING_DATA.events;

  const countdownItems = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <section className="px-5 py-16 border-t border-[#cbb89d]/45 relative">
      <ScrollReveal direction="up" className="relative">
        {/* Dusty Mauve Botanical Top Corners (Matching Page 5) */}
        <DustyMauveCorner side="left" />
        <DustyMauveCorner side="right" />

        {/* Arch Schedule & Countdown Card */}
        <div className="relative rounded-t-[195px] rounded-b-[185px] border-[1.5px] border-[#6a523b]/65 bg-[#fcf9f2]/88 px-6 pt-16 pb-14 text-center shadow-[0_14px_38px_rgba(75,57,42,0.08)]">
          {/* Subtle inner hairline border */}
          <div className="absolute inset-2 rounded-t-[188px] rounded-b-[178px] border border-[#c8ae7d]/35 pointer-events-none" />

          {/* AKAD NIKAH */}
          <div className="relative z-10">
            <h2 className="font-cinzel text-[26px] tracking-[0.12em] text-[#5d4735]">
              {akad.title}
            </h2>
            <p className="font-cormorant font-semibold text-[19px] text-[#4b392a] mt-3">
              {akad.dayDate}
            </p>
            <p className="font-montserrat text-[13px] text-[#6b5744] mt-1">
              {akad.time}
            </p>
            <p className="font-cormorant font-semibold text-[18px] text-[#5d4735] mt-2">
              {akad.venue}
            </p>
          </div>

          {/* Dove Divider */}
          <DoveDivider className="my-7" />

          {/* RESEPSI */}
          <div className="relative z-10">
            <h2 className="font-cinzel text-[26px] tracking-[0.12em] text-[#5d4735]">
              {resepsi.title}
            </h2>
            <p className="font-cormorant font-semibold text-[19px] text-[#4b392a] mt-3">
              {resepsi.dayDate}
            </p>
            <p className="font-montserrat text-[13px] text-[#6b5744] mt-1">
              {resepsi.time}
            </p>
            <p className="font-cormorant font-semibold text-[18px] text-[#5d4735] mt-2">
              {resepsi.venue}
            </p>
          </div>

          {/* Dove Divider */}
          <DoveDivider className="my-7" />

          {/* 4 Warm Brown Countdown Boxes (Matching Page 5) */}
          <div className="relative z-10 grid grid-cols-4 gap-2.5 max-w-[295px] mx-auto">
            {countdownItems.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center justify-center py-3 px-1.5 rounded-xl bg-[#765d45] text-[#fbf8f2] shadow-[0_6px_14px_rgba(75,57,42,0.22)] border border-[#c7ab76]/35"
              >
                <span className="font-cormorant font-semibold text-[26px] leading-none tracking-wider">
                  {item.value}
                </span>
                <span className="font-montserrat text-[10px] tracking-wider text-[#efe3ce] mt-1">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Add to Calendar Pill Button */}
          <div className="relative z-10 mt-7">
            <button
              type="button"
              onClick={handleAddToCalendar}
              className="inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-full bg-[#765d45] hover:bg-[#5e4834] text-[#fbf8f2] text-xs font-medium tracking-[0.1em] shadow-[0_6px_16px_rgba(75,57,42,0.22)] border border-[#d7be89]/40 transition-all active:scale-95 cursor-pointer"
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
                  strokeWidth={1.7}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>Add to Calendar</span>
            </button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
