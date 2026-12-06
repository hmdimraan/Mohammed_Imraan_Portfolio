"use client";

import { ArrowUp } from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";

interface FooterProps {
  onBackToTop: () => void;
}

export function Footer({ onBackToTop }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-[#25232B] pt-8 pb-16 sm:pb-12">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <p className="font-ui text-sm font-medium tracking-[0.22em] text-[#F5F0EB] uppercase">
            {PROFILE_DATA.name}
          </p>
          <span className="hidden text-[#25232B] sm:inline" aria-hidden="true">
            /
          </span>
          <p className="font-mono text-xs tracking-[0.14em] text-[#76747E]">
            B.Tech CSE · {PROFILE_DATA.institutionShort}
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToTop}
          className="font-ui inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#25232B] bg-[#0D0C12] px-4 py-2 text-xs font-normal tracking-[0.18em] text-[#F5F0EB] uppercase transition-colors hover:border-[#F97316]/70 hover:text-[#FDBA74] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
        >
          <ArrowUp className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
          <span>Back to Top</span>
        </button>
      </div>
    </footer>
  );
}
