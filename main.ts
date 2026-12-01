import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The line: a one-line tech roast for make.fun's "One-Line Tech Roast".
// The setup lists the model's proudest exam wins, then the turn lands
// on the one thing it still cannot do: count fingers in a picture it
// drew itself. The magic-show image gives the ending its final beat.
const ENTRY =
  "The AI passed the bar exam, the medical boards, and the Turing test, but it still counts fingers like a toddler at a magic show.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only white space. assertGate enforces that, plus a single line with
// no leading or trailing white space, so what the judge reads is exactly
// the line and nothing else.
const GATE_MIN = 1;
const GATE_MAX = 160;

function assertGate(text: string): void {
  if (text.length < GATE_MIN || text.length > GATE_MAX) {
    throw new Error(
      `entry length ${text.length} outside gate ${GATE_MIN}-${GATE_MAX}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!/^[\x20-\x7E]+$/.test(text)) {
    throw new Error("entry must be printable ASCII (characters 0x20-0x7E)");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not carry leading or trailing whitespace");
  }
}

function main(): void {
  assertGate(ENTRY);
  // The gate counts characters, but the file lands on disk as bytes.
  // For pure ASCII the two must agree; if a multi-byte character ever
  // slipped in, the counts would diverge. Check the alignment up front.
  const byteLength = new TextEncoder().encode(ENTRY).length;
  if (byteLength !== ENTRY.length) {
    throw new Error(
      `entry byte length ${byteLength} does not match character length ${ENTRY.length}`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read the file back and compare byte for byte: what the judge reads
  // must be exactly the line, with no trailing newline sneaking in.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt on disk does not match the line");
  }
  console.log(
    `wrote entry.txt (${ENTRY.length} chars, ${byteLength} bytes)`,
  );
}

main();
