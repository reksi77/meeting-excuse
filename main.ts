// The Funniest Excuse for Skipping a Meeting
// make.fun bounty: u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163
//
// Writes one line — a funny excuse for skipping a pointless meeting —
// to /output/entry.txt. The sealed gate requires UTF-8 text of 1-200
// characters, not only whitespace, so the line is written with no
// trailing newline and its length is checked before writing.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry — the link dropped me into last Tuesday's call, where eleven people are still staring at my little square, waiting for me to unmute, and I didn't have the heart to tell them it's over.";

// Runtime validation gate: the sealed scorer requires UTF-8 text of
// 1-200 characters, not only whitespace. Fail loudly instead of
// writing an entry the gate would refuse.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, must be 1-200`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(ENTRY)) {
  throw new Error("entry must not contain control characters");
}
if (Buffer.from(ENTRY, "utf8").toString("utf8") !== ENTRY) {
  throw new Error("entry is not valid UTF-8 round-trip text");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
