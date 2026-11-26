import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star: he shoves paper through MY door, rings MY bell, then runs off like I'm the suspicious one.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
