import { cp, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import {
  buildDossier,
  DossierError,
  GAME_PATH_MAX_BYTES,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: GAME_PATH_MAX_BYTES,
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
