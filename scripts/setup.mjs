import { randomBytes } from 'node:crypto'
import { existsSync, writeFileSync } from 'node:fs'

if (existsSync('.env')) {
  console.log('.env zaten var; ayarlar korunuyor.')
} else {
  const secret = randomBytes(48).toString('hex')
  const password = randomBytes(24).toString('hex')
  writeFileSync('.env', `SITE_URL=http://localhost:3000\nAPP_PORT=3000\nPAYLOAD_SECRET=${secret}\nPOSTGRES_PASSWORD=${password}\nDATABASE_URI=postgresql://productperson:${password}@localhost:5432/productperson\n`, { mode: 0o600 })
  console.log('.env oluşturuldu. Gizli değerler terminale yazılmadı. Şimdi: npm run docker:up')
}
