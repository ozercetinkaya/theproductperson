export function slugify(value: string): string {
  return value.toLowerCase().replace(/ı/g, 'i').normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

export function textFromLexical(value: unknown): string {
  if (!value || typeof value !== 'object') return ''
  const node = value as { text?: string; root?: unknown; children?: unknown[] }
  if (node.root) return textFromLexical(node.root)
  if (typeof node.text === 'string') return node.text
  return (node.children || []).map(textFromLexical).join(' ')
}

export function readingMinutes(content: unknown): number {
  const words = textFromLexical(content).trim().split(/\s+/).filter(Boolean)
  return Math.max(1, Math.ceil(words.length / 220))
}

export function isHTTPUrl(value: string): boolean {
  try { return ['https:', 'http:'].includes(new URL(value).protocol) } catch { return false }
}

export function pageNumber(value: unknown): number {
  const parsed = Number(value)
  return Number.isInteger(parsed) && parsed > 0 && parsed <= 10000 ? parsed : 1
}

export function jsonLD(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

export function safeLink(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined
  const url = value.trim()
  if (/^\/(?!\/)/.test(url) || url.startsWith('#')) return url
  try { if (['https:', 'http:', 'mailto:', 'tel:'].includes(new URL(url).protocol)) return url } catch {}
  return undefined
}
