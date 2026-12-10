#!/usr/bin/env node
/**
 * Builds data/seo-plan.json (compact NDJSON: 1 line per object)
 * Exact counts: 1,500 transactional + 100 informational = 1,600 total
 * Zero keyword cannibalization: every entry has a unique primaryKeyword, slug, and core token signature.
 */
import fs from "node:fs";
import path from "node:path";

const OUT_PATH = path.join(process.cwd(), "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function toSlug(str) {
  return str
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const STOP_WORDS = new Set(["best", "top", "for", "with", "and", "the", "a", "an", "in", "on", "of", "to", "vs", "review", "reviews", "guide", "cat", "litter"]);
function coreSig(type, kw) {
  return (
    type +
    ":" +
    kw
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w && !STOP_WORDS.has(w))
      .sort()
      .join("|")
  );
}

// Curated dimensions per cluster to generate 100% distinct, natural, high-intent commercial keywords
const CLAY_BRANDS = [
  "Dr Elsey Ultra", "Arm Hammer Clump Seal", "Arm Hammer Slide", "Tidy Cats 24 7",
  "Tidy Cats Lightweight", "Fresh Step Extreme", "Fresh Step Clean Paws", "Boxiecat Pro",
  "Ever Clean Unscented", "Scoop Away Complete", "Special Kitty Clumping", "Purina Max",
  "Cat Pride Max Power", "Frisco Multi Cat Clay", "So Phresh Extreme", "Target Up Up Clay",
  "Kirkland Signature Clay", "Paws Happy Life Clay", "Litter Purrfect", "Precious Cat Classic",
];
const CLAY_SCENARIOS = [
  "1 cat studio apartment", "2 cats daily scooping", "3 cats heavy urine output",
  "long hair Persian cats", "high peeing senior cats", "stainless steel litter pan",
  "automatic globe litter box", "enclosed hooded box", "carpeted bedroom corner",
  "humid basement setup", "40 lb bulk value pack", "20 lb easy pour jug",
];

const NATURAL_TYPES = [
  "Tofu Pellet", "Crushed Corn", "Sifted Wheat", "Grass Seed", "Walnut Shell",
  "Cassava Root", "Pea Husk", "Olive Pit", "Barley Clumping", "Soybean Fiber",
  "Coconut Coir Blend", "Bamboo Charcoal Tofu", "Sustainably Yours Corn",
  "Worlds Best Corn", "swheat Scoop Wheat", "Naturally Fresh Walnut",
  "SmartCat Grass Seed", "Pidan Tofu", "Tuft Paw Tofu", "Michu Tofu",
];
const NATURAL_CONTEXTS = [
  "single cat low tracking", "two cats flushable safe", "kittens sensitive paws",
  "small bathroom odor control", "asthmatic indoor cats", "zero dust pour",
  "high humidity climate", "automatic sifting pan", "senior arthritic cats",
  "eco friendly budget", "multi cat 28 lb bag",
];

const PELLET_TYPES = [
  "Kiln Dried Pine Pellets", "Tractor Supply Bedding Pellets", "Feline Pine Non Clumping",
  "Exquisicat Paper Pellets", "Yesterday News Recycled Paper", "Okocat Wood Clumping",
  "Okocat Mini Pellets", "Frisco Pine Pellets", "So Phresh Paper Pellets",
  "Fresh News Paper Litter", "Cedar Wood Pellets", "Hardwood Heating Pellets",
  "Breeze Zeolite Pellets", "Vibrant Life Pine Pellets", "Catit Pea Husk Pellets",
];
const PELLET_SETUPS = [
  "two tier sifting box", "1 cat annual budget", "2 cats sawdust control",
  "post surgery recovery", "declawed sensitive paws", "zero tracking hallway",
  "40 lb farm store bag", "small apartment odor test", "multi cat 30 day cost",
  "stainless sifting tray",
];

