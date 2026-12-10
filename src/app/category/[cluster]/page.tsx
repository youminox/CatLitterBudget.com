import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterMeta, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export async function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = getClusterMeta(cluster);
  if (!meta) return {};
  const url = `${SITE_URL}/category/${meta.slug}/`;
  return {
    title: `${meta.name} — Cost Per Day & Buying Guides`,
    description: meta.description,
    alternates: { canonical: url },
  };
}

export default async function ClusterHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const meta = getClusterMeta(cluster);
  if (!meta) notFound();

  const items = getArticlesByCluster(cluster, 120);
  const transactional = items.filter((i) => i.type === "transactional");
  const informational = items.filter((i) => i.type === "informational");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-[#525860]">
        <Link href="/" className="hover:text-[#173a2c]">
          Home
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#171a1c]">{meta.name}</span>
      </nav>

      <header className="border-b border-[#e4ddd0] pb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-[#c86d2d]">
          Category Silo
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#171a1c] sm:text-4xl">
          {meta.name}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#525860]">
          {meta.description}
        </p>
      </header>

      <AmazonProductCard cluster={meta.slug} />

      {transactional.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-[#171a1c]">
            Product Comparisons &amp; Buying Guides ({transactional.length})
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {transactional.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}/`}
                className="overflow-hidden rounded-2xl border border-[#e4ddd0] bg-white transition hover:shadow-md"
              >
                {item.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#f2eee6]">
                    <img
                      src={item.image}
                      alt={item.title}
                      width={640}
                      height={400}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="p-4">
                  <h3 className="font-display text-base font-bold text-[#171a1c]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-[#525860]">
                    {item.metaDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {informational.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-[#171a1c]">
            Consumption &amp; Cost Guides ({informational.length})
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {informational.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}/`}
                className="rounded-2xl border border-[#e4ddd0] bg-[#faf8f4] p-4 transition hover:bg-white hover:shadow-sm"
              >
                <h3 className="font-display text-base font-bold text-[#171a1c]">{item.title}</h3>
                <p className="mt-1.5 text-xs text-[#525860]">{item.metaDescription}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
