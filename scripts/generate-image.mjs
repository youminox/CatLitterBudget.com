#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for CatLitterBudget.com
 * STRICT RULE: ONLY runs for items with type === "transactional" and requiresImage === true.
 * Calls Supabase Edge Function `catlitterbudget-images` (gpt-image-2.5-flare, quality="low", output_format="webp"),
 * optimizes via `sharp` to strictly < 100 KB (<= 96 KB target), and enforces anti-similarity in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/catlitterbudget-images";
const TOKEN = "clb-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling (< 100 KB)

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm documentary eye-level shot across a bright modern pet-friendly laundry room",
  "50mm shallow depth-of-field close-up on a clean litter pan and metal scoop",
  "three-quarter wide angle showing a tidy hallway nook with a high-sided litter box and mat",
  "diagonal candid framing from bathroom doorway toward a stainless steel litter pan",
  "low-angle shot emphasizing a double-layer honeycomb litter mat catching stray granules",
  "overhead flat-lay of sealed cat litter bags, scoop, and clean measuring cup on tile",
  "40mm clean apartment corner shot with a top-entry litter box beside a houseplant",
  "tight 85mm detail of dust-free natural pellets inside a clean two-tier sifting tray",
  "eye-level side profile of an automatic self-cleaning litter unit in a sunlit mudroom",
  "natural 28mm wide interior shot showing two side-by-side multi-cat litter stations",
];

const LIGHTINGS = [
  "soft diffused morning sunlight through sheer apartment curtains",
  "crisp neutral 5000K indoor utility room overhead LED lighting",
  "warm late-afternoon golden sunbeam across hardwood flooring",
  "bright overcast daylight from a bathroom frosted window",
  "clean balanced interior daylight with gentle natural shadows",
  "warm evening indoor lamp lighting in a cozy living space",
  "soft north-facing window light on matte ceramic floor tiles",
];

const SETTINGS = [
  "minimalist oak hardwood apartment hallway",
  "clean white porcelain tile bathroom corner",
  "modern laundry room with stacked washer and storage shelf",
  "sunlit enclosed porch mudroom with slate tile",
  "tidy spare bedroom pet corner with woven storage basket",
  "bright contemporary kitchen-adjacent utility alcove",
  "spacious carpeted basement pet station with waterproof mat",
  "compact studio apartment alcove with vertical shelf",
];

const PALETTES = [
  "brushed stainless steel, warm oak wood, matte sage green, crisp white",
  "charcoal gray, natural kraft paper, warm terracotta, ivory",
  "matte black, light birch, soft sand beige, muted teal",
  "slate blue, clean off-white, brushed aluminum, warm walnut",
  "forest green, natural pine wood, cream ceramic, copper accent",
  "stone gray, pale linen, soft coral accent, warm ash",
  "navy blue, matte white, galvanized steel, natural tan",
];

const COMPOSITIONS = [
  "neat single-box station with scoop resting on holder",
  "two-litter comparison bags placed beside a clean pan",
  "open litter mat showing clean floor perimeter",
  "sealed disposal pail paired with high-sided box",
  "freshly poured litter depth visible inside clean pan",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n");
}

function loadPlan() {
  const lines = fs.readFileSync(SEO_PLAN_PATH, "utf8").split("\n").filter(Boolean);
  return lines.map((l) => JSON.parse(l));
}

function pickUniqueCombo(item, usedList) {
  const usedSignatures = new Set(usedList.map((u) => u.signature));
  const totalCombos =
    CAMERA_ANGLES.length * LIGHTINGS.length * SETTINGS.length * PALETTES.length * COMPOSITIONS.length;
  for (let offset = 0; offset < totalCombos; offset++) {
    const idx = item.id + offset;
    const camera = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
    const lighting = LIGHTINGS[Math.floor(idx / CAMERA_ANGLES.length) % LIGHTINGS.length];
    const setting = SETTINGS[Math.floor(idx / (CAMERA_ANGLES.length * LIGHTINGS.length)) % SETTINGS.length];
    const palette =
      PALETTES[
        Math.floor(idx / (CAMERA_ANGLES.length * LIGHTINGS.length * SETTINGS.length)) % PALETTES.length
      ];
    const composition =
      COMPOSITIONS[
        Math.floor(
          idx / (CAMERA_ANGLES.length * LIGHTINGS.length * SETTINGS.length * PALETTES.length)
        ) % COMPOSITIONS.length
      ];
    const signature = `${camera}|${lighting}|${setting}|${palette}|${composition}`;
    if (!usedSignatures.has(signature)) {
      return { camera, lighting, setting, palette, composition, signature };
    }
  }
  const fallbackSig = `unique-${item.id}-${Date.now()}`;
  return {
    camera: CAMERA_ANGLES[item.id % CAMERA_ANGLES.length],
    lighting: LIGHTINGS[item.id % LIGHTINGS.length],
    setting: SETTINGS[item.id % SETTINGS.length],
    palette: PALETTES[item.id % PALETTES.length],
    composition: COMPOSITIONS[item.id % COMPOSITIONS.length],
    signature: fallbackSig,
  };
}

