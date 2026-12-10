"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  getDefaultProductForCluster,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { CHAT_ENDPOINT } from "@/lib/chat-constants";

export default function AmazonProductCard({
  cluster,
  customTitle,
  customQueryUS,
  customQueryES,
  articleSlug,
  articleTitle,
}: {
  cluster: string;
  customTitle?: string;
  customQueryUS?: string;
  customQueryES?: string;
  articleSlug?: string;
  articleTitle?: string;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const base: AmazonProductRecommendation = getDefaultProductForCluster(cluster);
  const product: AmazonProductRecommendation = {
    ...base,
    title: customTitle || base.title,
    queryUS: customQueryUS || base.queryUS,
    queryES: customQueryES || base.queryES,
  };

  const targetUrl = buildAmazonUrl(product, region);

  function handleClick() {
    try {
      const visitorId =
        typeof window !== "undefined" ? localStorage.getItem("clb_visitor_id") || "clb-anon" : "clb-anon";
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          action: "track_click",
          visitor_id: visitorId,
          article_slug: articleSlug || null,
          article_title: articleTitle || product.title,
          category: cluster,
          target_url: targetUrl,
          page_url: typeof window !== "undefined" ? window.location.href : "",
        }),
      }).catch(() => {});
    } catch {
      // ignore tracking errors
    }
  }

  return (
    <aside className="my-8 rounded-2xl border border-[#dcd4c6] bg-[#f4efe5] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-[#173a2c] px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
          {product.badge}
        </span>
        {product.priceRange && (
          <span className="text-xs font-semibold text-[#525860]">
            Typical Price: {product.priceRange}
          </span>
        )}
      </div>

      <h3 className="mt-3 font-display text-xl font-bold text-[#171a1c]">{product.title}</h3>
      <p className="mt-1 text-sm text-[#525860]">{product.subtitle}</p>

      <ul className="mt-4 space-y-1.5 text-sm text-[#2c3135]">
        {product.features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <span className="mt-0.5 text-[#173a2c] font-bold">✓</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <a
          href={targetUrl}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          onClick={handleClick}
          className="inline-flex items-center gap-2 rounded-xl bg-[#c86d2d] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#b05d23]"
        >
          <span>{product.ctaLabel}</span>
          <span aria-hidden="true">→</span>
        </a>
        <span className="text-[11px] text-[#6b727a]">
          Amazon {region === "ES" ? "Spain (amazon.es)" : "USA (amazon.com)"} · Affiliate Link
        </span>
      </div>
    </aside>
  );
}
