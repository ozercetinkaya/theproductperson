import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import path from 'node:path'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Databases that already ran the original project seed still need these columns.
  await db.execute(sql`
  ALTER TABLE "projects" ADD COLUMN IF NOT EXISTS "case_study_slug" varchar;
  ALTER TABLE "_projects_v" ADD COLUMN IF NOT EXISTS "version_case_study_slug" varchar;
  CREATE UNIQUE INDEX "projects_case_study_slug_idx" ON "projects" USING btree ("case_study_slug");
  CREATE INDEX "_projects_v_version_version_case_study_slug_idx" ON "_projects_v" USING btree ("version_case_study_slug");`)
  const existing = await payload.find({ collection: 'projects', req, limit: 1, where: { caseStudySlug: { equals: 'fizzhall' } } })
  if (!existing.docs.length) {
    const thumbnail = await payload.create({ collection: 'media', req, filePath: path.resolve('public/case-studies/fizzhall/quiz.jpg'), data: { alt: 'Fizzhall cocktail discovery app — guided discovery and a quick pick' } })
    await payload.create({ collection: 'projects', req, data: {
      title: 'Fizzhall', caseStudySlug: 'fizzhall',
      description: 'A cocktail discovery app connecting personal taste, practical recipes, local events, and a fresh weekly pick.',
      role: 'End-to-end Product Manager', thumbnail: thumbnail.id, order: -1, _status: 'published',
      highlights: [
        { bullet: 'Owned product management end to end across the Fizzhall experience.' },
        { bullet: 'Connected cocktail listing, guided discovery, recipe detail, events, and Weekly Pick in one product.' },
      ],
      tags: [{ label: 'Product Management' }, { label: 'Discovery' }, { label: 'Consumer Product' }],
      links: [{ label: 'Visit Fizzhall', url: 'https://fizzhall.com/' }],
    } })
  }
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "projects_case_study_slug_idx";
  DROP INDEX "_projects_v_version_version_case_study_slug_idx";`)
}
