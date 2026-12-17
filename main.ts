import { mkdirSync, writeFileSync } from "node:fs";

// The entry text: a complete, lean Node program (main.mjs) that deduplicates
// CSV rows in one pass. Kept under the 1000-character gate.
const program = `// main.mjs — fastest CSV dedupe: one pass, O(1) Set lookups, one join.
import { readFileSync, writeFileSync } from "node:fs";

const [input, output] = process.argv.slice(2);
const lines = readFileSync(input, "utf8").split("\\n");
// Ignore a single trailing empty line; tolerate CRLF endings.
if (lines.at(-1) === "") lines.pop();

const seen = new Set();
const kept = [];
for (let i = 0; i < lines.length; i++) {
  const row = lines[i].endsWith("\\r") ? lines[i].slice(0, -1) : lines[i];
  // i === 0 is the header: always kept, printed once, unchanged.
  // Data rows compare as whole lines; first occurrence wins, order kept.
  if (i === 0) kept.push(row);
  else if (!seen.has(row)) { seen.add(row); kept.push(row); }
}
// Every output line ends in a newline; empty input stays empty.
writeFileSync(output, kept.length ? kept.join("\\n") + "\\n" : "");
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
