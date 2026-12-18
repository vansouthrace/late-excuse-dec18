// ExcuseMe: Parrot Snoozed My Alarm
// One-line App Store style entry for the make.fun bounty
// "One Line: The Funniest Excuse for Being Late to Work".

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "ExcuseMe writes a boss-ready late excuse in seconds: pick a tone, tap copy — 'My neighbor's parrot learned my alarm and snoozed it in my voice.' Download free.";

const outputPath = "/output/entry.txt";

// The bounty brief caps the excuse at 160 characters on one line;
// fail loudly instead of emitting an entry that breaks the brief.
if (entry.length > 160 || entry.includes("\n")) {
  throw new Error(`Entry must be one line of at most 160 characters, got ${entry.length}.`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");
