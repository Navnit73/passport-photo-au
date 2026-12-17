import Image from "next/image";
import Link from "next/link";

/** The AusiPix logo. Its white background doubles as a chip on the navy header and footer. */
export function BrandMark() {
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 rounded-lg outline-none ring-offset-2 ring-offset-[#0B1D3A] focus-visible:ring-2 focus-visible:ring-[#F2C14E]"
      aria-label="AusiPix home"
    >
      <Image
        src="/logo.png"
        alt="AusiPix"
        width={827}
        height={240}
        priority
        className="h-9 w-auto rounded-lg"
      />
    </Link>
  );
}
