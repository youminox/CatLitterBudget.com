export const SITE_DOMAIN = "CatLitterBudget.com";
export const SITE_NAME = "CatLitterBudget";
export const SITE_URL = "https://catlitterbudget.com";
export const SITE_TAGLINE = "Compare Two Cat Litters by Real Cost Per Day & Annual Household Budget";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterMeta {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    slug: "clumping-clay-litters",
    name: "Clumping Clay Litters",
    shortName: "Clumping Clay",
    description: "Compare traditional and lightweight clumping clay litters by cost per day, clump firmness, and dust control.",
    transactionalTarget: 200,
    informationalTarget: 12,
  },
  {
    slug: "natural-plant-litters",
    name: "Natural & Plant-Based Litters",
    shortName: "Natural & Tofu",
    description: "Tofu, corn, wheat, grass seed, and walnut shell litters tested for real bag longevity and low tracking.",
    transactionalTarget: 175,
    informationalTarget: 10,
  },
  {
    slug: "pellet-wood-paper-litters",
    name: "Pellet, Wood & Paper Litters",
    shortName: "Wood & Paper Pellets",
    description: "Pine pellets, cedar, and recycled paper litters evaluated for annual savings, low dust, and sifting ease.",
    transactionalTarget: 125,
    informationalTarget: 8,
  },
  {
    slug: "crystal-silica-litters",
    name: "Crystal & Silica Gel Litters",
    shortName: "Crystal Silica",
    description: "Silica crystal and micro-crystal litters measured by actual days between full dumps and monthly cost.",
    transactionalTarget: 110,
    informationalTarget: 8,
  },
  {
    slug: "low-dust-sensitive-litters",
    name: "Low-Dust & Sensitive-Cat Litters",
    shortName: "Low-Dust",
    description: "Unscented, hypoallergenic, and 99% dust-free litter formulas for asthma-prone cats and clean apartments.",
    transactionalTarget: 125,
    informationalTarget: 9,
  },
  {
    slug: "multi-cat-odor-litters",
    name: "Multi-Cat & Odor-Control Litters",
    shortName: "Multi-Cat Odor",
    description: "Heavy-duty ammonia control and high-yield litter economics for 2 to 5+ cat households.",
    transactionalTarget: 140,
    informationalTarget: 12,
  },
  {
    slug: "litter-brand-comparisons",
    name: "Head-to-Head Brand Comparisons",
    shortName: "Brand vs Brand",
    description: "Direct Brand A vs. Brand B matchups comparing bag price, real-world days, dust, and annual spend.",
    transactionalTarget: 150,
    informationalTarget: 6,
  },
  {
    slug: "manual-litter-boxes",
    name: "Manual & Stainless Steel Litter Boxes",
    shortName: "Litter Boxes",
    description: "Stainless steel pans, high-sided boxes, top-entry designs, and XL tubs rated for odor resistance and cleanup.",
    transactionalTarget: 135,
    informationalTarget: 9,
  },
  {
    slug: "automatic-sifting-boxes",
    name: "Automatic & Sifting Litter Boxes",
    shortName: "Auto & Sifting",
    description: "Self-cleaning and manual sifting boxes analyzed for 12-month litter savings and maintenance effort.",
    transactionalTarget: 110,
    informationalTarget: 8,
  },
  {
    slug: "litter-mats-trappers",
    name: "Litter Mats & Scatter Trappers",
    shortName: "Litter Mats",
    description: "Double-layer EVA honeycomb mats, silicone trays, and XL floor trappers tested for washability and grip.",
    transactionalTarget: 100,
    informationalTarget: 7,
  },
  {
    slug: "scoops-disposal-accessories",
    name: "Scoops, Pails & Disposal Gear",
    shortName: "Scoops & Disposal",
    description: "Cast-aluminum scoops, sealed disposal pails, refill bags, and deodorizers that cut daily cleanup time.",
    transactionalTarget: 80,
    informationalTarget: 6,
  },
  {
    slug: "budget-bulk-setups",
    name: "Budget & Bulk Litter Setups",
    shortName: "Budget & Bulk",
    description: "Value-size bags, Subscribe & Save bundles, and complete multi-cat setups engineered for lowest annual cost.",
    transactionalTarget: 50,
    informationalTarget: 5,
  },
];

export function getClusterMeta(slug: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.slug === slug);
}
