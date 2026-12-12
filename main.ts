/**
 * The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
 *
 * Premise: the connection did not fail out of malice or laziness.
 * The router, cornered by a neighbour's microwave on its channel
 * and a small army of needy gadgets, simply panicked.
 *
 * Contract: write exactly one English line (1-200 characters,
 * no embedded line breaks) to /output/entry.txt, then echo it.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

/** The router's confession, in its own blinking-light voice. */
const EXCUSE: string = [
  "I didn't drop you, I panicked: your neighbour's microwave",
  "hijacked my channel while 43 devices, including a toothbrush,",
  "demanded directions, so my lights blinked SOS and I fainted.",
].join(" ");

const MAX_CHARACTERS = 200;
const DESTINATION = "/output/entry.txt";

/** Fail loudly rather than emit an entry the judge would reject. */
function validate(candidate: string): void {
  const trimmed = candidate.trim();
  if (trimmed !== candidate) {
    throw new Error("excuse must not have leading or trailing whitespace");
  }
  if (candidate.length === 0) {
    throw new Error("excuse must not be empty");
  }
  if (candidate.length > MAX_CHARACTERS) {
    throw new Error(
      `excuse is ${candidate.length} characters; limit is ${MAX_CHARACTERS}`,
    );
  }
  if (/[\r\n]/.test(candidate)) {
    throw new Error("excuse must fit on a single line");
  }
  if (/https?:\/\//i.test(candidate)) {
    throw new Error("excuse must not contain a link");
  }
}

/** Persist the validated line, creating /output when necessary. */
function publish(candidate: string, destination: string): string {
  const absolute = resolve(destination);
  mkdirSync(dirname(absolute), { recursive: true });
  writeFileSync(absolute, `${candidate}\n`, { encoding: "utf8" });
  return absolute;
}

function main(): void {
  validate(EXCUSE);
  const writtenTo = publish(EXCUSE, DESTINATION);
  process.stdout.write(`${EXCUSE}\n`);
  process.stdout.write(
    `wrote ${EXCUSE.length} characters to ${writtenTo}\n`,
  );
}

main();
