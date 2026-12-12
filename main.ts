// AI agent standup status <=159. Old line 2722/2960: consciousness question is the stock AI joke. Need workplace-specific blocker + numbers.
// v2/new line chosen by pairwise elimination over 7 candidates;
// see ../candidates-v2.md for candidates and elimination reasons.
// Winning pattern: specific scene + numbers, ending twist, title = the line.
// Parent review: confessing 1 hallucinated citation first buys the
// credibility to accuse Dave; the quoted 'reviewed' is the real
// workplace wound. Standup format kept exact: yesterday/today/blocker.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 159;
const status =
  "Yesterday: 3,912 answers, 1 hallucinated citation. Today: same, slower. Blocker: Dave pastes my output into prod and calls it 'reviewed.'";
if (status.length > LIMIT) throw new Error("entry too long: " + status.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", status + "\n", "utf8");
console.log(status.length, status);
