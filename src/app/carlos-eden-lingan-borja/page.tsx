import type { Metadata } from "next";
import Link from "next/link";
import { SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Site Owner & Publisher",
  description:
    "Official ownership, editorial governance, and entrepreneurial profile of CARLOS EDEN LINGAN BORJA (Charlie Lingan), founder and publisher of CatLitterBudget.com.",
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
  openGraph: {
    title: `Carlos Eden Lingan Borja (Charlie Lingan) | ${SITE_NAME}`,
    description:
      "Meet the legal owner and editorial director behind CatLitterBudget.com: transparent household cat litter cost benchmarks, business trajectory, and direct contact.",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    type: "profile",
  },
};

const MISSION_PILLARS = [
  {
    step: "01",
    title: "Real Cost Per Day, Not Shelf-Tag Illusions",
    body: "A cheap bag of dusty clay that clumps poorly and requires full tray dumps every week often drains more money over twelve months than higher-yield clumping, tofu, pine pellet, or silica crystal formulas. Every comparison starts with package price divided by real days at home.",
  },
  {
    step: "02",
    title: "Multi-Cat Household Budget Modeling",
    body: "Going from one indoor cat to two, three, or five cats multiplies scooping load, ammonia control demands, and annual spend. Our calculators and category guides scale consumption honestly so multi-cat families can plan recurring supply costs without surprises.",
  },
  {
    step: "03",
    title: "Dust, Tracking & Daily Cleanup Practicality",
    body: "Lowest dollar cost means little if a litter leaves chalky dust clouds, glues to the bottom of a plastic pan, or scatters across bedroom floors. We weigh real-world litter longevity alongside dust levels, odor retention, stainless steel pans, mats, and sifting setups.",
  },
];

const TRACK_RECORD = [
  {
    brand: "You Minox",
    category: "Digital Brand & Commerce",
    detail:
      "Entrepreneurial venture centered on disciplined product selection, customer-first documentation, and sustainable online brand execution.",
  },
  {
    brand: "Venzzio",
    category: "Consumer Retail Operations",
    detail:
      "Direct-to-consumer commercial project built around transparent unit value, reliable inventory standards, and practical everyday goods.",
  },
  {
    brand: "Proflimsa",
    category: "Cleaning & Supply Management",
    detail:
      "Established operational brand focused on dependable hygiene and maintenance supply chains, product consistency, and long-term client trust.",
  },
];

