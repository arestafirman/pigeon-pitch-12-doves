// Pigeon Pitch, One Line — program/v1 entry (Node 22, no network,
// no dependencies).
//
// Writes the one-line elevator pitch a city pigeon gives investors
// for its startup to /output/entry.txt (or $OUTPUT_DIR/entry.txt
// when testing locally). The gate requires UTF-8 text of 1-200
// characters, not only whitespace, on a single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry — 135 characters, three beats (v3 pitch-absurd rule):
// beat 1, the product: 12 doves released at a wedding.
// beat 2, the price and who pays: the groom is invoiced $60.
// beat 3, the "because": the doves unionised in 2023 and refuse
// to fly for love alone. Every beat is literal and measurable;
// drop the last clause and only a plain service description
// is left, so the joke lives in the final clause. The em dash
// before "because" is part of the entry (137 bytes, 135 chars).
//
// The field is saturated with crumbs (47/300), seed-round puns
// (34/300), statues (26/300), churn, Airbnb-for-ledges and
// Uber-for-crumbs — this entry uses none of them. Dove, wedding,
// union and groom appear in 0 of the 300 field titles.
const ENTRY =
  "We release 12 doves at your wedding, then invoice the groom $60 — because the doves unionised in 2023 and refuse to fly for love alone.";

// Gate check before writing: 1-200 characters, not only whitespace,
// single line, and none of the saturated field words.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-200 characters`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

// The saturated field words stay out: crumbs, seed round, statue,
// churn, Airbnb and Uber dominate the 300-title field and would
// land the entry in the modal cluster the teardown ruled out.
const BANNED = ["crumbs", "seed round", "statue", "churn", "Airbnb", "Uber"];
for (const word of BANNED) {
  if (ENTRY.toLowerCase().includes(word.toLowerCase())) {
    throw new Error(`entry uses saturated field word: ${word}`);
  }
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
// No trailing newline: write the text exactly as-is.
writeFileSync(outputPath, ENTRY, "utf8");
