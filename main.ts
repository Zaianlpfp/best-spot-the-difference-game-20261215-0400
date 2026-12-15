// main.ts — hands Tiny Weather (24 scenes, 288 hidden differences,
// 4 modes + Atlas & Journal) in.
// Copies game/ and screenshots/ from this repository to /output (or
// MAKEFUN_OUTPUT_DIR outside the grader) and writes dossier.json with
// the kit's buildDossier, held to this bounty's caps. Deterministic:
// two runs write the same bytes.

import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
for (const part of ["game", "screenshots"]) {
  rmSync(join(outputDir, part), { recursive: true, force: true });
  cpSync(join(repoRoot, part), join(outputDir, part), { recursive: true });
}

const dossier = buildDossier(repoRoot, {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1_000,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);

console.log(`Tiny Weather (24 scenes, 288 differences, 4 modes + Atlas & Journal) handed in: game/, screenshots/ and dossier.json (${dossier.length} bytes) -> ${outputDir}`);
