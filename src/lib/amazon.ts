export const AMAZON_TAG_US = "catlitterbudget-20";
export const AMAZON_TAG_ES = "catlitterbudget-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  cluster: string;
  asinUS?: string;
  asinES?: string;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
  priceRange?: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - USA & Americas (US): amazon.com with tag=catlitterbudget-20
 * - Spain & Europe (ES): amazon.es with tag=catlitterbudget-21
 */
export function buildAmazonUrl(
  product: Pick<AmazonProductRecommendation, "asinUS" | "asinES" | "queryUS" | "queryES">,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function buildAmazonSearchUrl(query: string, region: AmazonStoreRegion): string {
  const q = encodeURIComponent(query);
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the user is browsing from Spain/Europe or US/Americas.
 * SSR fallback is "US" since CatLitterBudget.com targets English-speaking cat owners.
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (tz.startsWith("Europe/Madrid") || tz.startsWith("Atlantic/Canary") || lang === "es-es") {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CLUSTER_PRODUCT_DEFAULTS: Record<string, AmazonProductRecommendation> = {
  "clumping-clay-litters": {
    id: "clb-clay-default",
    badge: "Best Value Clay",
    title: "Dr. Elsey's Ultra Unscented Clumping Clay Cat Litter (40 lb)",
    subtitle: "99% dust-free, hard-clumping bentonite clay engineered for low daily waste",
    features: [
      "Rock-solid clumps prevent wet crumble and extend box life",
      "Heavy granules stay in the pan instead of tracking across floors",
      "Unscented formula avoids perfume irritation for sensitive cats",
    ],
    cluster: "clumping-clay-litters",
    queryUS: "Dr Elseys Ultra Unscented Clumping Cat Litter 40 lb",
    queryES: "arena aglomerante gatos sin polvo 15 kg",
    ctaLabel: "Check Clumping Clay on Amazon",
    priceRange: "$19–$25",
  },
  "natural-plant-litters": {
    id: "clb-natural-default",
    badge: "Top Plant-Based Pick",
    title: "World's Best Cat Litter Multiple Cat Unscented Corn Formula",
    subtitle: "Lightweight concentrated corn granules that last longer per pound than clay",
    features: [
      "Fast-clumping natural corn traps ammonia odors on contact",
      "Lightweight bag makes full box changes and pouring effortless",
      "Free of synthetic fragrances and silica dust",
    ],
    cluster: "natural-plant-litters",
    queryUS: "Worlds Best Cat Litter Multiple Cat Unscented 28 lb",
    queryES: "arena gatos natural maiz tofu aglomerante",
    ctaLabel: "Check Plant Litter on Amazon",
    priceRange: "$24–$36",
  },
  "pellet-wood-paper-litters": {
    id: "clb-pellet-default",
    badge: "Lowest Annual Cost",
    title: "Feline Pine Original Non-Clumping Wood Pellet Cat Litter (40 lb)",
    subtitle: "Kiln-dried pine pellets that neutralize urine odor and cut annual litter spend",
    features: [
      "Costs pennies per day when paired with a two-tier sifting box",
      "Virtually zero airborne dust and minimal paw tracking",
      "100% natural compressed pine fibers without chemical additives",
    ],
    cluster: "pellet-wood-paper-litters",
    queryUS: "Feline Pine Original Cat Litter 40 lb",
    queryES: "pellets madera pino arena gatos 15 kg",
    ctaLabel: "Check Wood Pellets on Amazon",
    priceRange: "$18–$26",
  },
  "crystal-silica-litters": {
    id: "clb-crystal-default",
    badge: "30-Day Longevity",
    title: "PrettyLitter / Ultra Pet Crystal Silica Gel Cat Litter",
    subtitle: "Lightweight silica micro-crystals engineered for up to 30 days per single-cat bag",
    features: [
      "Absorbs urine moisture internally so crystals stay dry to the touch",
      "One 6–8 lb bag often replaces a 25 lb clay box for a month",
      "99% dust-free pour with minimal scooping of liquid waste",
    ],
    cluster: "crystal-silica-litters",
    queryUS: "Ultra Pet Micro Crystals Cat Litter unscented",
    queryES: "arena silice cristales gatos sin olor",
    ctaLabel: "Check Crystal Litter on Amazon",
    priceRange: "$22–$32",
  },
  "low-dust-sensitive-litters": {
    id: "clb-lowdust-default",
    badge: "Asthma-Friendly Pick",
    title: "Boxiecat Air / Sustainably Yours Low-Dust Unscented Litter",
    subtitle: "Triple-screened low-dust formula designed for allergy-prone cats and owners",
    features: [
      "Zero fragrance oils or artificial masking perfumes",
      "Flat-top clumping reduces scraping and airborne dust clouds",
      "Ideal for enclosed spaces, bedrooms, and small apartments",
    ],
    cluster: "low-dust-sensitive-litters",
    queryUS: "Boxiecat Gently Scented or Unscented Low Dust Cat Litter",
    queryES: "arena gatos sin polvo hipoalergenica sin perfume",
    ctaLabel: "Check Low-Dust Litter on Amazon",
    priceRange: "$22–$34",
  },
  "multi-cat-odor-litters": {
    id: "clb-multicat-default",
    badge: "Multi-Cat Powerhouse",
    title: "Arm & Hammer Clump & Seal Platinum Multi-Cat Litter (40 lb)",
    subtitle: "7-day odor-sealing micro-granules built for 2 to 4+ cat households",
    features: [
      "Seals heavy urine and fecal odor in seconds between scoopings",
      "Tight, scoopable clumps minimize wasted clean litter",
      "Large 40 lb box lowers cost per cat per day",
    ],
    cluster: "multi-cat-odor-litters",
    queryUS: "Arm and Hammer Clump and Seal Platinum Multi Cat 40 lb",
    queryES: "arena gatos varios gatos control olor aglomerante",
    ctaLabel: "Check Multi-Cat Litter on Amazon",
    priceRange: "$22–$30",
  },
  "litter-brand-comparisons": {
    id: "clb-compare-default",
    badge: "Side-by-Side Value",
    title: "Top-Rated Bulk Clumping & Natural Cat Litter Value Packs",
    subtitle: "Compare real cost per day across bestselling 28–40 lb multi-cat bags",
    features: [
      "Verified bag weights and real-world household duration benchmarks",
      "Compare dust rating, clump strength, and annual spend",
      "Available in single boxes or Subscribe & Save bulk packs",
    ],
    cluster: "litter-brand-comparisons",
    queryUS: "best clumping cat litter 40 lb multi cat value",
    queryES: "mejor arena aglomerante gatos ahorro paquete grande",
    ctaLabel: "Compare Top Litters on Amazon",
    priceRange: "$20–$38",
  },
  "manual-litter-boxes": {
    id: "clb-box-default",
    badge: "Lifetime Odor-Free Pan",
    title: "XL Stainless Steel High-Sided Cat Litter Box with Lid & Scoop",
    subtitle: "Non-porous 304 stainless steel pan that never absorbs urine odor or scratches",
    features: [
      "Outlasts plastic boxes by years—zero lingering smell",
      "6-inch to 12-inch high walls contain scatter and high-peeing cats",
      "Smooth non-stick surface cuts litter waste during scooping",
    ],
    cluster: "manual-litter-boxes",
    queryUS: "XL stainless steel cat litter box high sides",
    queryES: "arenero acero inoxidable gatos paredes altas xl",
    ctaLabel: "Check Stainless Boxes on Amazon",
    priceRange: "$45–$75",
  },
  "automatic-sifting-boxes": {
    id: "clb-auto-default",
    badge: "Litter-Saving Automation",
    title: "Self-Cleaning & Two-Tier Sifting Litter Box Systems",
    subtitle: "Automated and sifting boxes that reduce wasted clean litter by up to 35%",
    features: [
      "Separates only soiled clumps so clean litter stays in circulation",
      "Sealed waste drawer locks away multi-cat ammonia odor",
      "Pays back hardware cost via lower annual litter consumption",
    ],
    cluster: "automatic-sifting-boxes",
    queryUS: "automatic self cleaning cat litter box app control",
    queryES: "arenero autolimpiable gatos automatico",
    ctaLabel: "Check Automatic Boxes on Amazon",
    priceRange: "$90–$550",
  },
  "litter-mats-trappers": {
    id: "clb-mat-default",
    badge: "Easy-Wash Floor Guard",
    title: "Extra-Large Double-Layer EVA Honeycomb Cat Litter Trapper Mat",
    subtitle: "Waterproof urine-proof bottom layer with open-edge shake-out pocket",
    features: [
      "Catches clay, crystal, and pellet scatter right at the box exit",
      "Soft BPA-free EVA foam is gentle on sensitive cat paws",
      "Opens like an envelope to pour trapped clean litter back in",
    ],
    cluster: "litter-mats-trappers",
    queryUS: "XL double layer honeycomb cat litter mat waterproof",
    queryES: "alfombrilla arenero gatos doble capa impermeable xl",
    ctaLabel: "Check Litter Mats on Amazon",
    priceRange: "$18–$32",
  },
  "scoops-disposal-accessories": {
    id: "clb-scoop-default",
    badge: "Cleanup Upgrade",
    title: "Heavy-Duty Cast Aluminum Litter Scoop + Sealed Disposal Pail",
    subtitle: "Precision-slotted metal scoop and odor-lock pail for fast daily maintenance",
    features: [
      "Rigid aluminum blade scrapes stuck clumps without bending",
      "Optimal slot spacing sifts clean granules back into the pan",
      "Odor-locking pail holds 10–14 days of clumps for 1 cat",
    ],
    cluster: "scoops-disposal-accessories",
    queryUS: "metal cat litter scoop heavy duty aluminum",
    queryES: "pala arena gatos metalica aluminio resistente",
    ctaLabel: "Check Scoops & Pails on Amazon",
    priceRange: "$14–$35",
  },
  "budget-bulk-setups": {
    id: "clb-bulk-default",
    badge: "Lowest Cost Per Year",
    title: "Multi-Cat Bulk Litter & Stainless Pan Value Bundle",
    subtitle: "High-capacity 40 lb litter bags paired with durable low-waste accessories",
    features: [
      "Cuts cost per pound by 25–40% vs. small 10–14 lb grocery bags",
      "Designed for multi-cat homes seeking under-$0.50/day litter cost",
      "Durable tools eliminate annual plastic box replacements",
    ],
    cluster: "budget-bulk-setups",
    queryUS: "bulk cat litter 40 lb value pack multi cat",
    queryES: "arena gatos ahorro pack grande economico",
    ctaLabel: "Check Bulk Setups on Amazon",
    priceRange: "$20–$65",
  },
};

export function getDefaultProductForCluster(cluster: string): AmazonProductRecommendation {
  return CLUSTER_PRODUCT_DEFAULTS[cluster] || CLUSTER_PRODUCT_DEFAULTS["clumping-clay-litters"];
}
