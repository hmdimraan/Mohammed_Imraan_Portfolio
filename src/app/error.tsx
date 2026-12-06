"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Portfolio Error Boundary]", error);
  }, [error]);

  return (
    <main className="studio-canvas flex min-h-dvh items-center justify-center px-6 py-20 text-[#F5F0EB]">
      <div className="w-full max-w-lg rounded-xl border border-[#25232B] bg-[#0B0A0F]/95 p-8 text-center shadow-2xl">
        <p className="font-mono text-xs tracking-[0.22em] text-[#F97316] uppercase">
          Unexpected Runtime Error
        </p>
        <h1 className="font-display mt-3 text-3xl tracking-wide uppercase sm:text-4xl">
          Something Went Wrong
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#A19FA8]">
          A temporary rendering error interrupted this view. You can safely retry or return to the
          main portfolio page.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="cursor-pointer rounded-lg bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-[#060506] transition-colors hover:bg-[#FB923C]"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="rounded-lg border border-[#25232B] bg-[#110F16] px-5 py-2.5 text-sm font-semibold text-[#F5F0EB] transition-colors hover:border-[#F97316]/70"
          >
            Return Home
          </Link>
        </div>
      </div>
    </main>
  );
}