export default function OwnerPage() {
  const profileJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `Carlos Eden Lingan Borja — Owner & Publisher of ${SITE_DOMAIN}`,
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    inLanguage: "en-US",
    mainEntity: {
      "@type": "Person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: "Founder, Legal Owner & Editorial Director",
      worksFor: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#525860]">
        <Link href="/" className="hover:text-[#173a2c] underline-offset-2 hover:underline">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#171a1c]">Carlos Eden Lingan Borja</span>
      </nav>

      {/* Layout Variant 3: Full-Width Editorial Pine Banner */}
      <section className="rounded-3xl bg-[#132920] px-6 py-9 text-[#dce5e0] sm:px-10 sm:py-12 shadow-sm">
        <span className="inline-flex items-center rounded-full border border-[#c86d2d]/50 bg-[#c86d2d]/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f5c79e]">
          Official Site Ownership &amp; E-E-A-T Transparency
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          CARLOS EDEN LINGAN BORJA
          <span className="block text-xl font-normal text-[#b2c4bc] sm:text-2xl mt-2">
            Better known as Charlie Lingan · Founder &amp; Editorial Director
          </span>
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#dce5e0] sm:text-base">
          <strong className="text-white">{SITE_DOMAIN}</strong> is legally owned, published, and
          editorially overseen by{" "}
          <strong className="text-white">
            CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
          </strong>
          . This ownership profile establishes direct human accountability for every cost-per-day
          calculator, multi-cat budget breakdown, and product comparison published on the site, in
          accordance with <strong className="text-white">Google AdSense</strong> publisher
          standards, the <strong className="text-white">Amazon Associates Operating Agreement</strong>,
          and Google&apos;s <strong className="text-white">E-E-A-T</strong> quality guidelines.
        </p>

        <dl className="mt-8 grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          <div className="rounded-2xl bg-white/5 p-4">
            <dt className="uppercase tracking-wider text-[#93aba1]">Legal Owner</dt>
            <dd className="mt-1 font-semibold text-white">CARLOS EDEN LINGAN BORJA</dd>
          </div>
          <div className="rounded-2xl bg-white/5 p-4">
            <dt className="uppercase tracking-wider text-[#93aba1]">Editorial Name</dt>
            <dd className="mt-1 font-semibold text-white">Charlie Lingan</dd>
          </div>
          <div className="rounded-2xl bg-white/5 p-4">
            <dt className="uppercase tracking-wider text-[#93aba1]">Property</dt>
            <dd className="mt-1 font-semibold text-white">{SITE_DOMAIN}</dd>
          </div>
          <div className="rounded-2xl bg-white/5 p-4">
            <dt className="uppercase tracking-wider text-[#93aba1]">Official Contact</dt>
            <dd className="mt-1">
              <a
                href="mailto:info@charlielingan.com"
                className="font-semibold text-[#f5c79e] underline underline-offset-2 hover:text-white"
              >
                info@charlielingan.com
              </a>
            </dd>
          </div>
        </dl>
      </section>

      {/* Why CatLitterBudget Exists: 3-Column Structured Strip */}
      <section className="space-y-5">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c86d2d]">
            Why This Project Exists
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
            Honest Unit Economics for Cat Households
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#525860]">
            Cat litter is one of the highest recurring supply expenses for pet owners, yet bags are
            sold in confusing weights, densities, and marketing claims that hide what a household
            actually spends per day. {SITE_DOMAIN} was built to give cat owners clear, side-by-side
            math so they can compare any two litters by package price and real-world duration—saving
            money and avoiding messy trial-and-error purchases.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {MISSION_PILLARS.map((pillar) => (
            <div
              key={pillar.step}
              className="rounded-2xl border border-[#e4ddd0] bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block rounded-lg bg-[#f2eee6] px-2.5 py-1 text-xs font-bold text-[#173a2c]">
                  {pillar.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#171a1c]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#525860] sm:text-sm">
                  {pillar.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Entrepreneurial Trajectory Band */}
      <section className="rounded-3xl border border-[#e4ddd0] bg-[#f2eee6] p-6 sm:p-9 space-y-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#173a2c]">
            Business Trajectory &amp; Credentials
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
            Digital Entrepreneurship Behind the Data
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#2c3135]">
            Charlie Lingan is a digital entrepreneur and brand builder with hands-on experience
            developing and operating commercial projects across online commerce, retail, and hygiene
            supply. His business trajectory includes established ventures such as{" "}
            <strong>You Minox</strong>, <strong>Venzzio</strong>, and <strong>Proflimsa</strong>—practical
            experience that underpins our insistence on verifiable unit costs, transparent
            disclosures, and real household utility.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {TRACK_RECORD.map((item) => (
            <div
              key={item.brand}
              className="rounded-2xl border border-[#e4ddd0] bg-white p-5 space-y-2"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#c86d2d]">
                {item.category}
              </p>
              <h3 className="font-display text-xl font-bold text-[#171a1c]">{item.brand}</h3>
              <p className="text-xs leading-relaxed text-[#525860]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Governance + Single External Link + Direct Contact */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#e4ddd0] bg-white p-6 sm:p-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#173a2c]">
            Independence &amp; Official Profile
          </p>
          <h2 className="font-display text-2xl font-bold text-[#171a1c]">
            Funding Disclosure &amp; Authoritative Hub
          </h2>
          <p className="text-sm leading-relaxed text-[#2c3135]">
            {SITE_DOMAIN} does not sell ranking positions or accept paid reviews from litter
            manufacturers. Our calculators and multi-cat comparisons are funded solely by Google
            AdSense advertising and qualifying Amazon Associates referrals, detailed openly on our{" "}
            <Link
              href="/affiliate-disclosure/"
              className="font-semibold text-[#173a2c] underline underline-offset-2"
            >
              Affiliate Disclosure
            </Link>{" "}
            and{" "}
            <Link
              href="/legal-notice/"
              className="font-semibold text-[#173a2c] underline underline-offset-2"
            >
              Legal Notice
            </Link>{" "}
            pages.
          </p>
          <p className="text-sm leading-relaxed text-[#2c3135]">
            To review the owner&apos;s broader digital publishing portfolio, entrepreneurial notes,
            and corporate background beyond pet-care budgeting, visit{" "}
            <a
              href="https://charlielingan.com"
              className="font-semibold text-[#173a2c] underline decoration-[#c86d2d] underline-offset-4 hover:text-[#21523f]"
            >
              charlielingan.com
            </a>{" "}
            directly.
          </p>
        </div>

        <div className="rounded-2xl border border-[#e4ddd0] bg-white p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c86d2d]">
              Direct Official Contact
            </p>
            <h2 className="font-display text-2xl font-bold text-[#171a1c]">
              Reach the Owner &amp; Editorial Desk
            </h2>
            <p className="text-sm leading-relaxed text-[#2c3135]">
              Have a cat litter formula you want added to our head-to-head matchups, spotted a bag
              weight change, or have an editorial correction, partnership question, or commercial
              inquiry? Send a message directly to{" "}
              <a
                href="mailto:info@charlielingan.com"
                className="font-semibold text-[#173a2c] underline underline-offset-2"
              >
                info@charlielingan.com
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="mailto:info@charlielingan.com"
              className="inline-flex items-center justify-center rounded-xl bg-[#173a2c] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#21523f]"
            >
              Email info@charlielingan.com
            </a>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl border border-[#e4ddd0] bg-[#faf8f4] px-5 py-3 text-xs font-semibold text-[#171a1c] transition hover:border-[#173a2c]"
            >
              Open Litter Cost Calculator
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
