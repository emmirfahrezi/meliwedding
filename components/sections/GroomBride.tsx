"use client";

import ScrollReveal from "../ui/ScrollReveal";
import {
  VintageCabinetPortrait,
  VintageFleuronDivider,
  WaxSealEmblem,
} from "../ui/VintageOrnaments";
import { WEDDING_DATA } from "../../utils/weddingData";

export default function GroomBride() {
  const { bride, groom } = WEDDING_DATA;

  const profiles = [
    {
      label: "MEMPELAI WANITA",
      latinRole: "The Bride",
      nickname: bride.nickname,
      fullName: bride.fullName,
      childOrder: bride.childOrder,
      fatherName: bride.fatherName,
      motherName: bride.motherName,
      instagram: bride.instagram,
      photo: bride.photo,
      tilt: "left" as const,
      studioNote: "Potret Klasik — Mempelai Wanita",
    },
    {
      label: "MEMPELAI PRIA",
      latinRole: "The Groom",
      nickname: groom.nickname,
      fullName: groom.fullName,
      childOrder: groom.childOrder,
      fatherName: groom.fatherName,
      motherName: groom.motherName,
      instagram: groom.instagram,
      photo: groom.photo,
      tilt: "right" as const,
      studioNote: "Potret Klasik — Mempelai Pria",
    },
  ];

  return (
    <section className="px-5 py-16 border-t border-double border-[#bda37c]/70 text-center relative">
      {/* Editorial Section Masthead */}
      <ScrollReveal direction="up" className="mb-12">
        <p className="font-cinzel text-[9.5px] uppercase tracking-[0.3em] text-[#7b312b]">
          Bismillahirrahmanirrahim
        </p>
        <h2 className="font-cinzel text-[23px] tracking-[0.16em] text-[#3a281a] mt-1.5">
          KEDUA MEMPELAI
        </h2>
        <p className="font-cormorant italic text-[15px] leading-relaxed text-[#5e4631] max-w-[300px] mx-auto mt-2">
          Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan
          pernikahan putra-putri kami:
        </p>
        <VintageFleuronDivider className="mt-4" />
      </ScrollReveal>

      {/* Two Heirloom Studio Cabinet Portraits */}
      <div className="flex flex-col gap-14">
        {profiles.map((person, index) => (
          <div key={person.label} className="flex flex-col items-center">
            {/* Tilted 1920s Studio Cabinet Card */}
            <ScrollReveal direction="zoom" delay={80} className="w-full">
              <VintageCabinetPortrait
                src={person.photo}
                alt={person.fullName}
                caption={person.studioNote}
                tilt={person.tilt}
              />
            </ScrollReveal>

            {/* Engraved Nameplate & Lineage */}
            <ScrollReveal
              direction="up"
              delay={140}
              className="mt-6 w-full max-w-[315px] vintage-cardstock border border-[#c7ae85] px-5 py-5"
            >
              <span className="font-cinzel text-[9.5px] tracking-[0.28em] uppercase text-[#7b312b]">
                {person.label} &bull; {person.latinRole}
              </span>
              <h3 className="font-alex-brush text-[42px] leading-[1.1] text-[#3a281a] mt-1">
                {person.nickname}
              </h3>
              <p className="font-cinzel text-[13px] font-semibold tracking-[0.12em] text-[#553e2b] pb-3 border-b border-dashed border-[#c7ae85]">
                {person.fullName}
              </p>

              <p className="font-cormorant text-[15px] leading-relaxed text-[#5e4631] mt-3">
                {person.childOrder}
                <br />
                <span className="font-semibold text-[#3a281a]">
                  {person.fatherName}
                </span>
                <br />
                &amp;{" "}
                <span className="font-semibold text-[#3a281a]">
                  {person.motherName}
                </span>
              </p>

              <a
                href={`https://instagram.com/${person.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-sm border border-[#9e7840]/65 bg-[#efe6d5] hover:bg-[#3a281a] hover:text-[#f6efe2] text-[#553e2b] text-[11px] font-medium tracking-wider transition-colors duration-300"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <rect
                    x="2"
                    y="2"
                    width="20"
                    height="20"
                    rx="5"
                    ry="5"
                    strokeWidth={1.7}
                  />
                  <path
                    strokeWidth={1.7}
                    d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"
                  />
                  <line
                    x1="17.5"
                    y1="6.5"
                    x2="17.51"
                    y2="6.5"
                    strokeWidth={2}
                    strokeLinecap="round"
                  />
                </svg>
                <span>@{person.instagram}</span>
              </a>
            </ScrollReveal>

            {/* Crimson Wax Seal Ampersand Divider between Bride & Groom */}
            {index === 0 && (
              <div className="mt-12 flex items-center justify-center gap-4 w-full">
                <div className="h-[1px] flex-1 max-w-[90px] bg-gradient-to-r from-transparent to-[#9e7840]/70" />
                <WaxSealEmblem size="sm" initials="&" />
                <div className="h-[1px] flex-1 max-w-[90px] bg-gradient-to-l from-transparent to-[#9e7840]/70" />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
