import path from 'node:path'
import type { CollectionConfig, CollectionBeforeValidateHook } from 'payload'
import type { Media as MediaDoc } from '../payload-types'
import { localMediaPath, mainOrigin } from '../lib/urls'
import { ValidationError } from 'payload'
import { adminOnly, publicRead, publishedOnly } from './access'
import { slugify, textFromLexical } from '../lib/content-utils'

const preparePost: CollectionBeforeValidateHook = async ({ data, originalDoc, req }) => {
  if (!data) return data
  const slug = slugify(data.slug || originalDoc?.slug || data.title || '')
  if (slug && ['detail', 'feed', 'page'].includes(slug)) {
    throw new ValidationError({ errors: [{ path: 'slug', message: 'Bu adres ayrılmış. Başka bir adres seçin.' }] })
  }
  if (slug) {
    const conditions: any[] = [{ or: [{ slug: { equals: slug } }, { 'slugHistory.slug': { equals: slug } }] }]
    if (originalDoc?.id) conditions.push({ id: { not_equals: originalDoc.id } })
    const matches = await req.payload.find({ collection: 'posts', where: { and: conditions }, limit: 1, depth: 0, req })
    if (matches.totalDocs) throw new ValidationError({ errors: [{ path: 'slug', message: 'Bu adres başka bir yazıya ait.' }] })
  }
  data.slug = slug || undefined
  // Redirect history is controlled by the server, never by an API caller.
  data.slugHistory = originalDoc?.slugHistory || (req.context.importingLegacy ? data.slugHistory || [] : [])
  if (originalDoc?.publishedAt && originalDoc.slug && originalDoc.slug !== slug && !data.slugHistory.some((item: { slug: string }) => item.slug === originalDoc.slug)) {
    data.slugHistory = [...data.slugHistory, { slug: originalDoc.slug }]
  }
  if (data._status === 'published') {
    if (!textFromLexical(data.content || originalDoc?.content).trim()) {
      throw new ValidationError({ errors: [{ path: 'content', message: 'Yayınlamak için yazıya içerik ekleyin.' }] })
    }
    data.publishedAt = originalDoc?.publishedAt || (req.context.importingLegacy ? data.publishedAt : null) || new Date().toISOString()
  } else if (originalDoc?.publishedAt) data.publishedAt = originalDoc.publishedAt
  return data
}

export const Users: CollectionConfig = {
  slug: 'users', labels: { singular: 'Yönetici', plural: 'Yöneticiler' },
  auth: { tokenExpiration: 7200, maxLoginAttempts: 5, lockTime: 600000, cookies: { sameSite: 'Lax', secure: mainOrigin().startsWith('https://') } },
  admin: { useAsTitle: 'name', group: 'Ayarlar' },
  access: { create: adminOnly, read: adminOnly, update: adminOnly, delete: adminOnly, admin: adminOnly },
  fields: [{ name: 'name', type: 'text', required: true, label: 'Ad soyad' }],
}

export const Posts: CollectionConfig = {
  slug: 'posts', labels: { singular: 'Yazı', plural: 'Yazılar' },
  admin: {
    useAsTitle: 'title', defaultColumns: ['title', '_status', 'category', 'updatedAt'], group: 'İçerik',
    description: 'İçeriğini yaz, SEO sekmesini kontrol et ve hazır olduğunda yayınla. Taslaklar ziyaretçilere görünmez.',
    preview: (data) => data.id ? `/preview/${data.id}` : null,
    livePreview: { url: ({ data }) => data.id ? `/preview/${data.id}` : '/blog' },
  },
  access: { create: adminOnly, read: publishedOnly, update: adminOnly, delete: adminOnly, readVersions: adminOnly },
  versions: { drafts: { autosave: { interval: 2000 } }, maxPerDoc: 30 },
  hooks: { beforeValidate: [preparePost] },
  fields: [
    { name: 'title', type: 'text', label: 'Başlık', required: true, maxLength: 200 },
    { name: 'slug', type: 'text', label: 'Yazı adresi', required: true, unique: true, index: true,
      admin: { description: 'Boş bırakırsan başlıktan üretilir. Örnek: product-discovery. Yayındaki adres değişirse eski adres yönlendirilir.' } },
    { name: 'excerpt', type: 'textarea', label: 'Kısa özet', required: true, maxLength: 400,
      admin: { description: 'Yazı kartlarında görünecek kısa açıklama.' } },
    { name: 'cover', type: 'upload', relationTo: 'media', label: 'Kapak görseli' },
    { name: 'content', type: 'richText', label: 'İçerik', required: true },
    { name: 'category', type: 'relationship', relationTo: 'categories', label: 'Kategori', admin: { position: 'sidebar' } },
    { name: 'tags', type: 'array', label: 'Etiketler', fields: [{ name: 'label', type: 'text', required: true, label: 'Etiket' }] },
    { name: 'authorName', type: 'text', label: 'Yazar', defaultValue: 'Özer Çetinkaya', required: true, admin: { position: 'sidebar' } },
    { name: 'featured', type: 'checkbox', label: 'Öne çıkar', defaultValue: false, admin: { position: 'sidebar', description: 'Ana sayfadaki Featured blog posts bölümünde öncelikli gösterilir. En fazla iki yayındaki yazı listelenir; boş yerler son yazılarla tamamlanır.' } },
    { name: 'showContents', type: 'checkbox', label: 'İçindekileri göster', defaultValue: true, admin: { position: 'sidebar' } },
    { name: 'publishedAt', type: 'date', label: 'İlk yayın tarihi', admin: { position: 'sidebar', readOnly: true } },
    { name: 'legacyId', type: 'text', unique: true, label: 'Eski sistem ID', admin: { hidden: true } },
    { name: 'slugHistory', type: 'array', admin: { hidden: true }, fields: [{ name: 'slug', type: 'text', required: true }] },
  ],
}

