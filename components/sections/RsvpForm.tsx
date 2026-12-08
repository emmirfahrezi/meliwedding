"use client";

import ScrollReveal from "../ui/ScrollReveal";
import {
  VictorianCorners,
  VintagePostageStamp,
  WaxSealEmblem,
} from "../ui/VintageOrnaments";

interface RsvpFormState {
  name: string;
  guests: string;
  address: string;
  attending: string;
}

interface RsvpFormProps {
  rsvpForm: RsvpFormState;
  setRsvpForm: React.Dispatch<React.SetStateAction<RsvpFormState>>;
  rsvpSubmitted: boolean;
  handleRsvpSubmit: (e: React.FormEvent) => void;
}

export default function RsvpForm({
  rsvpForm,
  setRsvpForm,
  rsvpSubmitted,
  handleRsvpSubmit,
}: RsvpFormProps) {
  if (rsvpSubmitted) {
    return (
      <ScrollReveal direction="zoom">
        <div className="relative vintage-cardstock border-2 border-[#9e7840]/80 p-7 text-center">
          <VictorianCorners className="text-[#9e7840]/80" />
          <div className="mb-4 flex justify-center">
            <WaxSealEmblem size="md" initials="✓" />
          </div>
          <p className="font-cinzel text-[9.5px] tracking-[0.26em] uppercase text-[#7b312b]">
            Kartu Balasan Diterima
          </p>
          <h3 className="font-cormorant font-bold text-2xl text-[#3a281a] mt-1">
            Terima Kasih, {rsvpForm.name}!
          </h3>
          <p className="font-cormorant italic text-[15.5px] leading-relaxed text-[#553e2b] mt-2">
            {rsvpForm.attending === "Yes"
              ? `Konfirmasi kehadiran Anda (${rsvpForm.guests} tamu) telah tercatat dalam buku tamu kami. Kami sangat menantikan kehadiran Anda.`
              : "Terima kasih telah mengabari kami. Doa restu Anda tetap sangat berarti bagi hari bahagia kami."}
          </p>
        </div>
      </ScrollReveal>
    );
  }

  return (
    <ScrollReveal direction="up">
      {/* Vintage Reply Postcard ("CARTE POSTALE — R.S.V.P.") */}
      <form
        onSubmit={handleRsvpSubmit}
        className="relative vintage-cardstock border-2 border-[#9e7840]/75 p-5 pt-6 space-y-4"
      >
        <VictorianCorners className="text-[#9e7840]/75" />

        {/* Postcard Top Masthead + Perforated Postage Stamp */}
        <div className="flex items-start justify-between gap-3 border-b border-double border-[#bda37c] pb-3.5">
          <div className="text-left">
            <p className="font-cinzel text-[9px] tracking-[0.28em] uppercase text-[#7b312b]">
              Carte Postale &bull; Kartu Balasan
            </p>
            <h3 className="font-cinzel text-lg tracking-[0.16em] text-[#3a281a] mt-0.5">
              KONFIRMASI HADIR
            </h3>
            <p className="font-cormorant italic text-[13.5px] text-[#6d5239] mt-0.5">
              Mohon lengkapi kartu balasan berikut
            </p>
          </div>
          <VintagePostageStamp
            topText="R.S.V.P."
            centerText="A & K"
            bottomText="2027"
            className="-rotate-2 flex-shrink-0"
          />
        </div>

        {/* Nama (Ruled Vintage Input) */}
        <div>
          <label className="block font-cinzel text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#6d5239] mb-1">
            Nama Lengkap
          </label>
          <input
            type="text"
            required
            maxLength={60}
            value={rsvpForm.name}
            onChange={(e) => setRsvpForm({ ...rsvpForm, name: e.target.value })}
            placeholder="Tuliskan nama lengkap Anda..."
            className="w-full bg-transparent border-b border-dashed border-[#9e7840] focus:border-[#7b312b] focus:outline-none px-1 py-2 font-cormorant text-[17px] text-[#3a281a] placeholder:text-[#9c8469] placeholder:italic"
          />
        </div>

        {/* Jumlah Tamu */}
        <div>
          <label className="block font-cinzel text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#6d5239] mb-1">
            Jumlah Tamu
          </label>
          <select
            value={rsvpForm.guests}
            onChange={(e) => setRsvpForm({ ...rsvpForm, guests: e.target.value })}
            className="w-full bg-[#efe6d5]/70 border border-[#bfa57d] focus:border-[#7b312b] focus:outline-none px-3 py-2 text-sm text-[#3a281a] rounded-xs"
          >
            {["1", "2", "3", "4", "5"].map((num) => (
              <option key={num} value={num}>
                {num} Orang
              </option>
            ))}
          </select>
        </div>

        {/* Alamat / Domisili */}
        <div>
          <label className="block font-cinzel text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#6d5239] mb-1">
            Alamat / Kota Asal
          </label>
          <input
            type="text"
            maxLength={150}
            value={rsvpForm.address}
            onChange={(e) =>
              setRsvpForm({ ...rsvpForm, address: e.target.value })
            }
            placeholder="Kota atau alamat singkat (opsional)"
            className="w-full bg-transparent border-b border-dashed border-[#9e7840] focus:border-[#7b312b] focus:outline-none px-1 py-2 font-cormorant text-[17px] text-[#3a281a] placeholder:text-[#9c8469] placeholder:italic"
          />
        </div>

        {/* Konfirmasi Kehadiran */}
        <div>
          <label className="block font-cinzel text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#6d5239] mb-2">
            Apakah Anda Berkenan Hadir?
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { value: "Yes", label: "Ya, Saya Hadir" },
              { value: "No", label: "Berhalangan" },
            ].map((opt) => {
              const active = rsvpForm.attending === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    setRsvpForm({ ...rsvpForm, attending: opt.value })
                  }
                  className={`py-2.5 px-3 rounded-xs font-cinzel text-[10.5px] font-semibold tracking-[0.12em] uppercase border transition-all cursor-pointer ${
                    active
                      ? "bg-[#3a281a] text-[#f7ecd7] border-[#3a281a] shadow-sm"
                      : "bg-[#efe6d5]/70 text-[#553e2b] border-[#bfa57d] hover:border-[#7b312b]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          className="w-full mt-2 py-3 rounded-sm wax-seal-surface text-[#fbf4e8] font-cinzel text-[11px] font-semibold uppercase tracking-[0.22em] border border-[#e3bfae]/35 transition-transform active:scale-[0.99] cursor-pointer"
        >
          Kirim Kartu Balasan
        </button>
      </form>
    </ScrollReveal>
  );
}
