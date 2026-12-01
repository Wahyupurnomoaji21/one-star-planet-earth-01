import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One-star review of Planet Earth.
// The joke treats the planet as a badly managed rental: gravity breaks
// things, it rains on the one day the laundry is out, and the landlord
// (whoever runs this place) has ignored every support ticket for the
// planet's whole 4.5-billion-year lifetime. Three concrete grievances,
// one tight line.
const OPENING = "One star.";
const COMPLAINTS = [
  "Gravity keeps breaking my stuff",
  "it rains on laundry day",
  "and the landlord has ignored my tickets for 4.5 billion years",
];

const LIMIT = 159;

function joinComplaints(parts: string[]): string {
  return parts.join(", ") + ".";
}

function buildReview(): string {
  return `${OPENING} ${joinComplaints(COMPLAINTS)}`;
}

const review = buildReview();

if (review.length < 1 || review.length > LIMIT) {
  throw new Error(
    `review must be 1-${LIMIT} characters, got ${review.length}`,
  );
}

if (!review.startsWith(OPENING)) {
  throw new Error("review must open with its one-star rating");
}

if (review.includes("\n") || review.includes("\r")) {
  throw new Error("review must be a single line");
}

if (review.trim().length !== review.length) {
  throw new Error("review must not start or end with whitespace");
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, review, "utf8");
console.log(`wrote ${review.length}-character review to ${outFile}`);