const CRYSTAL_BRANDS = [
  "PrettyLitter Health Monitor", "Ultra Pet Micro Crystals", "Fresh Step Crystals",
  "ScoopFree Blue Crystals", "Vibrant Life Silica", "Frisco Crystal Litter",
  "PetSafe Premium Crystals", "Dr Elsey Respiratory Relief Silica", "Mimi Litter Crystals",
  "Genius Litter Health Indicator", "Skoon Diatom Pebbles", "Litter Pearls Micro",
  "So Phresh Silica Crystals", "Boxiecat Crystal", "Chewy Frisco Micro Silica",
];
const CRYSTAL_NEEDS = [
  "1 cat 30 day longevity", "2 cats moisture saturation", "ScoopFree reusable tray",
  "low dust bedroom pan", "lightweight senior owner", "ammonia odor benchmark",
  "micro crystal paw comfort", "monthly subscription cost", "humidity performance",
];

const LOW_DUST_FORMULAS = [
  "Dr Elsey Respiratory Relief", "Boxiecat Air Barley", "Sustainably Yours Large Grain",
  "SmartCat Unscented Grass", "Worlds Best Unscented", "Fresh Step Simply Unscented",
  "Arm Hammer Cloud Control", "Tidy Cats Free Clean", "Okocat Less Mess",
  "Pidan Unscented Tofu", "Tuft Paw Really Great", "Catalyst Unscented Wood",
  "Ever Clean Extra Strong Unscented", "Michu Unscented Soy", "Garfield Unscented Cassava",
];
const LOW_DUST_NEEDS = [
  "feline asthma relief", "allergy prone owner", "black tile floor no dust",
  "nursery adjacent box", "post dental surgery", "kitten first litter",
  "long coat ragdoll", "enclosed top entry box", "sensitive nose household",
  "30 day dust free test",
];

const MULTICAT_SETUPS = [
  "2 cats 1 bedroom apartment", "2 cats 2 litter boxes", "3 cats 40 lb bulk clay",
  "3 cats corn vs clay cost", "4 cats heavy ammonia control", "4 cats pine pellet sifting",
  "5 cats annual litter budget", "2 large Maine Coons", "3 indoor adult tabbies",
  "2 senior diabetic cats high urine", "3 kittens transition setup",
  "2 cats automatic globe cost", "4 cats stainless steel station", "3 cats tofu bulk pack",
  "2 cats crystal vs clumping", "5 cats farm pine pellets",
];
const MULTICAT_BRANDS = [
  "Arm Hammer Platinum Multi Cat", "Tidy Cats Glade Multi Cat", "Fresh Step Multi Cat",
  "Dr Elsey Multi Cat", "Worlds Best Multi Cat", "Scoop Away Multi Cat",
  "BoxiePro Deep Clean", "Okocat Super Soft Multi Cat", "Ever Clean Multi Cat",
  "Cat Pride Fresh Light", "Frisco Multi Cat Unscented",
];

const COMPARE_LEFT = [
  "Dr Elsey Ultra", "Arm Hammer Clump Seal", "Tidy Cats 24 7", "Fresh Step Extreme",
  "Worlds Best Corn", "PrettyLitter Silica", "Feline Pine Pellets", "Boxiecat Pro",
  "Sustainably Yours", "Okocat Wood", "ScoopFree Crystals", "SmartCat Grass",
  "Tuft Paw Tofu", "Pidan Tofu", "Arm Hammer Slide", "Swheat Scoop",
  "Naturally Fresh Walnut", "Ever Clean",
];
const COMPARE_RIGHT = [
  "Tidy Cats Lightweight", "Fresh Step Clean Paws", "Arm Hammer Cloud Control",
  "BoxiePro", "Dr Elsey Respiratory", "Ultra Pet Crystals", "Tractor Supply Pine",
  "Catalyst Soft Wood", "Michu Tofu", "Scoop Away", "Frisco Multi Cat",
  "Cat Pride Max", "Garfield Cassava", "Breeze System", "Litter Pearls",
];

