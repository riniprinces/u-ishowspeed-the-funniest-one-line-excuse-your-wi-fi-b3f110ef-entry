/**
 * The router speaks.
 *
 * Comedy here comes from escalation inside one breath: denial,
 * panic, microwave interference on the channel, a crowd of
 * forty-three connected gadgets, one toothbrush needing
 * navigation, SOS lights, then total collapse. No padding,
 * no second sentence, and nothing resembling a normal
 * technical explanation.
 */

import * as fs from "node:fs";
import * as path from "node:path";

const destination: string = path.join("/output", "entry.txt");
const excuse: string =
  "I didn't drop you, I panicked: your neighbour's microwave hijacked my channel while 43 devices, including a toothbrush, demanded directions, so my lights blinked SOS and I fainted.";

type Rule = {
  ok: boolean;
  message: string;
};

const rules: Rule[] = [
  {
    ok: excuse.length >= 1,
    message: "the excuse cannot be empty",
  },
  {
    ok: excuse.length <= 200,
    message: "the excuse exceeds two hundred characters",
  },
  {
    ok: !/[\r\n]/.test(excuse),
    message: "the excuse must stay on one line",
  },
  {
    ok: !/(https?:\/\/|www\.)/i.test(excuse),
    message: "links are not allowed in the excuse",
  },
  {
    ok: excuse === excuse.trim(),
    message: "outer whitespace is not allowed",
  },
];

for (const rule of rules) {
  if (!rule.ok) {
    throw new Error(`Invalid entry: ${rule.message}.`);
  }
}

fs.mkdirSync(path.dirname(destination), { recursive: true });
fs.writeFileSync(destination, `${excuse}\n`, { encoding: "utf8" });

process.stdout.write(`${excuse}\n`);
process.stdout.write(`Character count: ${excuse.length}\n`);
