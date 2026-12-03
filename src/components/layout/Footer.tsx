"use client";

import { ArrowUp } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";

interface FooterProps {
  onBackToTop: () => void;
}

export function Footer({ onBackToTop }: FooterProps) {
  return (
    <div className="mt-10 border-t border-[#FF9650]/16 pt-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-ui text-sm font-medium tracking-[0.2em] text-[#F4EDE4] uppercase">
            {PROFILE_DATA.name}
          </p>
          <p className="mt-0.5 font-ui text-xs tracking-[0.22em] text-[#8D8078] uppercase">
            B.Tech CSE · {PROFILE_DATA.institutionShort}
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToTop}
          className="font-ui inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#FF9650]/25 bg-[#15100E] px-3.5 py-2 text-xs font-normal tracking-[0.18em] text-[#F4EDE4] uppercase transition-colors hover:border-[#F97316] hover:bg-[#F97316]/12 hover:text-[#FFB488] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
        >
          <ArrowUp className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
          <span>Back to Intro</span>
        </button>
      </div>
    </div>
  );
}
