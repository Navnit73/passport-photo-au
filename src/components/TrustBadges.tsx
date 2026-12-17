import { FileCheck2, LockKeyhole, ScanFace, ShieldCheck } from "lucide-react";

type Tone = "light" | "dark";

const defaultItems = [
  { label: "JPG, PNG or HEIC", icon: FileCheck2 },
  { label: "No watermark", icon: LockKeyhole },
  { label: "Engine-checked", icon: ScanFace },
  { label: "No account", icon: ShieldCheck },
];

export function TrustBadges({
  tone = "light",
  items = defaultItems,
  className = "",
}: {
  tone?: Tone;
  items?: { label: string; icon?: typeof ShieldCheck }[];
  className?: string;
}) {
  return (
    <ul
      className={`flex flex-wrap items-center gap-x-5 gap-y-2 ${className}`}
      aria-label="Service assurances"
    >
      {items.map(({ label, icon: Icon }) => (
        <li
          key={label}
          className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
            tone === "dark" ? "text-[#D9E8D2]" : "text-[var(--muted)]"
          }`}
        >
          {Icon ? (
            <Icon
              className={`h-3.5 w-3.5 ${tone === "dark" ? "text-[#D7F171]" : "text-[var(--accent)]"}`}
              aria-hidden="true"
            />
          ) : (
            <ShieldCheck
              className={`h-3.5 w-3.5 ${tone === "dark" ? "text-[#D7F171]" : "text-[var(--accent)]"}`}
              aria-hidden="true"
            />
          )}
          {label}
        </li>
      ))}
    </ul>
  );
}
