import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonBuyButton from "@/components/AmazonBuyButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";
import {
  getAllArticleIndex,
  getAllArticleSlugs,
  getArticleBySlug,
} from "@/lib/articles";
import { getClusterMeta, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: article.title,
      description: article.metaDescription,
      ...(article.type === "transactional" && article.image
        ? { images: [{ url: `${SITE_URL}${article.image}` }] }
        : {}),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const clusterMeta = getClusterMeta(article.cluster);
  const allIndex = getAllArticleIndex();
  const relatedPeers = allIndex
    .filter((a) => a.cluster === article.cluster && a.slug !== article.slug)
    .slice(0, 4);

  const targetPillar =
    article.type === "informational" && article.targetTransactionalSlug
      ? allIndex.find((a) => a.slug === article.targetTransactionalSlug) || null
      : null;

  const isTransactional = article.type === "transactional";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterMeta?.name || article.cluster,
        item: `${SITE_URL}/category/${article.cluster}/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: `${SITE_URL}/${article.slug}/`,
      },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: { "@type": "Organization", name: SITE_DOMAIN },
    publisher: { "@type": "Organization", name: SITE_DOMAIN },
    mainEntityOfPage: `${SITE_URL}/${article.slug}/`,
    ...(isTransactional && article.image ? { image: `${SITE_URL}${article.image}` } : {}),
  };

  const faqSchema =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  const itemListSchema =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "Product",
              name: p.name,
              description: p.bestFor,
            },
          })),
        }
      : null;

  return (
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
        {faqSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
        )}
        {itemListSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
          />
        )}

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#525860]">
          <Link href="/" className="hover:text-[#173a2c]">
            Home
          </Link>
          <span>/</span>
          <Link href={`/category/${article.cluster}/`} className="hover:text-[#173a2c]">
            {clusterMeta?.name || article.cluster}
          </Link>
          <span>/</span>
          <span className="truncate text-[#171a1c] font-medium">{article.title}</span>
        </nav>

        {/* Header */}
        <header className="border-b border-[#e4ddd0] pb-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#173a2c] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              {isTransactional ? "Buying Guide & Comparison" : "Household Cost & Consumption Guide"}
            </span>
            <span className="text-xs text-[#525860]">
              {article.readTime} · {article.wordCount.toLocaleString()} words · Updated {article.updatedAt.slice(0, 10)}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#171a1c] sm:text-4xl">
            {article.title}
          </h1>

          {/* Direct Answer / Featured Snippet Box */}
          <div className="mt-5 rounded-2xl border-l-4 border-[#173a2c] bg-[#f4efe5] p-4 sm:p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#173a2c]">Quick Answer</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#171a1c] sm:text-base">
              {article.directAnswer}
            </p>
          </div>
        </header>

        {/* Transactional Hero Image (< 100 KB WebP) — STRICTLY NEVER rendered on informational */}
        {isTransactional && article.image && (
          <figure className="my-7 overflow-hidden rounded-2xl border border-[#e4ddd0] bg-[#f2eee6]">
            <img
              src={article.image}
              alt={article.imageAlt || article.title}
              width={article.imageWidth || 1024}
              height={article.imageHeight || 683}
              className="h-auto w-full object-cover"
            />
          </figure>
        )}

        {/* Comparison / Data Table */}
        {article.comparisonTable && article.comparisonTable.rows.length > 0 && (
          <section className="my-8 overflow-x-auto rounded-2xl border border-[#e4ddd0] bg-white">
            {article.comparisonTable.caption && (
              <div className="border-b border-[#e4ddd0] bg-[#faf8f4] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#173a2c]">
                {article.comparisonTable.caption}
              </div>
            )}
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#f4efe5] text-[#171a1c]">
                <tr>
                  {article.comparisonTable.headers.map((h) => (
                    <th key={h} className="px-4 py-3 font-bold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ece6da]">
                {article.comparisonTable.rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#faf8f4]">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-4 py-3 text-[#2c3135]">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {/* Transactional Product Reviews */}
        {isTransactional && article.products && article.products.length > 0 && (
          <section className="my-8 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#171a1c]">
              Detailed Product Breakdown: Cost Per Day, Dust &amp; Cleanup
            </h2>
            {article.products.map((prod, idx) => (
              <div
                key={prod.name}
                className="rounded-2xl border border-[#dcd4c6] bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#f2eee6] px-3 py-1 text-xs font-bold text-[#173a2c]">
                    #{idx + 1} {prod.badge || "Top Pick"}
                  </span>
                  {prod.priceRange && (
                    <span className="text-xs font-semibold text-[#525860]">
                      Est. Price: {prod.priceRange}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[#171a1c]">{prod.name}</h3>
                <p className="mt-1 text-xs font-semibold text-[#c86d2d]">Best for: {prod.bestFor}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#2c3135]">{prod.analysis}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {prod.keySpecs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-lg bg-[#faf8f4] px-2.5 py-1 text-xs font-medium text-[#525860] border border-[#e4ddd0]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#f4f9f6] p-3.5">
                    <p className="text-xs font-bold text-[#173a2c]">Pros</p>
                    <ul className="mt-1.5 space-y-1 text-xs text-[#2c3135]">
                      {prod.pros.map((pro) => (
                        <li key={pro}>+ {pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl bg-[#fdf6f3] p-3.5">
                    <p className="text-xs font-bold text-[#9e3f1b]">Cons</p>
                    <ul className="mt-1.5 space-y-1 text-xs text-[#2c3135]">
                      {prod.cons.map((con) => (
                        <li key={con}>- {con}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-4">
                  <AmazonBuyButton
                    queryUS={prod.queryUS}
                    queryES={prod.queryES}
                    label="Check Current Price on Amazon"
                    articleSlug={article.slug}
                    articleTitle={article.title}
                    cluster={article.cluster}
                  />
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Contextual Amazon Card (Required on ALL informational & transactional pages) */}
        <AmazonProductCard
          cluster={article.cluster}
          articleSlug={article.slug}
          articleTitle={article.title}
        />

        {/* Body Sections */}
        <div className="prose prose-stone max-w-none space-y-7">
          {article.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-display text-2xl font-bold text-[#171a1c]">{sec.heading}</h2>
              {sec.paragraphs.map((p, i) => (
                <p key={i} className="mt-3 text-base leading-relaxed text-[#2c3135]">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#2c3135]">
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Transactional Buying Guide */}
        {isTransactional && article.buyersGuide && (
          <section className="mt-10 rounded-2xl border border-[#e4ddd0] bg-white p-6">
            <h2 className="font-display text-2xl font-bold text-[#171a1c]">
              {article.buyersGuide.heading}
            </h2>
            {article.buyersGuide.paragraphs.map((p, i) => (
              <p key={i} className="mt-3 text-base leading-relaxed text-[#2c3135]">
                {p}
              </p>
            ))}
          </section>
        )}

        {/* Pillar Link for Informational Articles */}
        {targetPillar && (
          <section className="mt-10 rounded-2xl border border-[#173a2c] bg-[#f4f9f6] p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#173a2c]">
              Recommended Product Comparison
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-[#171a1c]">
              <Link href={`/${targetPillar.slug}/`} className="hover:underline">
                {targetPillar.title} →
              </Link>
            </h3>
            <p className="mt-1.5 text-sm text-[#525860]">{targetPillar.metaDescription}</p>
          </section>
        )}

        {/* FAQs */}
        {article.faqs && article.faqs.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold text-[#171a1c]">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 space-y-3">
              {article.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-[#e4ddd0] bg-white p-5"
                >
                  <h3 className="font-display text-base font-bold text-[#171a1c]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#2c3135]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Internal Cluster Links */}
        {relatedPeers.length > 0 && (
          <section className="mt-12 border-t border-[#e4ddd0] pt-8">
            <h2 className="font-display text-xl font-bold text-[#171a1c]">
              More in {clusterMeta?.name || article.cluster}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {relatedPeers.map((peer) => (
                <Link
                  key={peer.slug}
                  href={`/${peer.slug}/`}
                  className="rounded-2xl border border-[#e4ddd0] bg-white p-4 transition hover:border-[#173a2c]"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#c86d2d]">
                    {peer.type === "transactional" ? "Comparison" : "Cost Guide"}
                  </span>
                  <p className="mt-1 font-display text-base font-bold text-[#171a1c]">
                    {peer.title}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Calculator CTA */}
        <div className="mt-10 rounded-2xl bg-[#173a2c] p-6 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg font-bold">Want to test your own bag price &amp; days?</p>
            <p className="text-xs text-[#d6e4dd]">
              Use our free 2-Litter Cost-Per-Day Calculator to compare any two packages side by side.
            </p>
          </div>
          <Link
            href="/#calculator"
            className="rounded-xl bg-[#c86d2d] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#b05d23]"
          >
            Open 2-Litter Calculator →
          </Link>
        </div>
      </article>
    </>
  );
}
