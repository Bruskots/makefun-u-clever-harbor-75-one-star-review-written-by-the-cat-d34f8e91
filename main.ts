import { mkdirSync, writeFileSync } from "node:fs";

// One-star review, written by the cat.
// A house cat reviews its owner's work-from-home setup: the chair, the
// keyboard and the lap are all the cat's by right, and the human has the
// nerve to blame the cat for a typo. The review stays inside the
// competition's gate: one short text, roughly twenty words.
const review =
  "One star. He stole my chair, keyboard, and lap, then blamed ME for his typo. I live here. He just pays rent.";

// The gate only accepts 1 to 130 characters, so check before writing.
if (review.length < 1 || review.length > 130) {
  throw new Error(`Review must be 1-130 characters, got ${review.length}`);
}
const words = review.split(/\s+/).filter(Boolean).length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(`Wrote ${review.length} characters, ${words} words, to /output/entry.txt`);
