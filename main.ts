// EMBERLEDGER hand-in program (Node 22, standard library only).
//
// The game itself is the static site under game/ — plain HTML, CSS and ES
// modules, no build step, no network. This program's only job is to copy
// game/ and screenshots/ next to the dossier the judge reads, using the
// vendored make.fun library in vendor/makefun-game.ts.
//
// Paths resolve relative to this file, never the working directory, because
// the grader may start the program from anywhere. The output directory is
// created if needed and its contents refreshed one entry at a time; the
// directory itself is never removed (on the grader it is a mount point).
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Refresh the output contents without deleting the output directory itself.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

// The playable game and its four screenshots travel together.
cpSync(join(here, "game"), join(outDir, "game"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

// Caps mirror the scorer's gate: 160 KiB of source text in the dossier,
// at most 4 screenshots of 256 KiB, a game tree under 993 entries / 48 MiB.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, "dossier.json"), dossier);
  const kib = (dossier.length / 1024).toFixed(1);
  console.log(`EMBERLEDGER — 136 cards, 44 foes, 8 bosses: dossier ${dossier.length} bytes (${kib} KiB)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
