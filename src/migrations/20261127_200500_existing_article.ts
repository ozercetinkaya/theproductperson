import path from 'node:path'
import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import article from '../data/initial-article.json'

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const media = await payload.create({ collection: 'media', req, filePath: path.resolve('public/content/software-development.jpg'), data: { alt: 'Laptop and workspace for software development' } })
  await payload.create({ collection: 'posts', req, context: { importingLegacy: true }, data: {
    title: article.title, slug: 'the-art-of-software-development', legacyId: '11',
    slugHistory: [{ slug: '2' }], excerpt: article.description, content: { ...article.content, root: { ...article.content.root, format: '' as const } },
    cover: media.id, authorName: 'Özer Çetinkaya', publishedAt: article.publishedAt,
    showContents: true, _status: 'published',
  } })
}
export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  await payload.delete({ collection: 'posts', req, where: { legacyId: { equals: '11' } } })
}
