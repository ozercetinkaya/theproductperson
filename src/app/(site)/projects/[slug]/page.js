import { cache } from 'react'
import { notFound } from 'next/navigation'
import { getCMS, absoluteURL } from '@/lib/cms'
import { caseStudies, hasCaseStudy } from '@/data/case-studies'
import FizzhallCaseStudy from '@/components/case-study/FizzhallCaseStudy'
import './case-study.css'

const getProject = cache(async slug => {
  if (!hasCaseStudy(slug)) return null
  const cms = await getCMS()
  const { docs } = await cms.find({ collection: 'projects', overrideAccess: false, draft: false, depth: 1, limit: 1,
    where: { and: [{ caseStudySlug: { equals: slug } }, { _status: { equals: 'published' } }] },
  })
  return docs[0] || null
})

export async function generateMetadata({ params }) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return { title: 'Project not found', robots: { index: false } }
  const study = caseStudies[slug]
  return { title: study.title, description: study.description, alternates: { canonical: `/projects/${slug}` },
    openGraph: { title: study.title, description: study.description, url: absoluteURL(`/projects/${slug}`), type: 'article', images: [{ url: absoluteURL(study.image), width: 1440, height: 1000, alt: 'Fizzhall cocktail discovery app' }] },
    twitter: { card: 'summary_large_image', title: study.title, description: study.description, images: [absoluteURL(study.image)] },
  }
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) notFound()
  const study = caseStudies[slug]
  const structuredData = { '@context': 'https://schema.org', '@type': 'CreativeWork', name: study.title, description: study.description,
    url: absoluteURL(`/projects/${slug}`), image: absoluteURL(study.image), author: { '@type': 'Person', name: 'Özer Çetinkaya', url: absoluteURL('/about') }, about: { '@type': 'WebSite', name: 'Fizzhall', url: 'https://fizzhall.com/' }, inLanguage: 'en' }
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} /><FizzhallCaseStudy project={project} /></>
}
