import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-[#e4ddd0] bg-[#132920] text-[#dce5e0]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="font-display text-xl font-bold text-white">{SITE_DOMAIN}</p>
            <p className="mt-3 text-xs leading-relaxed text-[#b2c4bc]">
              Independent cat litter cost-per-day calculator and multi-cat household budget guides. Compare bag price against real-world duration, dust, odor control, and cleanup ease.
            </p>
            <p className="mt-4 text-[11px] text-[#93aba1]">
              As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white">
              Litter Categories
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}/`} className="hover:text-white">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white">
              Boxes, Mats &amp; Gear
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.slice(6).map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}/`} className="hover:text-white">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white">
              Legal &amp; Disclosure
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/privacy-policy/" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="hover:text-white">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/legal-notice/" className="hover:text-white">
                  Legal Notice
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
            <p className="mt-4 text-[11px] leading-relaxed text-[#93aba1]">
              Editorial &amp; Legal:{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-white">
                {LEGAL_OWNER.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#b2c4bc] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {SITE_DOMAIN} · This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-white underline decoration-[#c86d2d] underline-offset-4 transition hover:text-[#f5c79e]"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
          <p className="text-[#93aba1]">100% English · Built for single-cat &amp; multi-cat households</p>
        </div>
      </div>
    </footer>
  );
}
