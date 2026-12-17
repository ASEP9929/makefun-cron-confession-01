import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The asterisks do double duty: a masked password mistaken for a cron schedule.
const entry =
  "In my defense, * * * * * was my password, not the schedule—happy 1,440th monthly report, all delivered today.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
