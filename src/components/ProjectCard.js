import MotionCard from './MotionCard'
import Image from 'next/image'
import Link from 'next/link'
import { hasCaseStudy } from '@/data/case-studies'
import { localMediaPath, mainOrigin } from '@/lib/urls'
import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ item, compact = false }) {
  const thumbnail = typeof item.thumbnail === 'object' ? item.thumbnail : null
  const thumbnailSrc = localMediaPath(thumbnail?.sizes?.hero?.url || thumbnail?.url, mainOrigin())
  const year = item.period && (new Date(item.period).getFullYear() || item.period)
  const caseHref = hasCaseStudy(item.caseStudySlug) ? `/projects/${item.caseStudySlug}` : null
  return <MotionCard className={'project-feature' + (compact ? ' project-compact' : '')}>
    <div className="project-visual"><div className="project-window"><div className="window-bar" aria-hidden="true"><i /><i /><i /><span>{item.title}</span></div>{thumbnailSrc ? <Image unoptimized={!thumbnailSrc.startsWith('/api/media/file/')} src={thumbnailSrc} alt={thumbnail.alt || item.title} width={1200} height={800} className="project-image" sizes="(max-width: 600px) calc(100vw - 94px), (max-width: 800px) calc(100vw - 192px), (max-width: 1296px) 45vw, 550px" /> : <div className="project-placeholder" aria-hidden="true">↗</div>}</div><span className="project-stamp" aria-hidden="true">FROM IDEA<br />TO REAL LIFE ↗</span></div>
    <div className="project-copy"><p className="eyebrow">SELECTED PROJECT {year ? ' / ' + year : ''}</p><h3>{item.title}</h3><p className="project-description">{item.description}</p>{item.role && <p className="project-role">{item.role}</p>}
      {!compact && item.highlights?.length > 0 && <ul className="project-highlights">{item.highlights.map(highlight => <li key={highlight.id || highlight.bullet}>{highlight.bullet}</li>)}</ul>}
      {!!item.tags?.length && <ul className="tag-list" aria-label="Skills and tools">{item.tags.slice(0, compact ? 4 : undefined).map(tag => <li key={tag.id || tag.label}>{tag.label}</li>)}</ul>}
      <div className="project-links">{caseHref && <Link className="underlined-link" href={caseHref}>Read the case study <ArrowUpRight size={20} aria-hidden="true" /></Link>}{compact ? !caseHref && <Link className="underlined-link" href="/projects">Explore the project <ArrowUpRight size={20} aria-hidden="true" /></Link> : item.links?.map(link => <a key={link.id || link.url} className="underlined-link" href={link.url} target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight size={20} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>)}</div>
    </div>
  </MotionCard>
}
