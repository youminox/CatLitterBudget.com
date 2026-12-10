"use client";

import { useEffect, useState } from "react";
import { buildAmazonSearchUrl, detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import { CHAT_ENDPOINT } from "@/lib/chat-constants";

export default function AmazonBuyButton({
  queryUS,
  queryES,
  label = "Check Price on Amazon",
  articleSlug,
  articleTitle,
  cluster,
}: {
  queryUS: string;
  queryES: string;
  label?: string;
  articleSlug: string;
  articleTitle: string;
  cluster: string;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const url = buildAmazonSearchUrl(region === "ES" ? queryES : queryUS, region);

  function trackClick() {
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
          article_slug: articleSlug,
          article_title: articleTitle,
          category: cluster,
          target_url: url,
          page_url: typeof window !== "undefined" ? window.location.href : "",
        }),
      }).catch(() => {});
    } catch {
      // ignore
    }
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      onClick={trackClick}
      className="inline-flex items-center gap-2 rounded-xl bg-[#c86d2d] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#b05d23]"
    >
      <span>{label}</span>
      <span aria-hidden="true">→</span>
    </a>
  );
}
