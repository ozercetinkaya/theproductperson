import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import path from 'node:path'

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const media = await payload.create({ collection: 'media', req, filePath: path.resolve('public/content/today-i-learned.png'), data: { alt: 'Today I Learned dashboard' } })
  await payload.create({ collection: 'projects', req, data: {
  thumbnail: media.id,
  "title": "Today I Learned",
  "description": "An interactive dashboard that shares new knowledge from different topics.",
  "role": "Product Manager - Developer (SQL, React, Figma)",
  "period": "2025-03-30",
  "highlights": [
    {
      "bullet": "Designed and developed an interactive dashboard enabling users to share and explore daily facts across multiple topics using React and Supabase."
    },
    {
      "bullet": "Built and deployed the full stack application on Railway, managing database design, authentication, and real-time data updates with SQL."
    },
    {
      "bullet": "Led the end-to-end product lifecycle—from user research and wireframing in Figma to frontend implementation and release—as a solo Product Manager & Developer."
    }
  ],
  "links": [
    {
      "label": "GitHub",
      "url": "https://github.com/ozercetinkaya/today-i-learned"
    }
  ],
  "tags": [
    {
      "label": "Product Management"
    },
    {
      "label": "UX/UI"
    },
    {
      "label": "React"
    },
    {
      "label": "Figma"
    },
    {
      "label": "SQL"
    },
    {
      "label": "Supabase"
    },
    {
      "label": "Railway"
    }
  ],
  "_status": "published",
  "order": 0
} })
}

export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  await payload.delete({ collection: 'projects', req, where: { title: { equals: 'Today I Learned' } } })
}