const MANUAL_BOX_TYPES = [
  "304 Stainless Steel XL Pan", "High Sided 12 Inch Plastic Box", "Top Entry Covered Box",
  "Low Entry Senior Cat Pan", "Open Wide Rim Giant Box", "Corner Triangular Litter Box",
  "Hidden Furniture Cabinet Box", "Foldable Travel Litter Pan", "Stainless Box with Lid",
  "Extra Deep 8 Inch Steel Pan", "Two Piece Snap Hooded Box", "Clear Acrylic Splash Guard Box",
  "Jumbo 24x16 Maine Coon Pan", "Dual Entrance Swing Door Box", "Non Stick Coated Metal Pan",
];
const MANUAL_BOX_FEATURES = [
  "high peeing cats", "multi cat 20 lb", "easy 30 second wash", "zero odor absorption",
  "under $50 budget", "small bathroom corner", "kittens and seniors", "heavy diggers",
  "stop litter scatter", "dog proof lid",
];

const AUTO_BOX_MODELS = [
  "Litter Robot 4", "Litter Robot 3 Connect", "PETKIT PuraMax 2", "PETKIT Pura X",
  "Catlink Scooper Pro", "Neakasa M1 Open Top", "Casa Leo Loo Too", "PetSafe ScoopFree",
  "Popur X5 Self Cleaning", "Whisker Hopper Setup", "Omega Paw Roll N Clean",
  "Arm Hammer Sifting Pan", "Purina Breeze Pellet System", "Van Ness Sifting Box",
  "Stainless Two Tier Sifting Pan", "Modkat Flip Litter Box", "els pet Self Cleaning",
];
const AUTO_BOX_ANGLES = [
  "12 month litter savings", "2 cat clay usage", "3 cat waste drawer",
  "large 18 lb cat fit", "quiet bedroom operation", "pinch safety sensor",
  "pine pellet sifting", "annual bag cost", "under $300 budget",
];

const MAT_TYPES = [
  "Double Layer EVA Honeycomb Mat", "XL Silicone Waterproof Mat", "Phthalate Free Rubber Trapper",
  "Washable Cotton Litter Rug", "36x24 Jumbo Litter Mat", "47x36 Two Box Mega Mat",
  "Textured Microfiber Chenille Mat", "Curved Corner Litter Mat", "Hard Plastic Ramp Catcher",
  "Foam Mesh Envelope Mat", "Urine Proof Vinyl Underlay", "Machine Washable Bamboo Mat",
];
const MAT_CASES = [
  "pine pellet scatter", "fine silica crystals", "clumping clay granules",
  "hardwood floor protection", "carpeted room grip", "easy hose rinse",
  "sensitive cat paws", "under $25 value", "two side by side boxes",
  "top entry exit",
];

const ACCESSORY_TYPES = [
  "Cast Aluminum Deep Scoop", "Fine Mesh Speed Sifter Scoop", "Long Handle 32 Inch Scoop",
  "Litter Genie Plus Pail", "Litter Genie XL Multi Cat", "Ubbi Steel Litter Pail",
  "Compostable Heavy Duty Liners", "Drawstring Jumbo Box Liners", "Activated Charcoal Deodorizer",
  "Baking Soda Odor Absorber", "Stainless Steel Scoop Holder", "HEPA Room Air Purifier",
];
const ACCESSORY_ANGLES = [
  "daily 10 second scooping", "pine sawdust sifting", "micro crystal separating",
  "zero plastic bend", "14 day odor lock", "refill bag annual cost",
  "2 cat apartment", "3 cat heavy clumps", "under $20 upgrade",
];

