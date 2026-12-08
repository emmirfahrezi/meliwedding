"use client";

import { WEDDING_DATA } from "../../utils/weddingData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-6 py-5 border-t border-double border-[#bda37c] bg-[#e6dac4] text-center">
      <p className="font-cinzel text-[9.5px] tracking-[0.22em] uppercase text-[#553e2b]">
        &copy; {year} {WEDDING_DATA.coupleShort} &bull; {WEDDING_DATA.closing.studioName}
      </p>
    </footer>
  );
}
