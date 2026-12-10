import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-6">
      <h1 className="font-display text-3xl font-bold text-[#171a1c]">Amazon Affiliate Disclosure</h1>
      <p className="text-base leading-relaxed text-[#2c3135]">
        <strong>As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.</strong>
      </p>
      <p className="text-sm leading-relaxed text-[#2c3135]">
        {SITE_DOMAIN} is owned and operated by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
        <strong>{LEGAL_OWNER.location}</strong> ({LEGAL_OWNER.email}). When you click product links on our site to Amazon USA (`amazon.com`, tracking ID `catlitterbudget-20`) or Amazon Spain (`amazon.es`, tracking ID `catlitterbudget-21`) and complete a qualifying purchase, we may earn a small commission at no extra cost to you.
      </p>
      <p className="text-sm leading-relaxed text-[#2c3135]">
        Affiliate commissions help fund our cost-per-day testing, calculator maintenance, and multi-cat household guides. Product rankings and cost calculations are based on unit economics, dust performance, and cleanup practicality—never paid placement.
      </p>
    </div>
  );
}