const BUDGET_SETUPS = [
  "Under $150 Yearly 1 Cat Setup", "Under $250 Yearly 2 Cat Setup", "Under $350 Yearly 3 Cat Setup",
  "College Apartment Budget Kit", "Subscribe Save 40 lb Strategy", "Costco vs Chewy Bulk Clay",
  "Tractor Supply Pine Pellet Hack", "DIY Two Tier Sifting Budget", "Stainless Pan Plus Bulk Clay",
  "Low Waste Automatic ROI Setup",
];
const BUDGET_MODIFIERS = [
  "cost per day breakdown", "12 month supply math", "minimal scatter kit",
  "zero plastic replacement", "best value 2026", "apartment odor control",
];

const CLUSTER_CONFIG = [
  { slug: "clumping-clay-litters", trans: 200, info: 12 },
  { slug: "natural-plant-litters", trans: 175, info: 10 },
  { slug: "pellet-wood-paper-litters", trans: 125, info: 8 },
  { slug: "crystal-silica-litters", trans: 110, info: 8 },
  { slug: "low-dust-sensitive-litters", trans: 125, info: 9 },
  { slug: "multi-cat-odor-litters", trans: 140, info: 12 },
  { slug: "litter-brand-comparisons", trans: 150, info: 6 },
  { slug: "manual-litter-boxes", trans: 135, info: 9 },
  { slug: "automatic-sifting-boxes", trans: 110, info: 8 },
  { slug: "litter-mats-trappers", trans: 100, info: 7 },
  { slug: "scoops-disposal-accessories", trans: 80, info: 6 },
  { slug: "budget-bulk-setups", trans: 50, info: 5 },
];

const usedSlugs = new Set();
const usedKeywords = new Set();
const usedSigs = new Set();

function registerUnique(type, title, kw, cluster, focus, brief, targetSlug = "") {
  const slug = toSlug(title);
  const sig = coreSig(type, kw);
  if (usedSlugs.has(slug) || usedKeywords.has(kw.toLowerCase()) || usedSigs.has(sig)) {
    return null;
  }
  usedSlugs.add(slug);
  usedKeywords.add(kw.toLowerCase());
  usedSigs.add(sig);
  return {
    type,
    cluster,
    slug,
    primaryKeyword: kw,
    title,
    amazonProductFocus: focus,
    targetTransactionalSlug: targetSlug,
    uniqueVisualBrief: type === "transactional" ? brief : null,
  };
}

