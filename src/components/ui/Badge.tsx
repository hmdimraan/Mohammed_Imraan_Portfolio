import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "neutral" | "accent" | "outline";
  className?: string;
}

export function Badge({ children, variant = "neutral", className = "" }: BadgeProps) {
  const styles =
    variant === "accent"
      ? "border-[#F97316]/45 bg-[#F97316]/12 text-[#FFB488]"
      : variant === "outline"
        ? "border-white/12 bg-black/45 text-[#C2B6AE]"
        : "border-[#FF9650]/20 bg-[#1B1412] text-[#EDE3DA]";

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium tracking-tight transition-colors ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
