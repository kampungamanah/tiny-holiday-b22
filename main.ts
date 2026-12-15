// tiny-holiday-b22 — entry for the make.fun bounty
// "Name a Tiny Holiday for Today".
//
// The program writes one invented holiday to /output/entry.txt: a name
// plus a one-line way to celebrate it, inside 140 characters.
//
// The holiday is Pocket Lint Festival. Every pocket quietly collects a
// small grey souvenir of everywhere its owner has been, and nobody ever
// thanks it. So today the lint gets a festival: one pocket turned out,
// its lint rolled into the world's smallest snowman, and a thank-you
// for traveling along unnoticed. The whole ceremony takes a minute,
// needs nothing you do not already carry, and leaves you smiling at
// something you would otherwise have thrown away without a thought.

import { mkdirSync, writeFileSync } from "node:fs";

const holiday =
  "Pocket Lint Festival: turn out one pocket, roll its lint into a tiny snowman, and thank it for traveling with you.";

// The bounty gate accepts UTF-8 text of 1 to 140 characters, not only
// white space. Guard the contract here so a future edit to the line can
// never silently produce an invalid entry: fail loudly instead. Count
// Unicode code points, not UTF-16 units, so the check matches the gate
// even if the line ever gains an emoji or an accented letter.
const charCount = [...holiday].length;
if (holiday.trim().length === 0 || charCount > 140) {
  throw new Error(
    `holiday must be 1-140 characters of real text, got ${charCount}`,
  );
}
if (holiday.includes("\n") || holiday !== holiday.trim()) {
  throw new Error("holiday must be one line with no padding whitespace");
}

// The brief wants a name plus a way to celebrate it. Check both halves
// are present: a short name before the colon, a real ritual after it.
const [name, ...rest] = holiday.split(":");
const ritual = rest.join(":").trim();
if (!name || name.trim().split(/\s+/).length > 4 || ritual.length < 20) {
  throw new Error("holiday needs a short name and a celebration line");
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, holiday, "utf8");
console.log(`wrote ${charCount} characters to ${outputDir}/entry.txt`);
