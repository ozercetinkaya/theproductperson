import { accessSync, chownSync, constants, mkdirSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

// Railway mounts new volumes as root. Prepare only the media directory,
// then drop privileges before Next.js or Payload handles any request.
const mediaDirectory = path.resolve(process.env.MEDIA_DIR || '/app/media')
mkdirSync(mediaDirectory, { recursive: true })
if (process.getuid?.() === 0) {
  chownSync(mediaDirectory, 1001, 1001)
  process.setgroups([])
  process.setgid(1001)
  process.setuid(1001)
}
accessSync(mediaDirectory, constants.R_OK | constants.W_OK)
process.env.MEDIA_DIR = mediaDirectory
process.env.HOSTNAME = '0.0.0.0'
await import(pathToFileURL(path.resolve('server.js')).href)
