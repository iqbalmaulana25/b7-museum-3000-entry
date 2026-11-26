// Museum of the Year 3000
// Writes one museum label (1..200 characters) a museum in the year 3000
// puts beside an ordinary object from today, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const line =
  "Plastic fork, c. 2025: a single-use eating tool, snapped after one meal and buried in landfill, apparently as an offering to a god named Convenience.";

// Gate guard: the scorer only accepts a single line of 1..200 characters
// (counted with the trailing newline this program writes).
if (line.includes("\n") || line.trim().length === 0 || line.length + 1 > 200) {
  throw new Error(`entry line breaks the gate: ${line.length} characters`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
