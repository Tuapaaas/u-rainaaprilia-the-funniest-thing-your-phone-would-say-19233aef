// The Funniest Thing Your Phone Would Say
// make.fun bounty: u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef
//
// The entry is a single original one-liner, written in the phone's own voice.
// It plays on the classic role reversal: the owner panics about battery,
// while the phone — the one actually dying — stays perfectly calm.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. One joke idea, summarizable in a sentence: the phone is calm
// at 1% battery while the owner panics — the device that is actually dying
// is the composed one, the human is the one falling apart. Short, in the
// phone's own voice, and built to survive a second read.
const LINE =
  "I've been at 1% for an hour and I'm fine. You're the one having the panic attack.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outputDir, "entry.txt")}`);
