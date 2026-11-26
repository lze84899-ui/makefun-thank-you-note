import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const text =
  "Somewhere there is a desk lamp still on. The writer has gone to bed, but the light stays, the way a porch light stays for someone coming home late. That is what this note is: a small light left on for you, who will never meet the person who wrote it and will decide its worth in seconds. Take your time. The light is not going anywhere. Thank you for reading to the end of the page. The light stays on a little longer, in case you come back.";

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, text, "utf8");
