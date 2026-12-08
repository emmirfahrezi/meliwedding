"use client";

import { WEDDING_DATA } from "../../utils/weddingData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-6 py-5 border-t border-[#d8c7af]/70 bg-[#efe7d9] text-center">
      <p className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-[#6a523b]">
        &copy; {year} {WEDDING_DATA.coupleShort} &middot; {WEDDING_DATA.closing.studioName}
      </p>
    </footer>
  );
}
