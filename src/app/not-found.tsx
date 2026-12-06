import Link from "next/link";

export default function NotFound() {
  return (
    <main className="studio-canvas flex min-h-dvh items-center justify-center px-6 py-20 text-[#F5F0EB]">
      <div className="w-full max-w-lg rounded-xl border border-[#25232B] bg-[#0B0A0F]/95 p-8 text-center shadow-2xl">
        <p className="font-mono text-xs tracking-[0.22em] text-[#F97316] uppercase">404</p>
        <h1 className="font-display mt-3 text-4xl tracking-wide uppercase sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#A19FA8]">
          The page you requested does not exist. Return to the main portfolio to explore projects,
          experience, and technical credentials.
        </p>

        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center rounded-lg bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-[#060506] transition-colors hover:bg-[#FB923C]"
          >
            Back to Portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
