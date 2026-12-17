import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ label }: { label: string }) {
  return (
    <nav aria-label="Breadcrumb" className="shell pt-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[var(--muted)]">
        <li>
          <Link href="/" className="transition-colors hover:text-[var(--accent)]">
            Home
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="h-3 w-3" />
        </li>
        <li aria-current="page" className="max-w-[55ch] truncate text-[var(--ink)]">
          {label}
        </li>
      </ol>
    </nav>
  );
}
