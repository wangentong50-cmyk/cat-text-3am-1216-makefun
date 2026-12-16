import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Lowercase, unbothered, and oddly precise about the bowl: a real cat
// text, ending with the phone-sitting detail every cat owner recognizes.
const entry =
  "woke up. bowl is 94% full, which legally counts as empty. also i sat on your phone so you'd get this faster.";

const limit = 120;
if (entry.trim().length === 0) throw new Error("entry is empty");
if (entry.length > limit) throw new Error(`entry is ${entry.length} chars, limit ${limit}`);
if (entry.includes("\n")) throw new Error("entry must be a single line");
for (const phrase of ["bowl", "94%", "sat on your phone"]) {
  if (!entry.includes(phrase)) throw new Error(`missing required phrase: ${phrase}`);
}

// Structural guard: three deadpan beats in order, all lowercase like a
// real text, and none of the recycled cat-meme stock phrases.
function validateShape(text: string): void {
  const order = ["woke up.", "94% full", "legally counts as empty", "sat on your phone"];
  let cursor = -1;
  for (const marker of order) {
    const at = text.indexOf(marker);
    if (at <= cursor) throw new Error(`beat out of order: ${marker}`);
    cursor = at;
  }
  if (text !== text.toLowerCase()) throw new Error("cat text should stay lowercase");
  for (const banned of ["feed me", "hooman", "i can has", "zoomies"]) {
    if (text.includes(banned)) throw new Error(`banned stock phrase: ${banned}`);
  }
}
validateShape(entry);

const out = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${entry.length} chars to ${out}`);
