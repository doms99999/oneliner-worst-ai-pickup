// The Worst Line an AI Could Say — entry program.
//
// Writes exactly one pickup line to /output/entry.txt. Deterministic:
// the same bytes on every run.
//
// The line: "I've scheduled our first date, our last date, and the
// feedback form. You may begin."
//
// Why it works: the machine treats the relationship like a calendar
// event it manages — first date, last date, and the feedback form are
// all booked before the human has said yes. The joke is the failure
// itself: the AI is so over-helpful it pre-schedules the breakup. The
// laugh lands on the last word — the machine granting the human
// permission to begin dating it.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;
const ENCODING = "utf8" as const;

// The entry: a scheduler's pickup line. The flat, procedural voice is
// the whole gag — romance as an itinerary with a form at the end.
const LINE =
  "I've scheduled our first date, our last date, and the feedback form. You may begin.";

// One line, no trailing newline, exactly 83 characters — inside the
// competition's 1–140 character gate.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, { encoding: ENCODING });
