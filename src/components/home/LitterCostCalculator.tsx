"use client";

import { useMemo, useState } from "react";
import { buildAmazonSearchUrl, detectUserAmazonRegion } from "@/lib/amazon";
import { openChat } from "@/lib/chat-constants";

interface LitterPreset {
  label: string;
  cats: number;
  aName: string;
  aPrice: number;
  aDays: number;
  bName: string;
  bPrice: number;
  bDays: number;
}

const PRESETS: LitterPreset[] = [
  {
    label: "1 Cat: $22 (18d) vs $29 (30d)",
    cats: 1,
    aName: "Budget Clay Box (20 lb)",
    aPrice: 22,
    aDays: 18,
    bName: "High-Yield Clumping / Crystal (30d)",
    bPrice: 29,
    bDays: 30,
  },
  {
    label: "2 Cats: Clay $24 (12d) vs Corn $34 (24d)",
    cats: 2,
    aName: "Standard Scented Clay (25 lb)",
    aPrice: 24,
    aDays: 12,
    bName: "Concentrated Corn Litter (28 lb)",
    bPrice: 34,
    bDays: 24,
  },
  {
    label: "3 Cats: Bulk Clay $26 (10d) vs Pine Pellets $18 (14d)",
    cats: 3,
    aName: "Multi-Cat Clay Box (40 lb)",
    aPrice: 26,
    aDays: 10,
    bName: "Kiln-Dried Pine Pellets (40 lb)",
    bPrice: 18,
    bDays: 14,
  },
];

