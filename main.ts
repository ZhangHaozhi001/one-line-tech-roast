import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

// Where the validated entry is written once every check passes.
const OUTPUT_PATH = "/output/entry.txt";

// The single entry line for the One-Line Tech Roast competition.
const entry =
  "We taught the AI to drive, park and merge, but it still needs me to prove I am not a robot by finding every blurry bicycle on the internet.";

// Print a reason to stderr and exit with a non-zero status code.
function fail(reason: string): never {
  console.error(reason);
  process.exit(1);
}

// Reject any entry that contains a newline or a carriage return.
function checkSingleLine(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry must be a single line, with no line breaks");
  }
}

// Reject entries that fall outside the allowed length range.
function checkLength(text: string): void {
  if (text.length < 1 || text.length > 160) {
    fail("entry must be between 1 and 160 characters");
  }
}

// Reject characters outside the printable ASCII range.
function checkPrintableAscii(text: string): void {
  for (const char of text) {
    const code = char.codePointAt(0) ?? 0;
    if (code < 0x20 || code > 0x7e) {
      fail("entry must use printable ASCII characters only");
    }
  }
}

// Run every validation step in order before touching the disk.
function validate(text: string): void {
  checkSingleLine(text);
  checkLength(text);
  checkPrintableAscii(text);
}

// Validate the entry, then write it with one trailing newline.
async function main(): Promise<void> {
  validate(entry);
  await mkdir(dirname(OUTPUT_PATH), { recursive: true });
  await writeFile(OUTPUT_PATH, entry + "\n", "utf8");
}

await main();