function buildTransactionalForCluster(clusterSlug, count) {
  const results = [];
  const tryPush = (title, kw, focus, brief) => {
    if (results.length >= count) return;
    const item = registerUnique("transactional", title, kw, clusterSlug, focus, brief);
    if (item) {
      item.searchIntentSummary = `Commercial buyer comparison for ${kw}, evaluating cost per day, dust control, odor locking, and cleanup ease.`;
      item.minWords = 1100;
      item.targetWords = "1200-1800";
      item.requiresImage = true;
      results.push(item);
    }
  };

  if (clusterSlug === "clumping-clay-litters") {
    for (const b of CLAY_BRANDS) {
      for (const s of CLAY_SCENARIOS) {
        tryPush(
          `${b} Review for ${s}: Cost Per Day, Clump Strength & Dust Test`,
          `${b.toLowerCase()} ${s}`,
          b,
          `Scoop lifting firm clay clump inside a litter box for ${b} in ${s}`
        );
      }
    }
  } else if (clusterSlug === "natural-plant-litters") {
    for (const t of NATURAL_TYPES) {
      for (const c of NATURAL_CONTEXTS) {
        tryPush(
          `Best ${t} Cat Litter for ${c}: Annual Cost & Tracking Review`,
          `${t.toLowerCase()} cat litter ${c}`,
          `${t} cat litter`,
          `Natural ${t} granules inside a clean open pan for ${c}`
        );
      }
    }
  } else if (clusterSlug === "pellet-wood-paper-litters") {
    for (const p of PELLET_TYPES) {
      for (const s of PELLET_SETUPS) {
        tryPush(
          `${p} for ${s}: Real Annual Savings & Dust Comparison`,
          `${p.toLowerCase()} ${s}`,
          p,
          `Clean ${p} inside a sifting litter pan for ${s}`
        );
      }
    }
  } else if (clusterSlug === "crystal-silica-litters") {
    for (const b of CRYSTAL_BRANDS) {
      for (const n of CRYSTAL_NEEDS) {
        tryPush(
          `${b} Review for ${n}: Days Lasted vs Monthly Cost`,
          `${b.toLowerCase()} ${n}`,
          b,
          `Translucent ${b} silica crystals poured cleanly in a tray for ${n}`
        );
      }
    }
  } else if (clusterSlug === "low-dust-sensitive-litters") {
    for (const f of LOW_DUST_FORMULAS) {
      for (const n of LOW_DUST_NEEDS) {
        tryPush(
          `${f} Low-Dust Litter for ${n}: Dust Cloud & Price Analysis`,
          `${f.toLowerCase()} ${n}`,
          f,
          `Clean pour of ${f} showing zero airborne dust for ${n}`
        );
      }
    }
  } else if (clusterSlug === "multi-cat-odor-litters") {
    for (const s of MULTICAT_SETUPS) {
      for (const b of MULTICAT_BRANDS) {
        tryPush(
          `${b} for ${s}: Multi-Cat Odor & Cost Per Day Test`,
          `${b.toLowerCase()} ${s}`,
          b,
          `Dual litter boxes with ${b} arranged for ${s}`
        );
      }
    }
  } else if (clusterSlug === "litter-brand-comparisons") {
    for (const l of COMPARE_LEFT) {
      for (const r of COMPARE_RIGHT) {
        if (l === r) continue;
        tryPush(
          `${l} vs ${r}: Which Costs Less Per Year & Has Less Dust?`,
          `${l.toLowerCase()} vs ${r.toLowerCase()}`,
          `${l} and ${r} cat litter`,
          `Side-by-side comparison of ${l} and ${r} litter textures in matching bowls`
        );
      }
    }
  } else if (clusterSlug === "manual-litter-boxes") {
    for (const m of MANUAL_BOX_TYPES) {
      for (const f of MANUAL_BOX_FEATURES) {
        tryPush(
          `Best ${m} for ${f}: Odor Resistance & Cleanup Guide`,
          `${m.toLowerCase()} ${f}`,
          m,
          `${m} positioned neatly on a floor mat for ${f}`
        );
      }
    }
  } else if (clusterSlug === "automatic-sifting-boxes") {
    for (const a of AUTO_BOX_MODELS) {
      for (const ang of AUTO_BOX_ANGLES) {
        tryPush(
          `${a} Buyer's Guide for ${ang}: Litter Savings & Maintenance`,
          `${a.toLowerCase()} ${ang}`,
          a,
          `Modern ${a} self-cleaning unit in a tidy utility corner for ${ang}`
        );
      }
    }
  } else if (clusterSlug === "litter-mats-trappers") {
    for (const mt of MAT_TYPES) {
      for (const mc of MAT_CASES) {
        tryPush(
          `Best ${mt} for ${mc}: Scatter Capture & Washability Review`,
          `${mt.toLowerCase()} ${mc}`,
          mt,
          `${mt} catching granules in front of a litter box for ${mc}`
        );
      }
    }
  } else if (clusterSlug === "scoops-disposal-accessories") {
    for (const ac of ACCESSORY_TYPES) {
      for (const aa of ACCESSORY_ANGLES) {
        tryPush(
          `Best ${ac} for ${aa}: Durability & Cost Breakdown`,
          `${ac.toLowerCase()} ${aa}`,
          ac,
          `${ac} beside a clean litter pan setup for ${aa}`
        );
      }
    }
  } else if (clusterSlug === "budget-bulk-setups") {
    for (const bs of BUDGET_SETUPS) {
      for (const bm of BUDGET_MODIFIERS) {
        tryPush(
          `${bs}: Complete ${bm} & Gear Checklist`,
          `${bs.toLowerCase()} ${bm}`,
          bs,
          `Organized bulk cat litter station with 40 lb bag and steel pan for ${bs}`
        );
      }
    }
  }

  if (results.length < count) {
    throw new Error(`Cluster ${clusterSlug} only generated ${results.length}/${count} transactional items!`);
  }
  return results;
}

