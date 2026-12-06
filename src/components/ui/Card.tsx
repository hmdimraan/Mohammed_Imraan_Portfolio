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
      className={`relative rounded-xl border bg-[#0D0C11]/85 backdrop-blur-md transition-[border-color,background-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        highlighted
          ? "border-[#F97316]/35 bg-gradient-to-b from-[#131016]/95 to-[#09080B]/95 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.95)]"
          : "border-[#25232B] hover:border-[#3D3847]"
      } p-6 sm:p-7 ${className}`}
    >
      {highlighted ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#8B1E3F]/80 via-[#F97316]/75 to-transparent"
        />
      ) : null}
      {children}
    </div>
  );
}
