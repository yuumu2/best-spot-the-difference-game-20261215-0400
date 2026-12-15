import { cp, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import {
  buildDossier,
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  GAME_PATH_MAX_BYTES,
  INDEX_HTML_MAX_BYTES,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const caps: DossierCaps = {
  maxBytes: DOSSIER_MAX_BYTES,
  maxImages: DOSSIER_MAX_IMAGES,
  gamePathMaxBytes: GAME_PATH_MAX_BYTES,
  indexHtmlMaxBytes: INDEX_HTML_MAX_BYTES,
};

await mkdir(outputDir, { recursive: true });
for (const name of ['game', 'screenshots']) {
  const destination = join(outputDir, name);
  await mkdir(destination, { recursive: true });
  await cp(join(import.meta.dirname, name), destination, { recursive: true });
}

try {
  const bytes = await buildDossier(outputDir, caps);
  await writeFile(join(outputDir, 'dossier.json'), bytes);
} catch (error) {
  if (!(error instanceof DossierError)) throw error;
  console.error(error.message);
  process.exit(1);
}
