import type { CSSProperties, ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  highlighted?: boolean;
  style?: CSSProperties;
}

export function Card({
  children,
  className = "",
  highlighted = false,
  style,
}: CardProps) {
  return (
    <div
      style={style}
      className={`relative rounded-2xl border bg-gradient-to-br from-[#1B1412]/95 via-[#110D0C]/97 to-[#0A0808]/98 p-6 backdrop-blur-sm transition-all duration-300 ${
        highlighted
          ? "border-[#FF5C2C]/45 shadow-[inset_0_1px_0_rgba(255,190,140,0.12),0_22px_55px_-20px_rgba(249,115,22,0.28)]"
          : "border-[#FF9650]/16 shadow-[inset_0_1px_0_rgba(255,190,140,0.06),0_18px_46px_-22px_rgba(0,0,0,0.9)]"
      } ${className}`}
    >
      {children}
    </div>
  );
}