async function compressUnder100KB(rawBuffer) {
  let width = 1024;
  let quality = 78;
  let buf = await sharp(rawBuffer)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toBuffer();

  while (buf.length >= MAX_BYTES && (quality > 35 || width > 640)) {
    if (quality > 45) {
      quality -= 8;
    } else {
      width = Math.max(640, Math.round(width * 0.85));
      quality = 68;
    }
    buf = await sharp(rawBuffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  const meta = await sharp(buf).metadata();
  return {
    buffer: buf,
    width: meta.width || width,
    height: meta.height || Math.round(width * 0.667),
    bytes: buf.length,
  };
}

export async function generateTransactionalImage(item, usedList) {
  if (item.type !== "transactional" || !item.requiresImage) {
    throw new Error(`Refusing image generation for non-transactional item: ${item.slug}`);
  }

  const outFile = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outFile)) {
    const stat = fs.statSync(outFile);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      const meta = await sharp(outFile).metadata();
      return {
        slug: item.slug,
        path: `/images/articles/${item.slug}.webp`,
        width: meta.width || 1024,
        height: meta.height || 683,
        bytes: stat.size,
        reused: true,
      };
    }
  }

  const combo = pickUniqueCombo(item, usedList);
  const subject = item.uniqueVisualBrief || `${item.amazonProductFocus} cat litter setup`;
  const prompt = `${subject}, ${combo.composition}, ${combo.camera}, ${combo.lighting}, in a ${combo.setting}, color palette ${combo.palette}`;

  let lastErr = null;
  for (let attempt = 1; attempt <= 8; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-clb-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt,
          size: "landscape",
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok || !json.b64_json) {
        const msg = String(json.error || `HTTP ${res.status}`);
        if (res.status === 429 || /rate limit/i.test(msg)) {
          const delay = Math.min(25000, 3500 * attempt) + Math.floor(Math.random() * 1000);
          await new Promise((r) => setTimeout(r, delay));
          lastErr = new Error(msg);
          continue;
        }
        throw new Error(msg);
      }

      const rawBuf = Buffer.from(json.b64_json, "base64");
      const optimized = await compressUnder100KB(rawBuf);
      if (optimized.bytes >= MAX_BYTES) {
        throw new Error(`Compressed image still >= 100KB (${optimized.bytes} bytes)`);
      }

      fs.writeFileSync(outFile, optimized.buffer);

      usedList.push({
        id: item.id,
        slug: item.slug,
        subject,
        action: combo.composition,
        setting: combo.setting,
        lighting: combo.lighting,
        palette: combo.palette,
        cameraAngle: combo.camera,
        signature: combo.signature,
        bytes: optimized.bytes,
        createdAt: new Date().toISOString(),
      });

      return {
        slug: item.slug,
        path: `/images/articles/${item.slug}.webp`,
        width: optimized.width,
        height: optimized.height,
        bytes: optimized.bytes,
        reused: false,
      };
    } catch (err) {
      lastErr = err;
      const delay = Math.min(25000, 3000 * attempt) + Math.floor(Math.random() * 1000);
      await new Promise((r) => setTimeout(r, delay));
    }
  }

  throw new Error(`Failed generating image for ${item.slug}: ${lastErr?.message || lastErr}`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const slugArg = process.argv[2];
  if (!slugArg) {
    console.error("Usage: node scripts/generate-image.mjs <transactional-slug>");
    process.exit(1);
  }
  const plan = loadPlan();
  const item = plan.find((p) => p.slug === slugArg);
  if (!item) {
    console.error("Slug not found in data/seo-plan.json:", slugArg);
    process.exit(1);
  }
  const usedList = loadUsedPrompts();
  generateTransactionalImage(item, usedList)
    .then((res) => {
      saveUsedPrompts(usedList);
      console.log("Generated:", res);
    })
    .catch((e) => {
      console.error(e);
      process.exit(1);
    });
}
