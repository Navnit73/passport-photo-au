import Link from "next/link";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 rounded-xl outline-none ring-offset-2 ring-offset-[#0B2E25] focus-visible:ring-2 focus-visible:ring-[#D7F171]"
      aria-label="Passport Photo AU — home"
    >
      <svg viewBox="0 0 64 64" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="18" fill="#F4EBD9" />
        <path
          d="M16 22V15h7M48 22V15h-7M16 42v7h7M48 42v7h-7"
          fill="none"
          stroke="#0B2E25"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="27" r="8" fill="#0B2E25" />
        <path
          d="M21 47c2.2-7 6-10.5 11-10.5S40.8 40 43 47"
          fill="none"
          stroke="#0B2E25"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
      {compact ? null : (
        <span className="flex flex-col leading-none">
          <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#F7F1E5]">
            Passport Photo
          </span>
          <span className="mt-1 text-[11px] font-semibold text-[#C8D8C1]">
            Australia
          </span>
        </span>
      )}
    </Link>
  );
}
