import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

import { BrandMark } from "@/components/BrandMark";
import { business, legalLinks, navGroups, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-[#061328] text-[#DCE6D6]">
      <div className="shell border-b border-white/10 py-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <BrandMark />
            <p className="mt-5 max-w-md text-sm leading-6 text-[#9FB4A6]">
              Australian passport, visa and ID photo tools that show the photo engine&apos;s
              measured checks before you download.
            </p>
            <div className="mt-5 inline-flex max-w-md items-start gap-2 rounded-2xl border border-[#F2C14E]/25 bg-[#F2C14E]/10 px-3 py-2.5 text-xs leading-5 text-[#D6DEEA]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C14E]" aria-hidden="true" />
              Independent site. Not affiliated with the Australian Government or any state
              road authority.
            </div>
          </div>

          <div className="max-w-sm">
            <h2 className="text-xs font-semibold text-[#F2C14E]">
              Contact
            </h2>
            <address className="mt-4 space-y-2.5 text-sm not-italic leading-6 text-[#AEB8C8]">
              <p className="font-semibold text-[#F1F6ED]">{business.legalEntity}</p>
              <p>ABN {business.abn}</p>
              <p className="flex gap-2">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#F2C14E]" aria-hidden="true" />
                <span>{business.address}</span>
              </p>
              <p>
                <a className="inline-flex items-center gap-2 hover:text-white" href={`mailto:${business.email}`}>
                  <Mail className="h-4 w-4 text-[#F2C14E]" aria-hidden="true" />
                  {business.email}
                </a>
              </p>
              <p>
                <a className="inline-flex items-center gap-2 hover:text-white" href={`tel:${business.phone.replace(/[^\d+]/g, "")}`}>
                  <Phone className="h-4 w-4 text-[#F2C14E]" aria-hidden="true" />
                  {business.phone}
                </a>
              </p>
              <p className="text-xs text-[#8E99AD]">{business.hours}</p>
            </address>
          </div>
        </div>
      </div>

      <div className="shell py-10">
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {navGroups.map((group) => (
            <div key={group.label}>
              <h2 className="text-[11px] font-semibold text-[#F2C14E]">
                {group.label}
              </h2>
              <ul className="mt-4 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[13px] leading-5 text-[#AEB8C8] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-4 py-6 text-xs leading-5 text-[#8E99AD] lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved. Prices are
            shown in AUD, GBP or USD depending on your country.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
            <Link href="/sitemap.xml" className="hover:text-white">
              Sitemap
            </Link>
            <Link href="/about#image-credits" className="hover:text-white">
              Image credits
            </Link>
          </div>
        </div>
        <div className="shell pb-8">
          <p className="max-w-4xl text-[11px] leading-5 text-[#728B7B]">
            {site.name} is an independent photo-preparation service. Government agencies set
            their own photo and acceptance rules and may change them. Always confirm the
            current requirements on the official website for the document you are lodging.
            Final acceptance is decided by the issuing authority.
          </p>
        </div>
      </div>
    </footer>
  );
}
