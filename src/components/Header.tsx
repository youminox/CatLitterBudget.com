"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e4ddd0] bg-[#faf8f4]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#173a2c] text-base font-bold text-white">
            CLB
          </span>
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-tight text-[#171a1c]">
              {SITE_DOMAIN}
            </span>
            <span className="block text-[11px] font-medium text-[#525860]">
              Real Cost-Per-Day Litter Comparisons
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-[#171a1c] md:flex">
          <Link href="/#calculator" className="hover:text-[#173a2c]">
            2-Litter Calculator
          </Link>
          <Link href="/category/clumping-clay-litters/" className="hover:text-[#173a2c]">
            Clay &amp; Natural
          </Link>
          <Link href="/category/litter-brand-comparisons/" className="hover:text-[#173a2c]">
            Brand Matchups
          </Link>
          <Link href="/category/manual-litter-boxes/" className="hover:text-[#173a2c]">
            Boxes &amp; Mats
          </Link>
          <button
            type="button"
            onClick={() => openChat()}
            className="rounded-full bg-[#173a2c] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#21523f] cursor-pointer"
          >
            Ask AI Advisor
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="rounded-lg border border-[#e4ddd0] px-3 py-1.5 text-sm font-medium md:hidden cursor-pointer"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#e4ddd0] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium">
            <Link href="/#calculator" onClick={() => setMenuOpen(false)}>
              2-Litter Cost Calculator
            </Link>
            {CLUSTERS.slice(0, 6).map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}/`}
                onClick={() => setMenuOpen(false)}
                className="text-[#525860] hover:text-[#173a2c]"
              >
                {c.name}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openChat();
              }}
              className="mt-1 rounded-xl bg-[#173a2c] px-4 py-2.5 text-center text-xs font-semibold text-white cursor-pointer"
            >
              Ask CatLitterBudget AI Advisor
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
