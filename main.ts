import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const text =
  "My smartwatch congratulated me on 12,000 steps before 09:00, so I turned around — apparently I'd already done the workout on the way there.";

if (text.length < 1 || text.length > 200 || text.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${text.length}`);
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
