import { mkdirSync, writeFileSync } from "node:fs";

// The Dog Reviews the Mailman
// A dog's one-star review of the mailman, in the dog's own voice.
// Deterministic: same bytes on every run.
const ENTRY =
  "One star: he shoves paper through MY door, rings MY bell, then flees like I'm the one with the restraining order.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
