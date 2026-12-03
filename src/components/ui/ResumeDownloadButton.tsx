"use client";

import { useState } from "react";
import { Download } from "lucide-react";

interface ResumeDownloadButtonProps {
  resumePdfUrl: string | null;
  resumeFileName: string;
  variant?: "primary" | "secondary";
  className?: string;
}

export function ResumeDownloadButton({
  resumePdfUrl,
  resumeFileName,
  variant = "secondary",
  className = "",
}: ResumeDownloadButtonProps) {
  const [showNotice, setShowNotice] = useState(false);

  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]";

  const variantStyles =
    variant === "primary"
      ? "bg-[#F97316] text-white shadow-[0_10px_28px_-10px_rgba(249,115,22,0.7)] hover:bg-[#EA580C]"
      : "border border-[#FF9650]/25 bg-[#15100E]/90 text-[#F4EDE4] hover:border-[#F97316] hover:bg-[#F97316]/12 hover:text-[#FFB488]";

  if (resumePdfUrl) {
    return (
      <a
        href={resumePdfUrl}
        download={resumeFileName}
        className={`${baseStyles} ${variantStyles} ${className}`}
      >
        <Download className="h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
        <span>Download Resume</span>
      </a>
    );
  }

  return (
    <div className="inline-flex flex-col items-start gap-1.5">
      <button
        type="button"
        onClick={() => setShowNotice((prev) => !prev)}
        aria-expanded={showNotice}
        className={`${baseStyles} ${variantStyles} cursor-pointer ${className}`}
      >
        <Download className="h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
        <span>Download Resume</span>
      </button>
      {showNotice ? (
        <p
          role="status"
          className="rounded-lg border border-[#FF9650]/25 bg-[#15100E] px-3 py-1.5 text-xs text-[#A89A90] shadow-sm"
        >
          Resume PDF download activates once{" "}
          <span className="font-mono text-[#FFB488]">{resumeFileName}</span> is attached.
        </p>
      ) : null}
    </div>
  );
}
