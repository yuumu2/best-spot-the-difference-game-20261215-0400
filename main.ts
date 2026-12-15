import { closeSync, cpSync, existsSync, lstatSync, mkdirSync, openSync, readdirSync, readSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildDossier, DossierError, INDEX_HTML_MAX_BYTES, type DossierCaps } from './vendor/makefun-game.ts'

const root = fileURLToPath(new URL('.', import.meta.url))
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output'
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000
} satisfies DossierCaps

mkdirSync(output, { recursive: true })
cpSync(join(root, 'game'), join(output, 'game'), { recursive: true })
mkdirSync(join(output, 'screenshots'), { recursive: true })
const shots = join(root, 'screenshots')
if (existsSync(shots)) cpSync(shots, join(output, 'screenshots'), { recursive: true })

try {
  const dossier = buildDossier(output, caps)
  writeFileSync(join(output, 'dossier.json'), dossier)
} catch (error) {
  if (!(error instanceof DossierError)) throw error
  process.exitCode = 1
  console.error('main.ts: no dossier.json written:', error.message)
  try {
    for (const issue of diagnose()) console.error('  ' + issue)
  } catch {
    // Keep the original vendor failure if the output changed during inspection.
  }
}

// The vendor stops at its first refusal. Collect other violations for the same run.
function diagnose(): string[] {
  const issues: string[] = []
  const limit = (name: string, actual: number, max: number) => {
    if (actual > max) issues.push('dossier cap: ' + name + ' ' + actual + ' (max ' + max + ')')
  }
  const files = new Map<string, number>()
  let entries = 0, bytes = 0
  const visit = (folder: string) => {
    const dir = join(output, 'game', folder)
    for (const name of readdirSync(dir)) {
      const relative = join(folder, name)
      const info = lstatSync(join(dir, name))
      entries++
      limit('game/' + relative + ' path bytes', Buffer.byteLength(relative), caps.game_path_max_bytes)
      if (info.isDirectory()) visit(relative)
      else if (info.isFile()) {
        files.set(relative, info.size)
        bytes += info.size
      } else issues.push('dossier: game/' + relative + ' is a link or special file')
    }
  }
  visit('')
  limit('game/ files and directories', entries, caps.game_max_files)
  limit('game/ total bytes', bytes, caps.game_max_bytes)
  const indexSize = files.get('index.html')
  if (indexSize === undefined) issues.push('dossier: game/index.html must be a regular file')
  else limit('game/index.html bytes', indexSize, INDEX_HTML_MAX_BYTES)

  const directory = join(output, 'screenshots')
  const names = readdirSync(directory, { withFileTypes: true })
    .filter(entry => entry.isFile() && !entry.name.startsWith('.'))
    .map(entry => entry.name).sort()
  if (!names.length) issues.push('dossier: screenshots/ holds no image')
  limit('screenshots/ files', names.length, caps.screenshots.max)
  for (const name of names) {
    const path = join(directory, name)
    if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) {
      issues.push('dossier: invalid screenshot name ' + name)
    }
    limit('screenshots/' + name + ' bytes', lstatSync(path).size, caps.screenshots.max_bytes)
    const header = Buffer.alloc(8)
    const file = openSync(path, 'r')
    try {
      readSync(file, header, 0, 8, 0)
    } finally {
      closeSync(file)
    }
    const signature = header.toString('hex')
    if (signature !== '89504e470d0a1a0a' && !signature.startsWith('ffd8ff')) {
      issues.push('dossier: screenshots/' + name + ' must be PNG or JPEG')
    }
  }
  return issues
}