export const Categories: CollectionConfig = {
  slug: 'categories', labels: { singular: 'Kategori', plural: 'Kategoriler' },
  access: { read: publicRead, create: adminOnly, update: adminOnly, delete: adminOnly },
  admin: { useAsTitle: 'title', group: 'İçerik', description: 'Blog ana sayfasındaki konu bölümleri. Sıra, renk ve görünürlüğü buradan yönetin.' },
  fields: [
    { name: 'title', type: 'text', label: 'Kategori adı', required: true, unique: true },
    { name: 'description', type: 'textarea', label: 'Bölüm açıklaması' },
    { name: 'showOnBlog', type: 'checkbox', defaultValue: true, label: 'Blog ana sayfasında bölüm olarak göster' },
    { name: 'order', type: 'number', defaultValue: 0, label: 'Bölüm sırası' },
    { name: 'color', type: 'select', defaultValue: 'yellow', label: 'Bölüm rengi', options: ['yellow', 'mint', 'lilac', 'coral'] },
    { name: 'postLimit', type: 'select', defaultValue: '3', label: 'Bölümdeki kart sayısı', options: ['2', '3'] },
  ],
}

function normalizeMediaURLs(doc: Partial<MediaDoc>) {
  if (doc.url) doc.url = localMediaPath(doc.url)
  if (doc.thumbnailURL) doc.thumbnailURL = localMediaPath(doc.thumbnailURL)
  for (const size of Object.values(doc.sizes || {})) {
    if (size?.url) size.url = localMediaPath(size.url)
  }
  return doc
}

export const Media: CollectionConfig<'media'> = {
  slug: 'media', labels: { singular: 'Dosya', plural: 'Medya' },
  admin: { useAsTitle: 'alt', group: 'İçerik', description: 'Görseller ve CV. Yüklenen dosyalar herkese açık bağlantıyla sunulur; özel belge yüklemeyin.' },
  access: { read: publicRead, create: adminOnly, update: adminOnly, delete: adminOnly },
  hooks: {
    beforeChange: [({ data }) => normalizeMediaURLs(data)],
    afterRead: [({ doc }) => normalizeMediaURLs(doc)],
  },
  upload: {
    staticDir: path.resolve(process.env.MEDIA_DIR || 'media'),
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif', 'application/pdf'],
    adminThumbnail: 'thumbnail', focalPoint: true,
    imageSizes: [
      { name: 'thumbnail', width: 480 },
      { name: 'card', width: 800 },
      { name: 'hero', width: 1600 },
    ],
  },
  fields: [
    { name: 'alt', type: 'text', label: 'Alternatif metin / dosya adı', required: true,
      admin: { description: 'Görselde ne olduğunu açıklayın; ekran okuyucular bu metni kullanır.' } },
    { name: 'caption', type: 'text', label: 'Görsel açıklaması' },
  ],
}

export const Projects: CollectionConfig = {
  slug: 'projects', labels: { singular: 'Proje', plural: 'Projeler' },
  admin: { useAsTitle: 'title', group: 'İçerik', defaultColumns: ['title', 'role', '_status'] },
  access: { read: publishedOnly, create: adminOnly, update: adminOnly, delete: adminOnly, readVersions: adminOnly },
  versions: { drafts: true, maxPerDoc: 15 },
  fields: [
    { name: 'title', type: 'text', required: true, label: 'Proje adı' },
    { name: 'caseStudySlug', type: 'text', label: 'Case study adresi', unique: true, admin: { description: 'Hazırlanmış case study sayfasının kısa adresi. Fizzhall için: fizzhall. Detay sayfası olmayan projelerde boş bırakın.' }, validate: (value: unknown) => !value || typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) || 'Küçük harf, sayı ve tire kullanın.' },
    { name: 'description', type: 'textarea', required: true, label: 'Açıklama' },
    { name: 'role', type: 'text', label: 'Rolün' },
    { name: 'period', type: 'text', label: 'Dönem' },
    { name: 'thumbnail', type: 'upload', relationTo: 'media', label: 'Görsel' },
    { name: 'order', type: 'number', defaultValue: 0, label: 'Sıra' },
    { name: 'tags', type: 'array', label: 'Etiketler', fields: [{ name: 'label', type: 'text', required: true }] },
    { name: 'highlights', type: 'array', label: 'Katkılar', fields: [{ name: 'bullet', type: 'textarea', required: true }] },
    { name: 'links', type: 'array', label: 'Bağlantılar', fields: [
      { name: 'label', type: 'text', required: true },
      { name: 'url', type: 'text', required: true, validate: (value: unknown) => typeof value === 'string' && /^https?:\/\//.test(value) || 'http(s) bağlantısı girin.' },
    ] },
  ],
}
