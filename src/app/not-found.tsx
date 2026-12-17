import Link from "next/link";

export default function NotFound() {
  return (
    <div className="site-page bg-[#F6F5F1]">
      <div className="shell flex min-h-[62vh] max-w-3xl flex-col justify-center py-20 text-center">
        <p className="eyebrow justify-center">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#0F1A2E] sm:text-6xl">
          That page has moved, or never existed.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#5B6475]">
          Try the main Australian passport photo page, or use the menu to find your document.
          The photo tool is on the home page.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            Go to the photo tool
          </Link>
          <Link href="/australian-passport-photo" className="btn-secondary">
            Australian passport photo
          </Link>
        </div>
      </div>
    </div>
  );
}
