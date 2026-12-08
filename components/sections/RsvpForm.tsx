"use client";

import ScrollReveal from "../ui/ScrollReveal";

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
        <div className="rounded-2xl bg-[#fcf9f2]/95 border border-[#c7ab76] p-7 text-center shadow-[0_12px_28px_rgba(75,57,42,0.1)]">
          <div className="w-12 h-12 rounded-full bg-[#efe5d4] border border-[#c7ab76] mx-auto flex items-center justify-center mb-4">
            <svg
              className="w-6 h-6 text-[#765d45]"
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
          </div>
          <h3 className="font-cormorant font-semibold text-2xl text-[#5d4735]">
            Terima Kasih, {rsvpForm.name}!
          </h3>
          <p className="font-montserrat text-xs leading-relaxed text-[#6b5744] mt-2">
            {rsvpForm.attending === "Yes"
              ? `Konfirmasi kehadiran Anda (${rsvpForm.guests} tamu) telah kami terima. Kami sangat menantikan kehadiran Anda di hari bahagia kami.`
              : "Terima kasih telah mengonfirmasi. Doa restu Anda tetap sangat berarti bagi kami."}
          </p>
        </div>
      </ScrollReveal>
    );
  }

  return (
    <ScrollReveal direction="up">
      <form
        onSubmit={handleRsvpSubmit}
        className="rounded-2xl bg-[#fcf9f2]/92 border border-[#decfae] p-6 shadow-[0_10px_28px_rgba(75,57,42,0.08)] space-y-4"
      >
        <p className="text-center font-montserrat text-[12px] leading-relaxed text-[#6b5744] mb-2">
          Mohon kesediaan Bapak/Ibu/Saudara/i untuk mengisi konfirmasi kehadiran
          berikut agar kami dapat mempersiapkan penyambutan terbaik.
        </p>

        {/* Nama */}
        <div>
          <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#6a523b] mb-1.5">
            Nama Lengkap
          </label>
          <input
            type="text"
            required
            maxLength={60}
            value={rsvpForm.name}
            onChange={(e) => setRsvpForm({ ...rsvpForm, name: e.target.value })}
            placeholder="Masukkan nama Anda"
            className="w-full rounded-xl bg-[#f7f2e8] border border-[#d6c2a1] focus:border-[#765d45] focus:outline-none px-4 py-2.5 text-sm text-[#4b392a] placeholder:text-[#a28f7a]"
          />
        </div>

        {/* Jumlah Tamu */}
        <div>
          <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#6a523b] mb-1.5">
            Jumlah Tamu
          </label>
          <select
            value={rsvpForm.guests}
            onChange={(e) => setRsvpForm({ ...rsvpForm, guests: e.target.value })}
            className="w-full rounded-xl bg-[#f7f2e8] border border-[#d6c2a1] focus:border-[#765d45] focus:outline-none px-4 py-2.5 text-sm text-[#4b392a]"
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
          <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#6a523b] mb-1.5">
            Alamat / Domisili
          </label>
          <input
            type="text"
            maxLength={150}
            value={rsvpForm.address}
            onChange={(e) =>
              setRsvpForm({ ...rsvpForm, address: e.target.value })
            }
            placeholder="Kota atau alamat singkat (opsional)"
            className="w-full rounded-xl bg-[#f7f2e8] border border-[#d6c2a1] focus:border-[#765d45] focus:outline-none px-4 py-2.5 text-sm text-[#4b392a] placeholder:text-[#a28f7a]"
          />
        </div>

        {/* Konfirmasi Kehadiran */}
        <div>
          <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#6a523b] mb-2">
            Konfirmasi Kehadiran
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { value: "Yes", label: "Hadir" },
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
                  className={`py-2.5 px-3 rounded-xl text-xs font-medium tracking-wider border transition-all cursor-pointer ${
                    active
                      ? "bg-[#765d45] text-[#fbf8f2] border-[#765d45] shadow-sm"
                      : "bg-[#f7f2e8] text-[#6a523b] border-[#d6c2a1] hover:border-[#765d45]"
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
          className="w-full mt-2 py-3 rounded-full bg-[#765d45] hover:bg-[#5e4834] text-[#fbf8f2] text-xs font-medium uppercase tracking-[0.18em] shadow-[0_8px_18px_rgba(75,57,42,0.2)] border border-[#d7be89]/40 transition-all active:scale-[0.99] cursor-pointer"
        >
          Kirim Konfirmasi
        </button>
      </form>
    </ScrollReveal>
  );
}
