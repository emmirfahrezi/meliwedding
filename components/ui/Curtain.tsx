"use client";

interface CurtainProps {
  stage: "cover" | "sliding-up" | "curtain-opening" | "opened";
  isCurtainOpen: boolean;
}

export default function Curtain({ stage, isCurtainOpen }: CurtainProps) {
  if (stage === "opened") return null;

  return (
    <div className="fixed inset-0 z-40 pointer-events-none flex justify-center">
      <div className="relative w-full max-w-[430px] h-full overflow-hidden flex">
        {/* Left Cream Silk Panel */}
        <div
          className={`relative w-1/2 h-full curtain-panel-left gold-edge-left transition-transform duration-[1250ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
            isCurtainOpen ? "-translate-x-full" : "translate-x-0"
          }`}
        >
          <div className="absolute top-0 right-0 w-[2px] h-full bg-gradient-to-b from-[#d9be8b]/40 via-[#b89352]/80 to-[#d9be8b]/40" />
        </div>

        {/* Right Cream Silk Panel */}
        <div
          className={`relative w-1/2 h-full curtain-panel-right gold-edge-right transition-transform duration-[1250ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
            isCurtainOpen ? "translate-x-full" : "translate-x-0"
          }`}
        >
          <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-[#d9be8b]/40 via-[#b89352]/80 to-[#d9be8b]/40" />
        </div>
      </div>
    </div>
  );
}
