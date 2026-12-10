import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-6">
      <h1 className="font-display text-3xl font-bold text-[#171a1c]">Contact {SITE_DOMAIN}</h1>
      <p className="text-base leading-relaxed text-[#2c3135]">
        Have a litter brand you want us to benchmark, a correction on bag weight or duration, or a legal inquiry? Reach out directly to our editorial &amp; operations team.
      </p>
      <div className="rounded-2xl border border-[#e4ddd0] bg-white p-6 space-y-3 text-sm text-[#2c3135]">
        <p>
          <strong>Site Owner:</strong> {LEGAL_OWNER.name}
        </p>
        <p>
          <strong>Location:</strong> {LEGAL_OWNER.location}
        </p>
        <p>
          <strong>Email:</strong>{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold underline text-[#173a2c]">
            {LEGAL_OWNER.email}
          </a>
        </p>
      </div>
    </div>
  );
}
