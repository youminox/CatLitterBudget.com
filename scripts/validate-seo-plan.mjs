#!/usr/bin/env node
/**
 * Validates data/seo-plan.json for:
 * - Exact counts: 1,500 transactional + 100 informational = 1,600 total
 * - 0 duplicate slugs
 * - 0 duplicate primaryKeywords
 * - 0 keyword cannibalization (normalized core token signature check)
 * - Valid targetTransactionalSlug references
 * - Strict requiresImage & minWords enforcement
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
if (!fs.existsSync(PLAN_PATH)) {
  console.error("Missing data/seo-plan.json");
  process.exit(1);
}

const lines = fs.readFileSync(PLAN_PATH, "utf8").split("\n").filter(Boolean);
const items = lines.map((l) => JSON.parse(l));

const transactional = items.filter((i) => i.type === "transactional");
const informational = items.filter((i) => i.type === "informational");

console.log(`Total: ${items.length} | Transactional: ${transactional.length} | Informational: ${informational.length}`);

let errors = 0;

if (transactional.length !== 1500) {
  console.error(`ERROR: Expected 1500 transactional, got ${transactional.length}`);
  errors++;
}
if (informational.length !== 100) {
  console.error(`ERROR: Expected 100 informational, got ${informational.length}`);
  errors++;
}

const slugs = new Set();
const keywords = new Set();
const coreSignatures = new Map();
const transactionalSlugs = new Set(transactional.map((t) => t.slug));

const STOP_WORDS = new Set(["best", "top", "for", "with", "and", "the", "a", "an", "in", "on", "of", "to", "vs", "review", "reviews", "guide", "cat", "litter"]);

function coreSignature(kw) {
  return kw
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !STOP_WORDS.has(w))
    .sort()
    .join("|");
}

for (const item of items) {
  if (slugs.has(item.slug)) {
    console.error(`DUPLICATE SLUG: ${item.slug}`);
    errors++;
  }
  slugs.add(item.slug);

  const kwNorm = item.primaryKeyword.toLowerCase().trim();
  if (keywords.has(kwNorm)) {
    console.error(`DUPLICATE KEYWORD: ${item.primaryKeyword}`);
    errors++;
  }
  keywords.add(kwNorm);

  const sig = `${item.type}:${coreSignature(item.primaryKeyword)}`;
  if (coreSignatures.has(sig)) {
    console.error(`CANNIBALIZATION RISK: "${item.primaryKeyword}" vs "${coreSignatures.get(sig)}"`);
    errors++;
  } else {
    coreSignatures.set(sig, item.primaryKeyword);
  }

  if (item.type === "informational") {
    if (item.requiresImage !== false || item.uniqueVisualBrief !== null || item.minWords !== 850) {
      console.error(`INVALID INFORMATIONAL SPEC: ${item.slug}`);
      errors++;
    }
    if (!transactionalSlugs.has(item.targetTransactionalSlug)) {
      console.error(`BROKEN targetTransactionalSlug on ${item.slug}: ${item.targetTransactionalSlug}`);
      errors++;
    }
  } else if (item.type === "transactional") {
    if (item.requiresImage !== true || !item.uniqueVisualBrief || item.minWords !== 1100) {
      console.error(`INVALID TRANSACTIONAL SPEC: ${item.slug}`);
      errors++;
    }
  }
}

if (errors > 0) {
  console.error(`Validation FAILED with ${errors} errors.`);
  process.exit(1);
}

console.log("Validation PASSED: 1,600 unique entries, 0 duplicates, 0 cannibalization risks.");