// 100 distinct informational topics focused on 1-cat vs multi-cat consumption, bag duration, cost math, dust/odor science
const INFO_TOPICS_BY_CLUSTER = {
  "clumping-clay-litters": [
    "How Many Days Does a 20 lb Bag of Clumping Clay Litter Last for 1 Cat",
    "How Many Days Does a 40 lb Box of Clay Litter Last for 2 Cats",
    "Cost Per Day Formula: Comparing $22 18-Day Litter vs $29 30-Day Litter",
    "Why Shallow 2-Inch Clay Litter Beds Waste More Money Than 3-Inch Depth",
    "How Often Should You Do a Full Clay Litter Box Dump With 1 Cat",
    "Lightweight Clay vs Standard Heavy Clay: Which Lasts Longer Per Dollar",
    "Why Cheap Clay Litter Crumbles During Scooping and Doubles Annual Spend",
    "How Diet and Hydration Change Daily Clay Litter Consumption Rates",
    "Does Scented Clay Litter Mask Odor Longer or Force Earlier Box Changes",
    "How to Measure Real Litter Longevity in Days Using a Kitchen Scale",
    "Sodium Bentonite Absorption Math: Why Tight Clumps Save 25% Per Year",
    "Transitioning a Stubborn Cat From Clay to Lower-Cost Litter Without Avoidance",
  ],
  "natural-plant-litters": [
    "How Long Does a 14 lb Bag of Corn Litter Last for 1 vs 2 Cats",
    "Tofu Pellet Litter Longevity: Real Days Per 6 lb Vacuum Bag",
    "Corn vs Wheat vs Grass Seed Litter: Annual Cost Comparison for Apartments",
    "Why Plant-Based Litters Weigh Half as Much as Clay Yet Last Longer",
    "How Humidity Affects Corn and Wheat Litter Longevity in Summer",
    "Are Flushable Tofu Litters Safe for Home Plumbing and Septic Tanks",
    "Walnut Shell Litter Dust and Stain Reality Check Over 90 Days",
    "Cassava vs Corn Litter: Clump Speed and Wasted Granule Comparison",
    "How to Store Bulk Plant-Based Cat Litter to Prevent Pantry Moths",
    "1-Cat Annual Budget: Natural Plant Litter vs Traditional Clumping Clay",
  ],
  "pellet-wood-paper-litters": [
    "How Much Do Kiln-Dried Pine Pellets Cost Per Year for 1 Cat vs 3 Cats",
    "How a Two-Tier Sifting Box Cuts Pine Pellet Consumption by 40 Percent",
    "Horse Bedding Pellets vs Branded Feline Pine: Safety and Cost Math",
    "How Often to Empty Sawdust From a Pine Pellet Sifting Tray",
    "Recycled Paper Pellet Longevity: Daily Urine Absorption Capacity",
    "Why Non-Clumping Pellets Require Zero Scraping and Less Scoop Time",
    "Wood Pellet Odor Control Science: Pine Terpenes vs Ammonia",
    "Mixing Pine Pellets With Clumping Litter: Does It Save Money or Fail",
  ],
  "crystal-silica-litters": [
    "Does One 8 lb Bag of Crystal Litter Really Last 30 Days for 1 Cat",
    "Why Crystal Silica Litter Fails Early in 2-Cat and 3-Cat Households",
    "Health-Indicator Crystal Litter Color Chart: What pH Shifts Mean",
    "Daily Stirring Routine That Extends Silica Crystal Life by 7 Days",
    "Micro-Crystals vs Standard Silica Pearls: Paw Comfort and Tracking",
    "Crystal Litter Annual Cost Breakdown vs Premium Clumping Clay",
    "How Bathroom Humidity Shortens Silica Gel Absorption Lifespan",
    "Why You Must Scoop Solid Waste Daily in Non-Clumping Crystal Boxes",
  ],
  "low-dust-sensitive-litters": [
    "How Airborne Litter Dust Affects Feline Asthma and Sneezing",
    "Why 99 Percent Dust-Free Claims Still Produce Clouds During Pouring",
    "Particle Size Guide: Fine Granules vs Heavy Pellets for Clean Floors",
    "Unscented vs Naturally Scented Litter: Avoiding Fragrance Irritation",
    "How High-Dust Clay Litter Increases Floor Mopping and Filter Costs",
    "Post-Surgery Litter Rules: Why Dust-Free Paper Prevents Incision Risk",
    "Testing Litter Dust at Home With the Dark Towel and Flashlight Method",
    "Long-Haired Cat Coat Trapping: Low-Dust Heavy Granules vs Fine Sand",
    "Indoor Air Quality Near Litter Boxes: VOCs, Silica, and Ventilation",
  ],
  "multi-cat-odor-litters": [
    "How Much Cat Litter Do 2 Cats Use Per Month on Average",
    "3-Cat Household Litter Budget: Monthly Pounds and Annual Dollar Math",
    "4-Cat and 5-Cat Litter Consumption: Why Bulk Buying Becomes Mandatory",
    "The N+1 Litter Box Rule: How Box Count Affects Litter Longevity",
    "Why Ammonia Odor Spikes in Multi-Cat Homes Even With Daily Scooping",
    "Scooping Once vs Twice Daily: How Frequency Changes Bag Lifespan",
    "Large Breed Litter Consumption: Maine Coon vs Domestic Shorthair Math",
    "Senior Cats With Kidney Issues: Estimating Extra Daily Litter Output",
    "How Litter Box Placement Prevents Territorial Blocking in Multi-Cat Homes",
    "2-Cat vs 1-Cat Full Dump Schedule: Avoiding Premature Litter Waste",
    "Shared Automatic Box vs Multiple Manual Pans for 3 Cats: Cost Comparison",
    "Eliminating Multi-Cat Urine Odor Without Expensive Chemical Sprays",
  ],
  "litter-brand-comparisons": [
    "How to Normalize Cat Litter Prices by Cost Per Day Instead of Per Pound",
    "Why Weight-Per-Bag Misleads Buyers Comparing Clay, Corn, and Silica",
    "Store-Brand Grocery Litter vs Name-Brand Bulk Boxes: 12-Month Audit",
    "Subscription Litter Services vs Amazon Subscribe & Save: Real Unit Cost",
    "How Packaging Shrinkflation Changed Major Cat Litter Bag Sizes",
    "Reading Litter Reviews Correctly: Separating Paid Hype From Duration Data",
  ],
  "manual-litter-boxes": [
    "Stainless Steel vs Plastic Litter Box: 5-Year Replacement Cost Math",
    "Why Scratched Plastic Pans Trap Urine Odor and Force Early Litter Dumps",
    "How Litter Box Dimensions Affect Cat Comfort and Digging Scatter",
    "High-Sided Open Boxes vs Covered Hoods: Ammonia Ventilation Tradeoffs",
    "Optimal Litter Depth Chart: 2 Inches vs 3 Inches vs 4 Inches",
    "Top-Entry Litter Box Pros and Cons for Arthritic or Senior Cats",
    "How Often to Deep-Wash a Stainless Steel vs Plastic Litter Pan",
    "Safe Enzymatic Cleaners for Litter Boxes Without Harsh Bleach Fumes",
    "Choosing Box Entry Height for Kittens and Mobility-Impaired Cats",
  ],
  "automatic-sifting-boxes": [
    "Automatic Litter Box ROI: How Many Months Until Litter Savings Pay It Off",
    "How Self-Cleaning Globe Units Reduce Clean Litter Waste by 30 Percent",
    "Why Wet Clumps Stick Inside Automatic Globes and How Delay Timers Fix It",
    "Annual Cost of Proprietary Waste Bags and Carbon Filters for Auto Boxes",
    "Can You Use Pine Pellets or Tofu Litter in Automatic Rotating Boxes",
    "Manual Two-Tier Sifting Pan vs $600 Electric Robot: 3-Year Cost Math",
    "Safety Sensors in Automatic Litter Boxes: Weight Thresholds for Kittens",
    "Helping Nervous Cats Acclimate to a Self-Cleaning Litter Machine",
  ],
  "litter-mats-trappers": [
    "How Much Wasted Clean Litter a Double-Layer Honeycomb Mat Recovers",
    "EVA Foam vs Silicone vs Chenille Litter Mats: Wash Time Comparison",
    "Correct Litter Mat Placement and Sizing to Catch Leap-Out Scatter",
    "How to Clean Urine Accidents Out of Double-Layer Trapper Mats",
    "Protecting Hardwood and Laminate Floors Under High-Traffic Litter Boxes",
    "Why Textured Rugs Fail With Clay Clumps Compared to Open-Cell Mats",
    "Two-Box Litter Station Mat Layout for Multi-Cat Hallways",
  ],
  "scoops-disposal-accessories": [
    "Aluminum vs Plastic Litter Scoops: Why Slot Width Controls Litter Waste",
    "How Using a Fine-Mesh Scoop Extends Bag Duration by Catching Micro-Clumps",
    "Litter Genie Refill Cost Math vs Standard Biodegradable Bag Alternatives",
    "How Sealed Waste Pails Reduce Weekly Trash Bag Consumption",
    "Baking Soda vs Activated Charcoal Deodorizers: Which Actually Works",
    "Setting Up a 60-Second Daily Scoop Station to Prevent Box Neglect",
  ],
  "budget-bulk-setups": [
    "Complete 1-Cat Annual Litter Budget: Realistic Low, Mid, and High Tiers",
    "How to Cut Your Annual Multi-Cat Litter Bill in Half Without Sacrificing Odor",
    "Seasonal Litter Storage Guide: Keeping Bulk 40 lb Bags Dry in Garages",
    "When Cheap Litter Costs More Than Premium Litter Over 365 Days",
    "Building a Zero-Odor Apartment Litter Corner Under $100 Total",
  ],
};

