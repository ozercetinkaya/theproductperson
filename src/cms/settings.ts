import type { GlobalConfig } from 'payload'
import { adminOnly, publicRead } from './access'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings', label: 'Site ayarları',
  access: { read: publicRead, update: adminOnly },
  admin: { group: 'Ayarlar', description: 'Site genelindeki kimlik, ana sayfa metinleri ve bağlantılar.' },
  fields: [
    { name: 'siteName', type: 'text', required: true, defaultValue: 'The Product Person', label: 'Site adı' },
    { name: 'description', type: 'textarea', defaultValue: 'Product thinking, user experience, and technology by Özer Çetinkaya.', label: 'Varsayılan SEO açıklaması' },
    { name: 'defaultImage', type: 'upload', relationTo: 'media', label: 'Varsayılan paylaşım görseli' },
    { name: 'heroTitle', type: 'text', defaultValue: 'Product mind. People first.', label: 'Ana sayfa başlığı', admin: { description: 'Kısa tutun. Noktayla ayrılan cümleler ayrı satırlarda görünür.' } },
    { name: 'heroDescription', type: 'textarea', defaultValue: 'I connect user needs, business goals, and technology to turn complex problems into useful products.', label: 'Ana sayfa açıklaması' },
    { name: 'contactEmail', type: 'email', defaultValue: 'ozercetinka@gmail.com', label: 'İletişim e-postası' },
    { name: 'linkedin', type: 'text', defaultValue: 'https://www.linkedin.com/in/ozercetinkaya/', label: 'LinkedIn bağlantısı', validate: (v: unknown) => !v || typeof v === 'string' && /^https:\/\/www\.linkedin\.com\//.test(v) || 'linkedin.com bağlantısı girin.' },
    { name: 'cv', type: 'upload', relationTo: 'media', label: 'CV (PDF)', admin: { description: 'Yeni PDF yükleyin veya medyadan seçin, ardından Kaydet’e basın. Ayrı /cv sayfası ve ana sayfadaki indirme butonu aynı dosyayı kullanır. İlk ekran, menü ve About bağlantıları /cv sayfasını açar. Dosya seçilmezse mevcut ozer-resume.pdf gösterilir.' }, filterOptions: { mimeType: { equals: 'application/pdf' } } },
  ],
}
