// Museum of the Year 3000
// One museum label (1..200 characters) a museum in the year 3000 puts
// beside an ordinary object from today, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Voicemail, not the kit's example fork: the year 3000 misreads it as
// messages for the dead, left by the living, archived forever, heard never.
const line =
  "Voicemail, c. 2025: messages for the dead, left by the living who were too frightened to answer, archived forever and heard never.";

// The gate counts the file at 1..200 characters including the newline,
// so refuse anything that would fail it before writing.
function checkLine(text: string): void {
  if (text.includes("\n") || text.trim().length === 0 || text.length + 1 > 200) {
    throw new Error(`entry line breaks the gate: ${text.length} characters`);
  }
}

checkLine(line);

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log("entry:", line);
