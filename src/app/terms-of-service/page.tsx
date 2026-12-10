import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-6">
      <h1 className="font-display text-3xl font-bold text-[#171a1c]">Terms of Service</h1>
      <p className="text-sm text-[#525860]">Last updated: December 2026</p>
      <p className="text-base leading-relaxed text-[#2c3135]">
        By accessing {SITE_DOMAIN}, operated by <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location},{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#173a2c]">
          {LEGAL_OWNER.email}
        </a>
        ), you agree to these Terms of Service.
      </p>
      <h2 className="font-display text-xl font-bold text-[#171a1c]">1. Informational &amp; Cost Estimates</h2>
      <p className="text-sm leading-relaxed text-[#2c3135]">
        All cost-per-day calculations, annual litter budgets, dust ratings, and product comparisons on {SITE_DOMAIN} are provided for general informational and household budgeting purposes. Actual bag longevity varies with cat size, diet, hydration, box depth, and scooping frequency.
      </p>
      <h2 className="font-display text-xl font-bold text-[#171a1c]">2. Veterinary Disclaimer</h2>
      <p className="text-sm leading-relaxed text-[#2c3135]">
        Nothing on {SITE_DOMAIN} constitutes veterinary medical advice. Consult a licensed veterinarian regarding feline respiratory sensitivities, urinary health, or sudden litter box avoidance.
      </p>
      <h2 className="font-display text-xl font-bold text-[#171a1c]">3. Intellectual Property</h2>
      <p className="text-sm leading-relaxed text-[#2c3135]">
        Original calculators, guides, tables, and editorial content published on {SITE_DOMAIN} belong to {LEGAL_OWNER.name} and may not be republished or scraped without written permission.
      </p>
    </div>
  );
}