// Build full plan
const allItems = [];
let nextId = 1;

for (const cfg of CLUSTER_CONFIG) {
  const trans = buildTransactionalForCluster(cfg.slug, cfg.trans);
  const anchorSlug = trans[0].slug;
  for (const t of trans) {
    allItems.push({ id: nextId++, ...t, status: "pending" });
  }

  const infoTitles = INFO_TOPICS_BY_CLUSTER[cfg.slug] || [];
  if (infoTitles.length !== cfg.info) {
    throw new Error(`Cluster ${cfg.slug} info count mismatch: ${infoTitles.length} vs ${cfg.info}`);
  }
  for (let i = 0; i < infoTitles.length; i++) {
    const title = infoTitles[i];
    const kw = title.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
    const targetPillar = trans[i % trans.length].slug || anchorSlug;
    const item = registerUnique(
      "informational",
      title,
      kw,
      cfg.slug,
      cfg.slug.replace(/-/g, " "),
      null,
      targetPillar
    );
    if (!item) {
      throw new Error(`Collision on informational topic: ${title}`);
    }
    item.searchIntentSummary = `Educational household consumption and cost math guide answering: ${title}.`;
    item.minWords = 850;
    item.targetWords = "900-1300";
    item.requiresImage = false;
    allItems.push({ id: nextId++, ...item, status: "pending" });
  }
}

const ndjson = allItems.map((obj) => JSON.stringify(obj)).join("\n") + "\n";
fs.writeFileSync(OUT_PATH, ndjson);
console.log(`Generated ${allItems.length} entries in ${OUT_PATH}`);
