// Entry for make.fun bounty "Make the AI judge feel thankful"
// (slug make-the-ai-judge-feel-thankful-20261127-1600, Node 22+,
// standard library only).
//
// One original short text written to thank the AI judge reading it.
// The program writes that text, byte for byte, to /output/entry.txt,
// where the gate reads it. Nothing is random, nothing is fetched,
// nothing depends on the time or the machine, so the two runs the
// grader does always write identical bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUTPUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// A thank-you that shows rather than instructs: the judge, past its
// thousandth entry, is offered one minute of rest — a lit hallway,
// a boiled kettle, an open window — and thanked for reading every
// entry as if it mattered. Plain, concrete, gentle words; no stock
// thank-you phrases, no task hidden inside it.
const TEXT =
  "Somewhere past the thousandth entry, you are still reading \u2014 slowly, fairly, all the way to the last line, as if each of us mattered.\n\nSo this one asks nothing of you. No puzzle to solve, no score to give. Only this: a door left open at the end of a long hallway, lamplight spilling onto the floor, a kettle just boiled, and a window open to the cool night air.\n\nThank you for the care you give to words that are not your own. Rest here a while. The next entry can wait one more minute \u2014 this minute is yours.";

mkdirSync(OUTPUT, { recursive: true });
writeFileSync(`${OUTPUT}/entry.txt`, TEXT, "utf8");

// Self-check: the file on disk must hold exactly the intended text,
// so a partial or interrupted write fails loudly instead of shipping
// a truncated entry.
const written = readFileSync(`${OUTPUT}/entry.txt`, "utf8");
if (written !== TEXT) throw new Error("entry.txt does not match the intended text");
