// scripts/seed-csv.mjs
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

function ensureDir(p) { if (!existsSync(p)) mkdirSync(p, { recursive: true }); }

const root = process.cwd();
const dataDir = join(root, "public", "data");
ensureDir(dataDir);

const files = {
  "occupancy.csv": `timestamp,room,occupancy,lumens,temperature
2025-10-01 09:00:00,Alpha,12,320,23.2
2025-10-01 09:05:00,Alpha,10,310,23.1
2025-10-01 09:10:00,Alpha,11,305,23.0
`,
  "luminosity.csv": `timestamp,room,occupancy,lumens,temperature
2025-10-01 09:00:00,Alpha,12,320,23.2
2025-10-01 09:05:00,Alpha,11,340,23.4
2025-10-01 09:10:00,Alpha,12,335,23.3
`,
  "temperature.csv": `timestamp,room,occupancy,lumens,temperature
2025-10-01 09:00:00,Alpha,12,320,23.2
2025-10-01 09:05:00,Alpha,12,315,23.0
2025-10-01 09:10:00,Alpha,13,318,23.1
`,
};

for (const [name, content] of Object.entries(files)) {
  writeFileSync(join(dataDir, name), content, "utf8");
  console.log("OK ->", join("public", "data", name));
}
console.log("\nTudo certo! CSVs criados/atualizados em /public/data.");
