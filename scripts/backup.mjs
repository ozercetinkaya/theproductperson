import { mkdirSync, openSync, closeSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import path from 'node:path'

const directory = path.join('backups', new Date().toISOString().replace(/[:.]/g, '-'))
mkdirSync(directory, { recursive: true, mode: 0o700 })
for (const [filename, args] of [
  ['database.dump', ['compose', 'exec', '-T', 'db', 'pg_dump', '-U', 'productperson', '-d', 'productperson', '--format=custom']],
  ['media.tar.gz', ['compose', 'exec', '-T', 'app', 'tar', '-C', '/app/media', '-czf', '-', '.']],
]) {
  const fd = openSync(path.join(directory, filename), 'wx', 0o600)
  const result = spawnSync('docker', args, { stdio: ['ignore', fd, 'inherit'] })
  closeSync(fd)
  if (result.status !== 0) throw new Error(`Backup failed for ${filename}; do not use this incomplete backup.`)
}
console.log(`Backup saved to ${directory}. Keep a private copy of .env separately.`)
