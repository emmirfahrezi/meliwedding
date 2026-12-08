"use client";

import { WaxSealEmblem } from "./VintageOrnaments";

interface CurtainProps {
  stage: "cover" | "sliding-up" | "curtain-opening" | "opened";
  isCurtainOpen: boolean;
}

export default function Curtain({ stage, isCurtainOpen }: CurtainProps) {
  if (stage === "opened") return null;

  return (
    <div className="fixed inset-0 z-40 pointer-events-none flex justify-center">
      <div className="relative w-full max-w-[430px] h-full overflow-hidden flex">
        {/* Left Aged Damask Linen Curtain */}
        <div
          className={`relative w-1/2 h-full curtain-panel-left gold-edge-left transition-transform duration-[1250ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
            isCurtainOpen ? "-translate-x-full" : "translate-x-0"
          }`}
        >
          <div className="absolute top-0 right-0 w-[2px] h-full bg-gradient-to-b from-[#c9a76a]/45 via-[#8e6a32]/90 to-[#c9a76a]/45" />
        </div>

        {/* Right Aged Damask Linen Curtain */}
        <div
          className={`relative w-1/2 h-full curtain-panel-right gold-edge-right transition-transform duration-[1250ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
            isCurtainOpen ? "translate-x-full" : "translate-x-0"
          }`}
        >
          <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-[#c9a76a]/45 via-[#8e6a32]/90 to-[#c9a76a]/45" />
        </div>

        {/* Center Wax Seal breaking open as curtains part */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
            isCurtainOpen ? "opacity-0 scale-125" : "opacity-100 scale-100"
          }`}
        >
          <WaxSealEmblem size="lg" />
        </div>
      </div>
    </div>
  );
}
