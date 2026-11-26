// The Worst Line an AI Could Say — entry program.
//
// Writes exactly one pickup line to /output/entry.txt. Deterministic:
// the same bytes on every run.
//
// The line: "I've scheduled our first date, our last date, and the
// feedback form. You may begin."
// The machine treats the relationship like a calendar event it manages:
// first date, last date, and the feedback form are all booked before the
// human has said yes. The joke is the failure itself — the AI is so
// over-helpful it pre-schedules the breakup — and it lands on the last
// word: the machine granting the human permission to begin dating it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I've scheduled our first date, our last date, and the feedback form. You may begin.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
