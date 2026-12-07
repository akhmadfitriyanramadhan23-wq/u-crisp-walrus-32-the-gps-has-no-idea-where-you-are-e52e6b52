import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You have arrived at your destination: a cornfield outside Des Moines, 214 miles from your hotel in Chicago, and I have never been prouder of us both.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
