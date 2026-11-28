import type { Field } from 'payload'
import { isHTTPUrl } from '../lib/content-utils'

export const seoExtras: Field[] = [
  { name: 'noindex', type: 'checkbox', label: 'Arama sonuçlarından gizle', defaultValue: false,
    admin: { description: 'Sayfa ziyaret edilebilir; arama motorları için noindex eklenir.' } },
  { name: 'canonical', type: 'text', label: 'Canonical URL (isteğe bağlı)',
    admin: { description: 'Normalde boş bırakın. Yazının kendi adresi otomatik kullanılır.' },
    validate: (value: unknown) => !value || (typeof value === 'string' && isHTTPUrl(value)) || 'Geçerli bir http(s) adresi girin.' },
]
