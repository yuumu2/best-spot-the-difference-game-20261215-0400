import { cp, mkdir, writeFile, stat } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import {
  buildDossier, DossierError,
  DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, GAME_PATH_MAX_BYTES, INDEX_HTML_MAX_BYTES
} from './vendor/makefun-game.ts'

const output = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output')
/** @type {import('./vendor/makefun-game.ts').DossierCaps} */
const caps = {
  text_max_bytes: DOSSIER_MAX_BYTES,
  max_images: DOSSIER_MAX_IMAGES,
  game_path_max_bytes: GAME_PATH_MAX_BYTES,
  index_html_max_bytes: INDEX_HTML_MAX_BYTES
}

async function build() {
  await mkdir(output, { recursive: true })
  for (const dir of ['game', 'screenshots']) {
    await cp(join(import.meta.dirname, dir), join(output, dir), { recursive: true })
  }
  const dossier = await buildDossier(output, caps)
  const path = join(output, 'dossier.json')
  JSON.parse(new TextDecoder().decode(dossier))
  await writeFile(path, dossier)
  console.log(path, (await stat(path)).size, 'bytes')
}

build().catch(error => {
  console.error(error instanceof DossierError ? error.message : error)
  process.exitCode = 1
})
