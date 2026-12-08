"use client";

import Image from "next/image";
import ScrollReveal from "../ui/ScrollReveal";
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
      {/* BEST WISHES SECTION */}
      <section className="px-6 py-16 border-t border-[#cbb89d]/45 relative">
        <ScrollReveal direction="up" className="text-center mb-8">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#8a7259]">
            Prayers &amp; Blessings
          </p>
          <h2 className="font-cinzel text-[24px] tracking-[0.16em] text-[#5d4735] mt-1">
            BEST WISHES
          </h2>
          <div className="w-14 h-[1px] bg-[#b89352]/65 mx-auto mt-3" />
        </ScrollReveal>

        {/* Form Ucapan */}
        <ScrollReveal direction="up">
          <form
            onSubmit={handleWishSubmit}
            className="rounded-2xl bg-[#fcf9f2]/92 border border-[#decfae] p-5 shadow-[0_10px_28px_rgba(75,57,42,0.08)] space-y-3.5"
          >
            <div>
              <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#6a523b] mb-1">
                Nama Anda
              </label>
              <input
                type="text"
                required
                maxLength={60}
                value={newWishName}
                onChange={(e) => setNewWishName(e.target.value)}
                placeholder="Nama lengkap atau panggilan"
                className="w-full rounded-xl bg-[#f7f2e8] border border-[#d6c2a1] focus:border-[#765d45] focus:outline-none px-3.5 py-2.5 text-sm text-[#4b392a] placeholder:text-[#a28f7a]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#6a523b] mb-1">
                Hubungan
              </label>
              <select
                value={newWishRelation}
                onChange={(e) => setNewWishRelation(e.target.value)}
                className="w-full rounded-xl bg-[#f7f2e8] border border-[#d6c2a1] focus:border-[#765d45] focus:outline-none px-3.5 py-2.5 text-sm text-[#4b392a]"
              >
                <option value="Sahabat">Sahabat</option>
                <option value="Teman">Teman</option>
                <option value="Keluarga">Keluarga</option>
                <option value="Rekan Kerja">Rekan Kerja</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#6a523b] mb-1">
                Ucapan &amp; Doa
              </label>
              <textarea
                required
                rows={3}
                maxLength={300}
                value={newWishMessage}
                onChange={(e) => setNewWishMessage(e.target.value)}
                placeholder="Tuliskan ucapan serta doa terbaik untuk kedua mempelai..."
                className="w-full rounded-xl bg-[#f7f2e8] border border-[#d6c2a1] focus:border-[#765d45] focus:outline-none px-3.5 py-2.5 text-sm text-[#4b392a] placeholder:text-[#a28f7a] resize-none"
              />
            </div>

            {wishSuccess && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-xs text-emerald-800 text-center">
                Terima kasih! Ucapan &amp; doa Anda telah ditambahkan.
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-[#765d45] hover:bg-[#5e4834] text-[#fbf8f2] text-xs font-medium uppercase tracking-[0.16em] shadow-[0_6px_16px_rgba(75,57,42,0.18)] border border-[#d7be89]/40 transition-all active:scale-[0.99] cursor-pointer"
            >
              Kirim Ucapan
            </button>
          </form>
        </ScrollReveal>

        {/* Live Paginated Wishes List */}
        <div className="mt-7 space-y-3">
          {paginatedWishes.length === 0 ? (
            <div className="rounded-2xl bg-[#fcf9f2]/80 border border-[#e2d4be] p-6 text-center text-xs text-[#8a7259]">
              Jadilah yang pertama menuliskan ucapan &amp; doa restu untuk{" "}
              {WEDDING_DATA.coupleShort}.
            </div>
          ) : (
            paginatedWishes.map((wish) => (
              <div
                key={wish.id}
                className="rounded-2xl bg-[#fcf9f2]/92 border border-[#e2d4be] p-4 shadow-[0_4px_14px_rgba(75,57,42,0.05)]"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#765d45] text-[#fbf8f2] font-cinzel text-xs font-semibold flex items-center justify-center flex-shrink-0 border border-[#d7be89]/50">
                    {getInitials(wish.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-cormorant font-semibold text-lg leading-tight text-[#4b392a] truncate">
                        {wish.name}
                      </h4>
                      <span className="text-[10px] text-[#96826e] flex-shrink-0">
                        {wish.time}
                      </span>
                    </div>
                    <span className="inline-block text-[9.5px] uppercase tracking-[0.15em] text-[#8a7259] bg-[#f1e8d8] px-2 py-0.5 rounded-full mt-0.5">
                      {wish.relation}
                    </span>
                    <p className="font-montserrat text-[12px] leading-relaxed text-[#5d4735] mt-2 break-words">
                      &ldquo;{wish.message}&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-5 flex items-center justify-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-lg text-[11px] font-medium border border-[#d6c2a1] bg-[#fcf9f2] text-[#6a523b] disabled:opacity-40 hover:bg-[#efe6d6] cursor-pointer disabled:cursor-not-allowed"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                  page === safePage
                    ? "bg-[#765d45] text-[#fbf8f2] border-[#765d45]"
                    : "bg-[#fcf9f2] text-[#6a523b] border-[#d6c2a1] hover:bg-[#efe6d6]"
                }`}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 rounded-lg text-[11px] font-medium border border-[#d6c2a1] bg-[#fcf9f2] text-[#6a523b] disabled:opacity-40 hover:bg-[#efe6d6] cursor-pointer disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </section>

      {/* CLOSING THANK YOU & ANTIQUE FOUNTAIN ILLUSTRATION (Matching Vintage Cream Page 9) */}
      <section className="pt-14 pb-0 text-center bg-[#f7f4ea] border-t border-[#cbb89d]/45 overflow-hidden">
        <ScrollReveal direction="up" className="px-7 flex flex-col items-center">
          {/* Monogram Medallion */}
          <div className="w-16 h-16 rounded-full border border-[#c2a062]/70 bg-[#fcf9f2] shadow-sm flex items-center justify-center mb-6">
            <span className="font-cinzel text-sm tracking-widest text-[#6a523b]">
              {WEDDING_DATA.coupleInitials}
            </span>
          </div>

          <p className="font-cormorant text-[16px] leading-[1.7] text-[#4b392a] max-w-[310px]">
            {WEDDING_DATA.closing.message}
          </p>

          <h3 className="font-alex-brush text-[42px] leading-tight text-[#6a523b] mt-6">
            {WEDDING_DATA.coupleShort}
          </h3>

          <div className="mt-7 flex flex-col items-center">
            <p className="font-montserrat text-[10px] tracking-[0.2em] uppercase text-[#8a7259]">
              {WEDDING_DATA.closing.brandLabel}
            </p>
            <span className="font-cormorant italic text-lg text-[#9a7b49] mt-0.5">
              {WEDDING_DATA.closing.studioName}
            </span>
          </div>
        </ScrollReveal>

        {/* Romantic Vintage Watercolor Garden Fountain & Wildflower Border */}
        <div className="relative w-full aspect-[16/9] mt-4">
          <Image
            src="/aset_gambar/ornament-fountain.webp"
            alt="Vintage Classical Garden Fountain Ornament"
            fill
            sizes="(max-width: 430px) 100vw, 430px"
            className="object-cover object-bottom"
          />
          <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#f7f4ea] to-transparent pointer-events-none" />
        </div>
      </section>
    </>
  );
}
