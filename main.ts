import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star: he shoves paper through MY door, rings MY bell, then flees like I'm the one with the restraining order.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
