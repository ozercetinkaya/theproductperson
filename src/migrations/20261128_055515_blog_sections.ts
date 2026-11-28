import path from 'node:path'
import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_categories_color" AS ENUM('yellow', 'mint', 'lilac', 'coral');
  CREATE TYPE "public"."enum_categories_post_limit" AS ENUM('2', '3');
  ALTER TABLE "categories" ADD COLUMN "description" varchar;
  ALTER TABLE "categories" ADD COLUMN "show_on_blog" boolean DEFAULT true;
  ALTER TABLE "categories" ADD COLUMN "order" numeric DEFAULT 0;
  ALTER TABLE "categories" ADD COLUMN "color" "enum_categories_color" DEFAULT 'yellow';
  ALTER TABLE "categories" ADD COLUMN "post_limit" "enum_categories_post_limit" DEFAULT '3';`)
  const topics = [
    { title: 'Product Management', description: 'Strategy, prioritisation, roadmaps, and the decisions behind useful products.', color: 'yellow', order: 1, postLimit: '3' },
    { title: 'Discovery & UX', description: 'Understanding people before deciding what to build.', color: 'mint', order: 2, postLimit: '2' },
    { title: 'AI & Data', description: 'AI-powered experiences, experiments, and decisions informed by data.', color: 'lilac', order: 3, postLimit: '3' },
    { title: 'Building & Learning', description: 'Hands-on lessons from technology, delivery, and making things work.', color: 'coral', order: 4, postLimit: '2' },
  ] as const
  for (const topic of topics) {
    const existing = await payload.find({ collection: 'categories', req, where: { title: { equals: topic.title } }, limit: 1 })
    const category = existing.docs[0] || await payload.create({ collection: 'categories', req, data: { ...topic, showOnBlog: true } })
    if (topic.title === 'Building & Learning') {
      const posts = await payload.find({ collection: 'posts', req, where: { and: [{ slug: { equals: 'the-art-of-software-development' } }, { category: { exists: false } }] } })
      for (const post of posts.docs) await payload.update({ collection: 'posts', id: post.id, req, data: { category: category.id } })
    }
  }
  const cv = await payload.create({ collection: 'media', req, filePath: path.resolve('public/ozer-resume-2026.pdf'), data: { alt: 'Özer Çetinkaya — Resume 2026' } })
  await payload.updateGlobal({ slug: 'site-settings', req, data: { cv: cv.id, heroDescription: 'AI-driven Product Manager with 7+ years across B2B and B2C web and mobile products. Currently shaping product strategy, AI initiatives, and integrations at EmlakJet.', description: 'Özer Çetinkaya — AI-driven Product Manager in Istanbul. Product strategy, discovery, growth, and B2B/B2C web and mobile experiences.' } })

}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "categories" DROP COLUMN "description";
  ALTER TABLE "categories" DROP COLUMN "show_on_blog";
  ALTER TABLE "categories" DROP COLUMN "order";
  ALTER TABLE "categories" DROP COLUMN "color";
  ALTER TABLE "categories" DROP COLUMN "post_limit";
  DROP TYPE "public"."enum_categories_color";
  DROP TYPE "public"."enum_categories_post_limit";`)
}
