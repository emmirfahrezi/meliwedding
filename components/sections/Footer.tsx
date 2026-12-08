"use client";

import { WEDDING_DATA } from "../../utils/weddingData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-6 py-5 border-t border-[#c9a76a]/25 bg-[#160d07] text-center">
      <p className="font-cinzel text-[9.5px] tracking-[0.24em] uppercase text-[#d9c095]/85">
        &copy; {year} {WEDDING_DATA.coupleShort} &bull; {WEDDING_DATA.closing.studioName}
      </p>
    </footer>
  );
}
