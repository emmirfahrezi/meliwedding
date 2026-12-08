"use client";

import ScrollReveal from "../ui/ScrollReveal";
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
    <section className="px-5 py-16 border-t border-[#cbb89d]/45 relative overflow-hidden vintage-courtyard-bg">
      {/* Soft Painterly Archway Silhouette Backdrop (Evoking Vintage Cream Page 8) */}
      <svg
        viewBox="0 0 430 560"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
        aria-hidden="true"
      >
        <path
          d="M30 560 L30 160 C30 55, 115 20, 215 20 C315 20, 400 55, 400 160 L400 560 Z"
          fill="none"
          stroke="#7c6753"
          strokeWidth="2"
        />
        <rect x="0" y="0" width="42" height="560" fill="#b7a48e" fillOpacity="0.35" />
        <rect x="388" y="0" width="42" height="560" fill="#b7a48e" fillOpacity="0.35" />
        <rect x="0" y="490" width="430" height="70" fill="#9b8975" fillOpacity="0.28" />
      </svg>

      {/* Crisp Floating Ivory Card (Matching Vintage Cream Page 8) */}
      <ScrollReveal direction="up" className="relative z-10">
        <div className="rounded-xl bg-[#fdfbf7]/96 border border-[#ded1bc] px-6 py-9 shadow-[0_18px_42px_rgba(58,41,25,0.18)] text-center">
          <h2 className="font-cinzel text-[24px] tracking-[0.16em] text-[#5d4735]">
            TANDA KASIH
          </h2>
          <div className="w-12 h-[1px] bg-[#b89352]/70 mx-auto mt-2.5 mb-4" />
          <p className="font-montserrat text-[12px] leading-relaxed text-[#6b5744] max-w-[300px] mx-auto mb-8">
            {introText}
          </p>

          {/* Digital Envelope Bank Rows (Matching Page 8 Layout) */}
          <div className="space-y-7">
            {accounts.map((acc) => {
              const isCopied = copiedId === acc.id;
              return (
                <div
                  key={acc.id}
                  className="flex items-center justify-between gap-4 pb-6 border-b border-[#e8dcc8] last:border-b-0 last:pb-0 text-left"
                >
                  {/* Clean Bank Identity Pill */}
                  <div className="w-[96px] flex-shrink-0 flex flex-col items-center justify-center py-2.5 px-2 rounded-lg bg-[#f6f1e7] border border-[#e2d4be]">
                    <span
                      className="font-cinzel font-bold text-sm tracking-wider"
                      style={{ color: acc.accentColor }}
                    >
                      {acc.bankName}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.18em] text-[#8a7259] mt-0.5">
                      Transfer
                    </span>
                  </div>

                  {/* Account Details & Copy Pill Button */}
                  <div className="flex-1 min-w-0">
                    <p className="font-mono font-semibold text-[16px] tracking-wider text-[#3f2f21] break-all">
                      {acc.accountNumber}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopy(acc.accountNumber, acc.id)}
                      className={`mt-2 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md text-[11px] font-medium tracking-wide transition-all cursor-pointer active:scale-95 ${
                        isCopied
                          ? "bg-emerald-700 text-white"
                          : "bg-[#765d45] hover:bg-[#5e4834] text-[#fbf8f2]"
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span>Tersalin!</span>
                        </>
                      ) : (
                        <>
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.8}
                              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                            />
                          </svg>
                          <span>Salin Rekening</span>
                        </>
                      )}
                    </button>
                    <p className="font-montserrat text-[11.5px] text-[#6b5744] mt-1.5">
                      {acc.bankLabel}: a.n.{" "}
                      <span className="font-medium text-[#4b392a]">
                        {acc.accountHolder}
                      </span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Smooth CSS-Grid Accordion: Kirim Kado Fisik */}
          <div className="mt-7 pt-6 border-t border-[#e2d4be]">
            <button
              type="button"
              onClick={() =>
                setActiveGift(isGiftAddressOpen ? null : "physical-gift")
              }
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-[#f5efe4] hover:bg-[#eee4d4] border border-[#d8c7af] text-[#5d4735] transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
                <svg
                  className="w-4 h-4 text-[#765d45]"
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
                className={`w-4 h-4 text-[#765d45] transition-transform duration-300 ${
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
                <div className="rounded-xl bg-[#f8f3ea] border border-[#e2d4be] p-4 text-left space-y-1.5">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#8a7259]">
                    Alamat Pengiriman Kado
                  </p>
                  <p className="text-xs font-semibold text-[#4b392a]">
                    Penerima: {physicalGift.recipientName}
                  </p>
                  <p className="text-xs text-[#6b5744]">
                    No. HP: {physicalGift.phone}
                  </p>
                  <p className="text-xs leading-relaxed text-[#5d4735]">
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
                    className={`mt-2.5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                      copiedId === "gift-address"
                        ? "bg-emerald-700 text-white"
                        : "bg-[#765d45] hover:bg-[#5e4834] text-[#fbf8f2]"
                    }`}
                  >
                    {copiedId === "gift-address"
                      ? "Alamat Tersalin!"
                      : "Salin Alamat Kirim"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
