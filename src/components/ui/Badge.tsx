import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "neutral" | "accent" | "outline";
  className?: string;
}

export function Badge({ children, variant = "neutral", className = "" }: BadgeProps) {
  const styles =
    variant === "accent"
      ? "border-[#F97316]/40 bg-[#F97316]/10 text-[#FDBA74]"
      : variant === "outline"
        ? "border-[#25232B] bg-[#060506]/80 text-[#A19FA8]"
        : "border-[#25232B] bg-[#141219] text-[#F5F0EB]";

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium tracking-tight transition-colors ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
