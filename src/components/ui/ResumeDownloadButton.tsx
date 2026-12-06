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
    "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold tracking-tight transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]";

  const variantStyles =
    variant === "primary"
      ? "bg-[#F97316] text-[#060506] shadow-[0_10px_28px_-10px_rgba(249,115,22,0.7)] hover:bg-[#FB923C]"
      : "border border-[#25232B] bg-[#110F16] text-[#F5F0EB] hover:border-[#F97316]/70 hover:bg-[#191520]";

  if (resumePdfUrl) {
    return (
      <a
        href={resumePdfUrl}
        download={resumeFileName}
        className={`${baseStyles} ${variantStyles} ${className}`}
      >
        <Download
          className={`h-4 w-4 shrink-0 ${variant === "primary" ? "text-[#060506]" : "text-[#F97316]"}`}
          aria-hidden="true"
        />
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
          className="rounded-lg border border-[#25232B] bg-[#0D0C12] px-3 py-1.5 text-xs text-[#A19FA8]"
        >
          Resume PDF download activates once{" "}
          <span className="font-mono text-[#F97316]">{resumeFileName}</span> is attached.
        </p>
      ) : null}
    </div>
  );
}
