import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The one and only entry for this bounty: a single line, kept verbatim.
// Any edit here changes the submission, so validation below guards its shape.
const ENTRY =
  "The AI passed the bar exam, the medical boards, and the Turing test, but it still counts fingers like a toddler at a magic show.";

const OUTPUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function validateEntry(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry must be a single line, with no line breaks");
  }
  if (text.length < 1 || text.length > 160) {
    fail(`entry length must be between 1 and 160 characters, got ${text.length}`);
  }
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code > 0x7e) {
      fail(
        `entry must contain only printable ASCII characters, found U+${code
          .toString(16)
          .toUpperCase()
          .padStart(4, "0")}`,
      );
    }
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY + "\n", "utf8");
  console.log(`wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
}

main();