export default function LitterCostCalculator() {
  const [cats, setCats] = useState(1);
  const [aName, setAName] = useState("Litter A (e.g. $22 Bag)");
  const [aPrice, setAPrice] = useState(22);
  const [aDays, setADays] = useState(18);

  const [bName, setBName] = useState("Litter B (e.g. $29 Bag)");
  const [bPrice, setBPrice] = useState(29);
  const [bDays, setBDays] = useState(30);

  const stats = useMemo(() => {
    const safeAPrice = Math.max(1, aPrice);
    const safeADays = Math.max(1, aDays);
    const safeBPrice = Math.max(1, bPrice);
    const safeBDays = Math.max(1, bDays);

    const aDaily = safeAPrice / safeADays;
    const bDaily = safeBPrice / safeBDays;

    const aMonthly = aDaily * 30.4;
    const bMonthly = bDaily * 30.4;

    const aAnnual = aDaily * 365;
    const bAnnual = bDaily * 365;

    const aBagsYear = 365 / safeADays;
    const bBagsYear = 365 / safeBDays;

    const winner = aAnnual <= bAnnual ? "A" : "B";
    const annualSavings = Math.abs(aAnnual - bAnnual);
    const perCatAnnualA = aAnnual / Math.max(1, cats);
    const perCatAnnualB = bAnnual / Math.max(1, cats);

    return {
      aDaily,
      bDaily,
      aMonthly,
      bMonthly,
      aAnnual,
      bAnnual,
      aBagsYear,
      bBagsYear,
      winner,
      annualSavings,
      perCatAnnualA,
      perCatAnnualB,
    };
  }, [aPrice, aDays, bPrice, bDays, cats]);

  function applyPreset(p: LitterPreset) {
    setCats(p.cats);
    setAName(p.aName);
    setAPrice(p.aPrice);
    setADays(p.aDays);
    setBName(p.bName);
    setBPrice(p.bPrice);
    setBDays(p.bDays);
  }

  const region = typeof window !== "undefined" ? detectUserAmazonRegion() : "US";
  const amazonCompareUrl = buildAmazonSearchUrl("best clumping cat litter 40 lb value", region);

  return (
    <section
      id="calculator"
      className="rounded-3xl border border-[#dcd4c6] bg-white p-5 shadow-sm sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#ece6da] pb-5 md:flex-row md:items-center">
        <div>
          <span className="inline-block rounded-full bg-[#f2eee6] px-3 py-1 text-xs font-semibold text-[#173a2c]">
            2-Litter Real Cost-Per-Day Calculator
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
            Which Cat Litter Actually Costs Less Per Year?
          </h2>
          <p className="mt-1 text-sm text-[#525860]">
            Enter what each bag or box costs and how many days it really lasts in your home.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-[#e4ddd0] bg-[#faf8f4] px-4 py-2.5">
          <label htmlFor="cats-select" className="text-xs font-semibold text-[#171a1c]">
            Cats in Home:
          </label>
          <select
            id="cats-select"
            value={cats}
            onChange={(e) => setCats(Number(e.target.value))}
            className="rounded-lg border border-[#dcd4c6] bg-white px-2.5 py-1 text-sm font-bold text-[#173a2c] outline-none"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Cat" : "Cats"}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => applyPreset(p)}
            className="rounded-full border border-[#e4ddd0] bg-[#faf8f4] px-3 py-1.5 text-xs font-medium text-[#173a2c] transition hover:bg-[#ece6da] cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {/* Litter A */}
        <div
          className={`rounded-2xl border p-5 transition ${
            stats.winner === "A"
              ? "border-[#173a2c] bg-[#f4f9f6]"
              : "border-[#e4ddd0] bg-[#faf8f4]"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#525860]">
              Option A
            </span>
            {stats.winner === "A" && (
              <span className="rounded-full bg-[#173a2c] px-2.5 py-0.5 text-[11px] font-bold text-white">
                Lower Annual Cost
              </span>
            )}
          </div>

          <div className="mt-3 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#525860]">Litter Name / Label</label>
              <input
                type="text"
                value={aName}
                onChange={(e) => setAName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#dcd4c6] bg-white px-3 py-2 text-sm font-medium outline-none focus:border-[#173a2c]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#525860]">
                  Package Price (US$)
                </label>
                <input
                  type="number"
                  min={1}
                  step="0.5"
                  value={aPrice}
                  onChange={(e) => setAPrice(Math.max(1, Number(e.target.value)))}
                  className="mt-1 w-full rounded-xl border border-[#dcd4c6] bg-white px-3 py-2 text-base font-bold text-[#171a1c] outline-none focus:border-[#173a2c]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#525860]">
                  Real Days It Lasts
                </label>
                <input
                  type="number"
                  min={1}
                  step="1"
                  value={aDays}
                  onChange={(e) => setADays(Math.max(1, Number(e.target.value)))}
                  className="mt-1 w-full rounded-xl border border-[#dcd4c6] bg-white px-3 py-2 text-base font-bold text-[#171a1c] outline-none focus:border-[#173a2c]"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#e4ddd0] pt-4 text-center">
            <div>
              <p className="text-[11px] text-[#525860]">Cost / Day</p>
              <p className="text-lg font-bold text-[#171a1c]">${stats.aDaily.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-[11px] text-[#525860]">Cost / Month</p>
              <p className="text-lg font-bold text-[#171a1c]">${stats.aMonthly.toFixed(0)}</p>
            </div>
            <div>
              <p className="text-[11px] text-[#525860]">Annual Cost</p>
              <p className="text-lg font-bold text-[#173a2c]">${stats.aAnnual.toFixed(0)}</p>
            </div>
          </div>
          <p className="mt-2 text-center text-[11px] text-[#525860]">
            ~{stats.aBagsYear.toFixed(1)} packages/year · ${stats.perCatAnnualA.toFixed(0)}/cat/year
          </p>
        </div>

        {/* Litter B */}
        <div
          className={`rounded-2xl border p-5 transition ${
            stats.winner === "B"
              ? "border-[#173a2c] bg-[#f4f9f6]"
              : "border-[#e4ddd0] bg-[#faf8f4]"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#525860]">
              Option B
            </span>
            {stats.winner === "B" && (
              <span className="rounded-full bg-[#173a2c] px-2.5 py-0.5 text-[11px] font-bold text-white">
                Lower Annual Cost
              </span>
            )}
          </div>

          <div className="mt-3 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#525860]">Litter Name / Label</label>
              <input
                type="text"
                value={bName}
                onChange={(e) => setBName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#dcd4c6] bg-white px-3 py-2 text-sm font-medium outline-none focus:border-[#173a2c]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#525860]">
                  Package Price (US$)
                </label>
                <input
                  type="number"
                  min={1}
                  step="0.5"
                  value={bPrice}
                  onChange={(e) => setBPrice(Math.max(1, Number(e.target.value)))}
                  className="mt-1 w-full rounded-xl border border-[#dcd4c6] bg-white px-3 py-2 text-base font-bold text-[#171a1c] outline-none focus:border-[#173a2c]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#525860]">
                  Real Days It Lasts
                </label>
                <input
                  type="number"
                  min={1}
                  step="1"
                  value={bDays}
                  onChange={(e) => setBDays(Math.max(1, Number(e.target.value)))}
                  className="mt-1 w-full rounded-xl border border-[#dcd4c6] bg-white px-3 py-2 text-base font-bold text-[#171a1c] outline-none focus:border-[#173a2c]"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#e4ddd0] pt-4 text-center">
            <div>
              <p className="text-[11px] text-[#525860]">Cost / Day</p>
              <p className="text-lg font-bold text-[#171a1c]">${stats.bDaily.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-[11px] text-[#525860]">Cost / Month</p>
              <p className="text-lg font-bold text-[#171a1c]">${stats.bMonthly.toFixed(0)}</p>
            </div>
            <div>
              <p className="text-[11px] text-[#525860]">Annual Cost</p>
              <p className="text-lg font-bold text-[#173a2c]">${stats.bAnnual.toFixed(0)}</p>
            </div>
          </div>
          <p className="mt-2 text-center text-[11px] text-[#525860]">
            ~{stats.bBagsYear.toFixed(1)} packages/year · ${stats.perCatAnnualB.toFixed(0)}/cat/year
          </p>
        </div>
      </div>

      {/* Verdict Bar */}
      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#173a2c] p-5 text-white sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#b7cfc4]">
            Annual Household Verdict ({cats} {cats === 1 ? "Cat" : "Cats"})
          </p>
          <p className="mt-1 font-display text-xl font-bold sm:text-2xl">
            {stats.annualSavings < 1
              ? "Both litters cost virtually the same per year."
              : `${stats.winner === "A" ? aName : bName} saves you $${stats.annualSavings.toFixed(0)}/year`}
          </p>
          <p className="mt-1 text-xs text-[#d6e4dd]">
            Option A: ${stats.aAnnual.toFixed(0)}/yr vs. Option B: ${stats.bAnnual.toFixed(0)}/yr
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() =>
              openChat(
                `Compare ${aName} ($${aPrice} lasting ${aDays} days) vs ${bName} ($${bPrice} lasting ${bDays} days) for ${cats} cat(s), including dust and odor control.`
              )
            }
            className="rounded-xl bg-white/15 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/25 cursor-pointer"
          >
            Ask AI About This Matchup
          </button>
          <a
            href={amazonCompareUrl}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="rounded-xl bg-[#c86d2d] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#b05d23]"
          >
            Compare Bulk Litter Prices on Amazon →
          </a>
        </div>
      </div>
    </section>
  );
}
