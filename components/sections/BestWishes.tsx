"use client";

import Image from "next/image";
import ScrollReveal from "../ui/ScrollReveal";
import {
  VictorianCorners,
  VintageFleuronDivider,
  WaxSealEmblem,
} from "../ui/VintageOrnaments";
import { WEDDING_DATA } from "../../utils/weddingData";

export interface WishItem {
  id: string;
  name: string;
  relation: string;
  message: string;
  time: string;
}

interface BestWishesProps {
  wishesList: WishItem[];
  newWishName: string;
  setNewWishName: React.Dispatch<React.SetStateAction<string>>;
  newWishRelation: string;
  setNewWishRelation: React.Dispatch<React.SetStateAction<string>>;
  newWishMessage: string;
  setNewWishMessage: React.Dispatch<React.SetStateAction<string>>;
  wishSuccess: boolean;
  handleWishSubmit: (e: React.FormEvent) => void;
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  itemsPerPage: number;
}

export default function BestWishes({
  wishesList,
  newWishName,
  setNewWishName,
  newWishRelation,
  setNewWishRelation,
  newWishMessage,
  setNewWishMessage,
  wishSuccess,
  handleWishSubmit,
  currentPage,
  setCurrentPage,
  itemsPerPage,
}: BestWishesProps) {
  const totalPages = Math.max(1, Math.ceil(wishesList.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedWishes = wishesList.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  const getInitials = (name: string) => {
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  };

  return (
    <>
      {/* ANTIQUE GUESTBOOK — BUKU TAMU & DOA */}
      <section className="px-5 py-16 border-t border-double border-[#bda37c]/70 relative">
        <ScrollReveal direction="up" className="text-center mb-8">
          <p className="font-cinzel text-[9.5px] uppercase tracking-[0.3em] text-[#7b312b]">
            Untaian Doa Restu
          </p>
          <h2 className="font-cinzel text-[24px] tracking-[0.16em] text-[#3a281a] mt-1">
            BUKU TAMU &amp; DOA
          </h2>
          <VintageFleuronDivider className="mt-4" />
        </ScrollReveal>

        {/* Lined Parchment Wish Form */}
        <ScrollReveal direction="up">
          <form
            onSubmit={handleWishSubmit}
            className="relative vintage-cardstock border border-[#b99d73] p-5 space-y-3.5"
          >
            <VictorianCorners className="text-[#9e7840]/70" />

            <div>
              <label className="block font-cinzel text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#6d5239] mb-1">
                Nama Pengirim
              </label>
              <input
                type="text"
                required
                maxLength={60}
                value={newWishName}
                onChange={(e) => setNewWishName(e.target.value)}
                placeholder="Nama lengkap atau panggilan..."
                className="w-full bg-transparent border-b border-dashed border-[#9e7840] focus:border-[#7b312b] focus:outline-none px-1 py-2 font-cormorant text-[17px] text-[#3a281a] placeholder:text-[#9c8469] placeholder:italic"
              />
            </div>

            <div>
              <label className="block font-cinzel text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#6d5239] mb-1">
                Hubungan
              </label>
              <select
                value={newWishRelation}
                onChange={(e) => setNewWishRelation(e.target.value)}
                className="w-full bg-[#efe6d5]/70 border border-[#bfa57d] focus:border-[#7b312b] focus:outline-none px-3 py-2 text-sm text-[#3a281a] rounded-xs"
              >
                <option value="Sahabat">Sahabat</option>
                <option value="Teman">Teman</option>
                <option value="Keluarga">Keluarga</option>
                <option value="Rekan Kerja">Rekan Kerja</option>
              </select>
            </div>

            <div>
              <label className="block font-cinzel text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#6d5239] mb-1">
                Ucapan &amp; Doa
              </label>
              <textarea
                required
                rows={3}
                maxLength={300}
                value={newWishMessage}
                onChange={(e) => setNewWishMessage(e.target.value)}
                placeholder="Tuliskan ucapan serta doa terbaik untuk Ayu & Kasep..."
                className="w-full vintage-lined-paper bg-[#f8f3e8]/70 border border-[#c7ae85] focus:border-[#7b312b] focus:outline-none px-3 py-2 font-cormorant italic text-[16px] leading-[28px] text-[#3a281a] placeholder:text-[#9c8469] resize-none"
              />
            </div>

            {wishSuccess && (
              <div className="bg-emerald-50 border border-emerald-300 px-3.5 py-2 text-xs text-emerald-900 text-center">
                Terima kasih! Ucapan &amp; doa Anda telah tertulis di buku tamu.
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded-sm bg-[#3a281a] hover:bg-[#553b27] text-[#f7ecd7] font-cinzel text-[10.5px] font-semibold uppercase tracking-[0.2em] border border-[#c9a76a]/50 transition-colors cursor-pointer"
            >
              Tuliskan Ucapan
            </button>
          </form>
        </ScrollReveal>

        {/* Paginated Guestbook Entries */}
        <div className="mt-7 space-y-3.5">
          {paginatedWishes.length === 0 ? (
            <div className="vintage-cardstock border border-dashed border-[#bfa57d] p-6 text-center font-cormorant italic text-base text-[#7c634b]">
              Jadilah yang pertama menuliskan doa restu untuk {WEDDING_DATA.coupleShort}.
            </div>
          ) : (
            paginatedWishes.map((wish) => (
              <div
                key={wish.id}
                className="vintage-cardstock border border-[#c7ae85] p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full wax-seal-surface text-[#f8e1d7] font-cinzel text-[11px] font-semibold flex items-center justify-center flex-shrink-0 border border-[#e3bfae]/40">
                    {getInitials(wish.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2 border-b border-dashed border-[#d2be9d] pb-1">
                      <h4 className="font-cormorant font-bold text-[19px] leading-tight text-[#3a281a] truncate">
                        {wish.name}
                      </h4>
                      <span className="font-mono text-[9.5px] text-[#8a6d48] flex-shrink-0">
                        {wish.time}
                      </span>
                    </div>
                    <span className="inline-block font-cinzel text-[8.5px] uppercase tracking-[0.18em] text-[#7b312b] mt-1">
                      {wish.relation}
                    </span>
                    <p className="font-cormorant italic text-[15.5px] leading-relaxed text-[#4d3624] mt-1.5 break-words">
                      &ldquo;{wish.message}&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-5 flex items-center justify-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-xs font-cinzel text-[10px] font-semibold border border-[#bfa57d] bg-[#f6efe2] text-[#553e2b] disabled:opacity-40 hover:bg-[#e8dcc7] cursor-pointer disabled:cursor-not-allowed"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 rounded-xs font-cinzel text-[11px] font-semibold border transition-colors cursor-pointer ${
                  page === safePage
                    ? "bg-[#7b312b] text-[#fbf4e8] border-[#7b312b]"
                    : "bg-[#f6efe2] text-[#553e2b] border-[#bfa57d] hover:bg-[#e8dcc7]"
                }`}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 rounded-xs font-cinzel text-[10px] font-semibold border border-[#bfa57d] bg-[#f6efe2] text-[#553e2b] disabled:opacity-40 hover:bg-[#e8dcc7] cursor-pointer disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </section>

      {/* HEIRLOOM CLOSING FINALE OVER DREAMY COUPLE PHOTO & GARDEN FOUNTAIN */}
      <section className="relative pt-16 pb-0 text-center border-t border-double border-[#bda37c]/75 overflow-hidden bg-[#231811]">
        {/* Romantic Couple Portrait Backdrop Dissolving Into Warm Cream Fountain */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/aset_gambar/story-3.webp"
            alt={`Potret Penutup ${WEDDING_DATA.coupleShort}`}
            fill
            sizes="(max-width: 430px) 100vw, 430px"
            className="object-cover object-top vintage-photo-tone"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1f140d]/72 via-[#24170f]/68 to-[#24170f]/82" />
          <div className="absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-[#f4ece0] via-[#f4ece0]/95 to-transparent" />
        </div>

        <ScrollReveal
          direction="up"
          className="relative z-10 px-7 flex flex-col items-center text-[#fbf4e6]"
        >
          <WaxSealEmblem size="lg" className="mb-5" />

          <p className="font-cinzel text-[9.5px] uppercase tracking-[0.3em] text-[#ecd5aa] mb-3">
            Terima Kasih
          </p>

          <p className="font-cormorant italic text-[17px] leading-[1.72] text-[#fff8ec] drop-shadow-[0_2px_8px_rgba(24,14,7,0.6)] max-w-[315px]">
            {WEDDING_DATA.closing.message}
          </p>

          <VintageFleuronDivider className="my-5 w-full" />

          <p className="font-cinzel text-[9.5px] tracking-[0.26em] uppercase text-[#edd7ae]">
            Kami Yang Berbahagia
          </p>
          <h3 className="font-alex-brush text-[52px] leading-[1.1] text-[#fff8ec] drop-shadow-[0_4px_14px_rgba(24,14,7,0.7)] mt-1">
            {WEDDING_DATA.coupleShort}
          </h3>
          <p className="font-cinzel text-[10px] tracking-[0.3em] text-[#f0dab1] mt-1">
            {WEDDING_DATA.romanDate}
          </p>
        </ScrollReveal>

        {/* Seamless Vintage Watercolor Classical Garden Fountain */}
        <div className="relative z-10 w-full aspect-[16/9] mt-8">
          <Image
            src="/aset_gambar/ornament-fountain.webp"
            alt="Ilustrasi Air Mancur Taman Klasik"
            fill
            sizes="(max-width: 430px) 100vw, 430px"
            className="object-cover object-bottom sepia-[0.14]"
          />
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#f4ece0] to-transparent pointer-events-none" />
        </div>
      </section>
    </>
  );
}
