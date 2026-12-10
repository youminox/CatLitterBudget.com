import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice",
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-6">
      <h1 className="font-display text-3xl font-bold text-[#171a1c]">Legal Notice</h1>
      <div className="rounded-2xl border border-[#e4ddd0] bg-white p-6 space-y-3 text-sm text-[#2c3135]">
        <p>
          <strong>Website:</strong> {SITE_DOMAIN} ({SITE_URL})
        </p>
        <p>
          <strong>Owner &amp; Publisher:</strong> {LEGAL_OWNER.name}
        </p>
        <p>
          <strong>Domicile:</strong> {LEGAL_OWNER.location}
        </p>
        <p>
          <strong>Contact Email:</strong>{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#173a2c]">
            {LEGAL_OWNER.email}
          </a>
        </p>
      </div>
      <p className="text-sm leading-relaxed text-[#2c3135]">
        {SITE_DOMAIN} provides independent cat litter cost-per-day comparisons, multi-cat household consumption analysis, and Amazon Associates product recommendations. Trademarks and product names mentioned on this site belong to their respective owners.
      </p>
    </div>
  );
}
