// Museum of the Year 3000
// One museum label (1..200 characters) a museum in the year 3000 puts
// beside an ordinary object from today, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Voicemail, not the kit's example fork: the year 3000 misreads it as
// messages for the dead, left by the living, archived forever, heard never.
const line =
  "Voicemail, c. 2025: voice messages left for people too frightened to answer their telephones, preserved forever and listened to never.";

// The gate counts the file at 1..200 characters including the newline.
if (line.includes("\n") || line.trim().length === 0 || line.length + 1 > 200) {
  throw new Error(`entry line breaks the gate: ${line.length} characters`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
