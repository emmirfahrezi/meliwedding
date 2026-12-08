"use client";

import Image from "next/image";
import ScrollReveal from "../ui/ScrollReveal";
import {
  VictorianCorners,
  VintageFleuronDivider,
  WaxSealEmblem,
} from "../ui/VintageOrnaments";
import { WEDDING_DATA } from "../../utils/weddingData";

interface WeddingGiftProps {
  activeGift: string | null;
  setActiveGift: React.Dispatch<React.SetStateAction<string | null>>;
  copiedId: string | null;
  handleCopy: (text: string, id: string) => void;
}

export default function WeddingGift({
  activeGift,
  setActiveGift,
  copiedId,
  handleCopy,
}: WeddingGiftProps) {
  const { introText, accounts, physicalGift } = WEDDING_DATA.gifts;
  const isGiftAddressOpen = activeGift === "physical-gift";

  return (
    <section className="px-5 py-20 border-t border-double border-[#bda37c]/70 relative overflow-hidden">
      {/* Full-Bleed Sunlit Colonial Colonnade Couple Photo Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/aset_gambar/gallery-2.webp"
          alt="Latar Foto Mempelai Tanda Kasih"
          fill
          sizes="(max-width: 430px) 100vw, 430px"
          className="object-cover object-center vintage-photo-tone"
        />
        <div className="absolute inset-0 bg-[#241810]/58" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1e130c]/75 via-[#2a1c12]/38 to-[#1e130c]/78" />
      </div>

      {/* Antique Wax-Sealed Envelope & Keepsake Ledger Floating Over Photo */}
      <ScrollReveal direction="up" className="relative z-10">
        <div className="relative vintage-cardstock border-2 border-[#9e7840]/85 overflow-hidden shadow-[0_24px_48px_rgba(15,8,4,0.48)]">
          {/* Decorative Triangular Vintage Envelope Flap */}
          <div className="relative h-24 bg-[#e7dbc5] border-b border-[#bfa57d] flex items-end justify-center">
            <svg
              viewBox="0 0 400 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <polygon
                points="0,0 400,0 200,96"
                fill="#efe4d0"
                stroke="#b09162"
                strokeWidth="1.4"
              />
              <line
                x1="12"
                y1="4"
                x2="200"
                y2="90"
                stroke="#c9ad79"
                strokeWidth="0.8"
                strokeDasharray="3 3"
              />
              <line
                x1="388"
                y1="4"
                x2="200"
                y2="90"
                stroke="#c9ad79"
                strokeWidth="0.8"
                strokeDasharray="3 3"
              />
            </svg>
            <div className="relative z-10 translate-y-6">
              <WaxSealEmblem size="md" />
            </div>
          </div>

          <div className="relative px-6 pt-11 pb-8 text-center">
            <VictorianCorners className="text-[#9e7840]/70" />

            <p className="font-cinzel text-[9.5px] uppercase tracking-[0.28em] text-[#7b312b]">
              Amplop Digital &amp; Kado
            </p>
            <h2 className="font-cinzel text-[24px] tracking-[0.16em] text-[#3a281a] mt-1">
              TANDA KASIH
            </h2>
            <VintageFleuronDivider className="my-4" />

            <p className="font-cormorant italic text-[15px] leading-relaxed text-[#553e2b] max-w-[305px] mx-auto mb-7">
              {introText}
            </p>

            {/* Banker's Keepsake Ledger Rows */}
            <div className="space-y-4 text-left">
              {accounts.map((acc) => {
                const isCopied = copiedId === acc.id;
                return (
                  <div
                    key={acc.id}
                    className="relative bg-[#efe6d5]/85 border border-[#b99d73] p-4 shadow-inner"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#bfa57d] pb-2 mb-2.5">
                      <span className="font-cinzel text-xs font-bold tracking-[0.16em] text-[#3a281a]">
                        {acc.bankName}
                      </span>
                      <span className="font-cinzel text-[8.5px] tracking-[0.2em] uppercase text-[#7b312b]">
                        Transfer Bank
                      </span>
                    </div>

                    <p className="font-mono text-[17px] font-bold tracking-[0.1em] text-[#3a281a]">
                      {acc.accountNumber}
                    </p>
                    <p className="font-cormorant italic text-[15px] text-[#5e4631] mt-0.5">
                      a.n.{" "}
                      <span className="font-semibold not-italic text-[#3a281a]">
                        {acc.accountHolder}
                      </span>
                    </p>

                    <button
                      type="button"
                      onClick={() => handleCopy(acc.rawAccountNumber, acc.id)}
                      className={`mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xs font-cinzel text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer active:scale-95 ${
                        isCopied
                          ? "bg-emerald-800 text-[#fbf8f2]"
                          : "bg-[#3a281a] hover:bg-[#553b27] text-[#f7ecd7] border border-[#c9a76a]/50"
                      }`}
                    >
                      {isCopied ? "✓ Nomor Tersalin" : "Salin Rekening"}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Smooth CSS-Grid Accordion: Vintage Kraft Parcel Tag */}
            <div className="mt-6 pt-5 border-t border-dashed border-[#bfa57d]">
              <button
                type="button"
                onClick={() =>
                  setActiveGift(isGiftAddressOpen ? null : "physical-gift")
                }
                className="w-full flex items-center justify-between px-4 py-3 bg-[#e9dec9] hover:bg-[#e1d2b8] border border-[#b09162] text-[#3a281a] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2 font-cinzel text-[11px] font-semibold uppercase tracking-[0.16em]">
                  <svg
                    className="w-4 h-4 text-[#7b312b]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.7}
                      d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                    />
                  </svg>
                  Kirim Kado Fisik
                </span>
                <svg
                  className={`w-4 h-4 text-[#7b312b] transition-transform duration-300 ${
                    isGiftAddressOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity,padding] duration-500 ease-out ${
                  isGiftAddressOpen
                    ? "grid-rows-[1fr] opacity-100 pt-3"
                    : "grid-rows-[0fr] opacity-0 pt-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="bg-[#f3e9d6] border border-dashed border-[#9e7840] p-4 text-left space-y-1.5">
                    <p className="font-cinzel text-[9px] uppercase tracking-[0.22em] text-[#7b312b]">
                      Label Pengiriman Paket
                    </p>
                    <p className="font-cormorant font-bold text-base text-[#3a281a]">
                      Penerima: {physicalGift.recipientName}
                    </p>
                    <p className="font-montserrat text-[11.5px] text-[#5e4631]">
                      Telepon: {physicalGift.phone}
                    </p>
                    <p className="font-montserrat text-[11.5px] leading-relaxed text-[#4d3624]">
                      {physicalGift.address}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `${physicalGift.recipientName} (${physicalGift.phone}) - ${physicalGift.address}`,
                          "gift-address"
                        )
                      }
                      className={`mt-2.5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xs font-cinzel text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        copiedId === "gift-address"
                          ? "bg-emerald-800 text-white"
                          : "bg-[#3a281a] hover:bg-[#553b27] text-[#f7ecd7]"
                      }`}
                    >
                      {copiedId === "gift-address"
                        ? "✓ Alamat Tersalin"
                        : "Salin Alamat Kirim"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
