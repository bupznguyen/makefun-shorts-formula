// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// Writes the formula as a single text to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22 stdlib only. No network, no secrets, no reads outside this repo.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula: 0-2s hook (alarm frame + first line + open loop), caption
// system (word-by-word, yellow on $ and times), retention beat map for the
// example Short (02:00/03:30/05:00, 20s failed trade, 27s balance +
// tomorrow question), and the tool chain (CapCut captions, ElevenLabs voice).
const ENTRY =
  "0-2s: alarm 06:00, balance $412 to $438 on screen; voice: My AI farmed all night, see how. " +
  "Captions word-by-word, yellow on $ and times. 02:00/03:30/05:00 one line each; " +
  "20s the failed trade; 27s balance now + Tomorrow: does it double? " +
  "Tools: CapCut captions, ElevenLabs voice.";

// Guard: the gate accepts UTF-8 text of 1 to 280 characters only.
// Fail loudly here instead of shipping an entry the gate would refuse.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, ENTRY, { encoding: "utf8", mode: 0o644 });
// writeFileSync's mode is masked by the process umask on creation, so set
// 0644 explicitly to guarantee the shipped file's permissions.
chmodSync(entryPath, 0o644);
