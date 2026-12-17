import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ label }: { label: string }) {
  // Page H1s often carry a tagline after a colon; the trail only needs the page name.
  const name = label.split(":")[0].trim();
  return (
    <nav aria-label="Breadcrumb" className="border-b border-[var(--line)] bg-white">
      <ol className="shell flex items-center gap-2 py-1.5 text-[12.5px] leading-5 text-[var(--muted)]">
        <li className="shrink-0">
          <Link
            href="/"
            className="rounded-sm transition-colors hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Home
          </Link>
        </li>
        <li aria-hidden="true" className="shrink-0">
          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
        </li>
        <li aria-current="page" title={label} className="min-w-0 truncate font-medium text-[var(--ink)]">
          {name}
        </li>
      </ol>
    </nav>
  );
}
