import Link from "next/link";
import { ChevronDown, Menu } from "lucide-react";

import { BrandMark } from "@/components/BrandMark";
import { NavDropdown } from "@/components/site/NavDropdown";
import { navGroups } from "@/lib/site";

function MobileMenu() {
  return (
    <NavDropdown className="relative lg:hidden">
      <summary className="nav-summary border border-white/15 px-3 py-2">
        <Menu className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only">Open menu</span>
        <span aria-hidden="true">Menu</span>
        <ChevronDown className="nav-chevron h-3.5 w-3.5 transition-transform" aria-hidden="true" />
      </summary>
      <div className="fixed inset-x-3 top-[4.25rem] z-[70] max-h-[calc(100vh-5rem)] overflow-y-auto rounded-3xl border border-white/15 bg-[#0B1D3A] p-3 shadow-2xl sm:inset-x-auto sm:right-4 sm:w-[24rem]">
        <div className="rounded-2xl bg-[#F2C14E] p-4 text-[#0B1D3A]">
          <p className="text-xs font-semibold">Ready to start?</p>
          <p className="mt-1 text-sm font-semibold">Make an Australian photo in your browser.</p>
          <Link href="/#photo-tool" className="mt-3 inline-flex min-h-10 items-center rounded-full bg-[#0B1D3A] px-4 text-xs font-semibold text-[#F8F7F3]">
            Upload a photo
          </Link>
        </div>
        <nav aria-label="Mobile" className="mt-2">
          {navGroups.map((group) => (
            <div key={group.label} className="border-b border-white/10 py-2 last:border-b-0">
              <p className="px-2 pb-1 pt-1 text-[11px] font-semibold text-[#93A0B5]">
                {group.label}
              </p>
              <div className="grid grid-cols-1 gap-0.5">
                {group.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-xl px-2 py-2 text-sm leading-5 text-[#EEF2F8] transition-colors hover:bg-white/10"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div className="grid grid-cols-2 gap-2 px-2 py-3">
            <Link href="/how-it-works" className="text-xs font-bold text-[#F2C14E] underline underline-offset-4">
              How it works
            </Link>
            <Link href="/photo-requirements" className="text-xs font-bold text-[#F2C14E] underline underline-offset-4">
              Photo requirements
            </Link>
            <Link href="/faq" className="text-xs font-bold text-[#F2C14E] underline underline-offset-4">
              FAQ hub
            </Link>
            <Link href="/contact" className="text-xs font-bold text-[#F2C14E] underline underline-offset-4">
              Contact
            </Link>
          </div>
        </nav>
      </div>
    </NavDropdown>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B1D3A] text-[#F8F7F3]">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <div className="sm:hidden">
          <BrandMark compact />
        </div>
        <div className="hidden sm:block">
          <BrandMark />
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navGroups.map((group) => (
            <NavDropdown key={group.label} className="relative" hover>
              <summary className="nav-summary">
                {group.label}
                <ChevronDown className="nav-chevron h-3.5 w-3.5 transition-transform" aria-hidden="true" />
              </summary>
              <div className="nav-panel">
                {group.links.map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </NavDropdown>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#photo-tool"
            className="hidden items-center gap-2 rounded-full bg-[#FF9500] hover:bg-[#E68600] px-4 py-2.5 text-xs font-semibold text-[#0B1D3A] transition-transform sm:inline-flex"
          >
            Upload photo
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
