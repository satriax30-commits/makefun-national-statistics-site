// NusaStat hand-in program (Node 22, standard library only).
//
// The site itself is plain static files under app/ (index.html, CSS and ES
// modules, no build step, no network): a browser opens app/index.html and
// the whole portal — dashboard, twelve topic pages, SVG charts, sortable
// province tables and working CSV downloads — runs from those files alone.
//
// This program hands the site in. It copies app/ and screenshots/ from
// beside this file into the output directory and writes dossier.json there
// with buildDossier from the vendored make.fun library, exactly as the
// scorer rebuilds it. Leave vendor/makefun-frontend.ts untouched: the gate
// requires dossier.json to be byte for byte what the kit's own copy writes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The program is deterministic: it writes the same bytes on every run, so
// the grader's two runs agree.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// Directory holding this file, and the output directory (default /output).
const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Copy the site, then the screenshots (the first by name is the cover).
mkdirSync(outDir, { recursive: true });
cpSync(join(here, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

// Write the dossier with the same caps the gate enforces: at most 4
// screenshots of 256 KiB each, at most 993 files and 16 MiB under app/,
// and the dossier text capped at 160 KiB.
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
