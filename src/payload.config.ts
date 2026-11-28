import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor, FixedToolbarFeature, EXPERIMENTAL_TableFeature, HeadingFeature, BlocksFeature } from '@payloadcms/richtext-lexical'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { tr } from '@payloadcms/translations/languages/tr'
import { en } from '@payloadcms/translations/languages/en'
import sharp from 'sharp'
import { Users, Posts, Categories, Media, Projects } from './cms/collections'
import { SiteSettings } from './cms/settings'
import { seoExtras } from './cms/fields'
import { migrations } from './migrations'
import { bootstrapAdmin } from './cms/bootstrap'
import { Subscribers } from './cms/subscribers'
import { absoluteBlogURL } from './lib/urls'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const serverURL = process.env.SITE_URL || 'http://localhost:3000'
if (!process.env.PAYLOAD_SECRET || process.env.PAYLOAD_SECRET.length < 32) throw new Error('PAYLOAD_SECRET must contain at least 32 characters. Run npm run setup.')

export default buildConfig({
  onInit: bootstrapAdmin,
  secret: process.env.PAYLOAD_SECRET,
  serverURL,
  cors: [serverURL], csrf: [serverURL],
  admin: {
    user: 'users',
    meta: { titleSuffix: '— The Product Person', robots: { index: false, follow: false } },
    importMap: { baseDir: dirname },
    components: { beforeDashboard: ['./components/admin/Welcome'], graphics: { Logo: './components/admin/Logo', Icon: './components/admin/Icon' } },
    livePreview: { breakpoints: [
      { label: 'Mobil', name: 'mobile', width: 390, height: 844 },
      { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
      { label: 'Masaüstü', name: 'desktop', width: 1440, height: 900 },
    ] },
  },
  i18n: { supportedLanguages: { tr, en }, fallbackLanguage: 'tr' },
  editor: lexicalEditor({ features: ({ defaultFeatures }) => [...defaultFeatures.filter(feature => feature.key !== 'heading'), HeadingFeature({ enabledHeadingSizes: ['h2', 'h3'] }), FixedToolbarFeature(), EXPERIMENTAL_TableFeature(), BlocksFeature({ blocks: [{ slug: 'code', labels: { singular: 'Kod bloğu', plural: 'Kod blokları' }, fields: [{ name: 'code', type: 'textarea', required: true, label: 'Kod' }] }] })] }),
  collections: [Users, Posts, Categories, Media, Projects, Subscribers],
  globals: [SiteSettings],
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI, max: 10 },
    push: false,
    migrationDir: path.resolve(dirname, 'migrations'),
    prodMigrations: migrations,
  }),
  plugins: [seoPlugin({
    collections: ['posts'], uploadsCollection: 'media', tabbedUI: true,
    generateTitle: ({ doc }) => `${doc.title || 'Untitled'} | The Product Person`,
    generateDescription: ({ doc }) => doc.excerpt || '',
    generateImage: ({ doc }) => doc.cover,
    generateURL: ({ doc }) => absoluteBlogURL(doc.slug || ''),
    fields: ({ defaultFields }) => [...defaultFields, ...seoExtras],
  })],
  email: process.env.SMTP_HOST ? nodemailerAdapter({
    defaultFromAddress: process.env.SMTP_FROM || 'noreply@theproductperson.com',
    defaultFromName: 'The Product Person',
    transportOptions: {
      host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587), secure: process.env.SMTP_PORT === '465',
      ...(process.env.SMTP_USER ? { auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD } } : {}),
    },
  }) : () => ({ name: 'disabled', defaultFromAddress: 'noreply@theproductperson.com', defaultFromName: 'The Product Person', sendEmail: async () => { throw new Error('SMTP is not configured. Ask the site administrator to configure password-reset email.') } }),
  upload: { limits: { fileSize: 10 * 1024 * 1024 } },
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})
