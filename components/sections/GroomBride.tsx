"use client";

import ScrollReveal from "../ui/ScrollReveal";
import { BaroqueOvalFrame, FloralSprayDivider } from "../ui/VintageOrnaments";
import { WEDDING_DATA } from "../../utils/weddingData";

export default function GroomBride() {
  const { bride, groom } = WEDDING_DATA;

  const profiles = [
    {
      roleTitle: "THE BRIDE",
      subtitle: "The pleasure of your company is requested at the marriage of",
      photo: bride.photo,
      fullName: bride.fullName,
      childOrder: bride.childOrder,
      fatherName: bride.fatherName,
      motherName: bride.motherName,
      instagram: bride.instagram,
    },
    {
      roleTitle: "THE GROOM",
      subtitle: "The pleasure of your company is requested at the marriage of",
      photo: groom.photo,
      fullName: groom.fullName,
      childOrder: groom.childOrder,
      fatherName: groom.fatherName,
      motherName: groom.motherName,
      instagram: groom.instagram,
    },
  ];

  return (
    <section className="px-6 py-16 border-t border-[#cbb89d]/45 text-center relative">
      <div className="flex flex-col gap-20">
        {profiles.map((person, index) => (
          <div key={person.roleTitle} className="flex flex-col items-center">
            {/* Role Header (Matching Vintage Cream Pages 3 & 4) */}
            <ScrollReveal direction="up" className="mb-6">
              <h2 className="font-cormorant italic text-[32px] tracking-[0.12em] text-[#6a523b] leading-none">
                {person.roleTitle}
              </h2>
              <p className="font-cormorant text-[15px] leading-snug text-[#5d4735] max-w-[270px] mx-auto mt-3">
                {person.subtitle}
              </p>
            </ScrollReveal>

            {/* Ornate Gold Baroque Oval Portrait */}
            <ScrollReveal direction="zoom" delay={120} className="my-2">
              <BaroqueOvalFrame
                src={person.photo}
                alt={person.fullName}
                sizeClass="w-[230px] h-[292px]"
              />
            </ScrollReveal>

            {/* Name, Parents & Instagram */}
            <ScrollReveal direction="up" delay={180} className="mt-6 flex flex-col items-center">
              <h3 className="font-cormorant font-semibold text-[32px] leading-tight text-[#5d4735]">
                {person.fullName}
              </h3>
              <p className="font-montserrat text-[12px] leading-relaxed text-[#6b5744] mt-3 max-w-[290px]">
                {person.childOrder}
                <br />
                <span className="font-medium text-[#4b392a]">{person.fatherName}</span>
                <br />
                dan{" "}
                <span className="font-medium text-[#4b392a]">{person.motherName}</span>
              </p>

              <a
                href={`https://instagram.com/${person.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#b89352]/45 bg-[#fcf9f2]/85 hover:bg-[#765d45] hover:text-[#fbf8f2] text-[#6a523b] text-[11px] tracking-wider transition-colors duration-300 shadow-xs"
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
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth={2} strokeLinecap="round" />
                </svg>
                <span>@{person.instagram}</span>
              </a>
            </ScrollReveal>

            {/* Delicate divider between Bride and Groom */}
            {index === 0 && (
              <div className="mt-14 flex flex-col items-center">
                <span className="font-alex-brush text-4xl text-[#b89352]/80">&amp;</span>
                <FloralSprayDivider className="mt-1" />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
