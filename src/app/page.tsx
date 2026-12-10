import Link from "next/link";
import LitterCostCalculator from "@/components/home/LitterCostCalculator";
import SplitHeading from "@/components/SplitHeading";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getAllArticleIndex, getFeaturedTransactionalArticles } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function HomePage() {
  const featuredTransactional = getFeaturedTransactionalArticles(6);
  const allArticles = getAllArticleIndex();
  const informationalHighlights = allArticles.filter((a) => a.type === "informational").slice(0, 6);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    description:
      "Compare two cat litters by package cost and real-world duration in days, plus multi-cat consumption guides and litter box comparisons.",
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="mb-10 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#dcd4c6] bg-white px-3.5 py-1 text-xs font-semibold text-[#173a2c]">
          100% Real-World Cat Litter Cost Math
        </span>
        <SplitHeading
          as="h1"
          text="Stop Guessing Bag Prices. Compare Real Cat Litter Cost Per Day."
          className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight text-[#171a1c] sm:text-5xl"
        />
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#525860] sm:text-lg">
          A \$22 box lasting 18 days costs \$446/year, while a \$29 bag lasting 30 days costs just \$353/year. Compare any two litters side by side, then explore dust, odor, and cleanup benchmarks across {allArticles.length.toLocaleString()}+ guides.
        </p>
      </section>

      {/* Interactive 2-Litter Cost Calculator */}
      <LitterCostCalculator />

      {/* Featured Transactional Guides WITH Photos */}
      {featuredTransactional.length > 0 && (
        <section className="reveal-up mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#c86d2d]">
                Tested Buying Guides &amp; Matchups
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
                Top Cat Litters, Boxes &amp; Mats Compared by Annual Value
              </h2>
            </div>
            <Link
              href="/category/litter-brand-comparisons/"
              className="text-sm font-semibold text-[#173a2c] underline underline-offset-4"
            >
              Browse All Brand Comparisons →
            </Link>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTransactional.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}/`}
                className="group overflow-hidden rounded-2xl border border-[#e4ddd0] bg-white transition hover:-translate-y-0.5 hover:shadow-md"
              >
                {item.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#f2eee6]">
                    <img
                      src={item.image}
                      alt={item.title}
                      width={640}
                      height={400}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#173a2c]">
                    {item.cluster.replace(/-/g, " ")}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[#171a1c] group-hover:text-[#173a2c]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#525860]">
                    {item.metaDescription}
                  </p>
                  <p className="mt-3 text-xs font-semibold text-[#c86d2d]">
                    Read Full Comparison ({item.readTime}) →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Single-Cat vs Multi-Cat Consumption Benchmarks */}
      <section className="reveal-up mt-16 rounded-3xl border border-[#e4ddd0] bg-white p-6 sm:p-8">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#173a2c]">
              Household Consumption Benchmarks
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
              How Many Cats Changes Everything About Litter Cost
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525860]">
              Single-cat homes often lose money on full-box dumps before a bag is even half used, whereas multi-cat households (2 to 5+ cats) burn through shallow clay pans rapidly due to crumbling clumps and ammonia saturation.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[#2c3135]">
              <li>• <strong>1 Cat:</strong> 20–30 days per 20 lb clumping clay or 6 lb silica bag.</li>
              <li>• <strong>2 Cats:</strong> 12–16 days per 20 lb clay bag; 24–28 days on 40 lb bulk clay or concentrated corn.</li>
              <li>• <strong>3+ Cats:</strong> Bulk 40 lb clay or kiln-dried pine pellets with a sifting box cut annual costs by 35–55%.</li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#faf8f4] p-5 border border-[#e4ddd0]">
              <p className="text-xs font-semibold text-[#525860]">1-Cat Avg. Clay Spend</p>
              <p className="mt-1 font-display text-3xl font-bold text-[#173a2c]">\$310</p>
              <p className="mt-1 text-xs text-[#525860]">per year with 30-day high-yield litter</p>
            </div>
            <div className="rounded-2xl bg-[#faf8f4] p-5 border border-[#e4ddd0]">
              <p className="text-xs font-semibold text-[#525860]">3-Cat Potential Savings</p>
              <p className="mt-1 font-display text-3xl font-bold text-[#c86d2d]">\$420+</p>
              <p className="mt-1 text-xs text-[#525860]">saved yearly via bulk + stainless pans</p>
            </div>
            <div className="rounded-2xl bg-[#faf8f4] p-5 border border-[#e4ddd0]">
              <p className="text-xs font-semibold text-[#525860]">Dust &amp; Tracking</p>
              <p className="mt-1 font-display text-3xl font-bold text-[#171a1c]">99%</p>
              <p className="mt-1 text-xs text-[#525860]">dust reduction on top-screened picks</p>
            </div>
            <div className="rounded-2xl bg-[#faf8f4] p-5 border border-[#e4ddd0]">
              <p className="text-xs font-semibold text-[#525860]">Litter Silos</p>
              <p className="mt-1 font-display text-3xl font-bold text-[#171a1c]">12</p>
              <p className="mt-1 text-xs text-[#525860]">dedicated litter, box &amp; mat categories</p>
            </div>
          </div>
        </div>
      </section>

      {/* 12 Semantic Clusters Directory */}
      <section className="reveal-up mt-16">
        <h2 className="font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
          Explore All 12 Cat Litter &amp; Box Cost Silos
        </h2>
        <p className="mt-2 text-sm text-[#525860]">
          Every category pairs real-world household consumption math with dust, odor, and cleanup comparisons.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CLUSTERS.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}/`}
              className="rounded-2xl border border-[#e4ddd0] bg-white p-5 transition hover:border-[#173a2c] hover:shadow-sm"
            >
              <h3 className="font-display text-lg font-bold text-[#171a1c]">{c.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#525860]">{c.description}</p>
              <p className="mt-3 text-xs font-semibold text-[#173a2c]">Explore Guides →</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Informational Consumption Guides (Text-First, No Images) */}
      {informationalHighlights.length > 0 && (
        <section className="reveal-up mt-16">
          <h2 className="font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
            Single-Cat &amp; Multi-Cat Consumption Guides
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {informationalHighlights.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="rounded-2xl border border-[#e4ddd0] bg-[#faf8f4] p-5 transition hover:bg-white hover:shadow-sm"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#c86d2d]">
                  Consumption Guide
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-[#171a1c]">
                  {art.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs text-[#525860]">{art.metaDescription}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Contextual Amazon Recommendation on Home */}
      <AmazonProductCard cluster="clumping-clay-litters" />
    </div>
  );
}
