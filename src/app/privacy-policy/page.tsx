import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-6">
      <h1 className="font-display text-3xl font-bold text-[#171a1c]">Privacy Policy</h1>
      <p className="text-sm text-[#525860]">Last updated: December 2026</p>
      <p className="text-base leading-relaxed text-[#2c3135]">
        {SITE_DOMAIN} is owned and operated by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
        <strong>{LEGAL_OWNER.location}</strong>, with contact email{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#173a2c]">
          {LEGAL_OWNER.email}
        </a>
        . This Privacy Policy explains how information is collected and used when you visit {SITE_DOMAIN}.
      </p>
      <h2 className="font-display text-xl font-bold text-[#171a1c]">1. Calculator &amp; Browser Data</h2>
      <p className="text-sm leading-relaxed text-[#2c3135]">
        Inputs entered into the 2-Litter Cost-Per-Day Calculator run locally in your browser. If you use our online AI Advisor chat, your chat messages and an anonymous browser visitor identifier are stored securely in Supabase to provide answers and improve site guidance.
      </p>
      <h2 className="font-display text-xl font-bold text-[#171a1c]">2. Cookies, Advertising &amp; Affiliate Links</h2>
      <p className="text-sm leading-relaxed text-[#2c3135]">
        We use Google AdSense Auto Ads and Amazon Associates affiliate links (`amazon.com` and `amazon.es`). Third-party vendors, including Google and Amazon, may use cookies or similar technologies to serve ads or track qualifying affiliate referrals in accordance with their own privacy policies.
      </p>
      <h2 className="font-display text-xl font-bold text-[#171a1c]">3. Your Rights &amp; Contact</h2>
      <p className="text-sm leading-relaxed text-[#2c3135]">
        To request access to or deletion of chat session data, or for any privacy inquiry, contact{" "}
        {LEGAL_OWNER.name} at{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#173a2c]">
          {LEGAL_OWNER.email}
        </a>
        .
      </p>
    </div>
  );
}
