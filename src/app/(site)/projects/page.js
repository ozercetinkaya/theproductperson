import { getCMS } from '@/lib/cms'
import ProjectCard from '@/components/ProjectCard'

export const metadata = { title: 'Selected work', alternates: { canonical: '/projects' } }
export default async function ProjectsPage() {
  const cms = await getCMS()
  const { docs: projects } = await cms.find({ collection: 'projects', overrideAccess: false, draft: false, sort: 'order', depth: 1, pagination: false, where: { _status: { equals: 'published' } } })
  return <section className="writing-page"><header className="writing-header"><p className="eyebrow">THE PRODUCT PERSON / SELECTED WORK</p><h1>From an idea<br /><span>to something useful.</span></h1><p>Product thinking, thoughtful decisions, and hands-on execution.</p></header>
    {projects.length ? <div className="project-list">{projects.map(item => <ProjectCard key={item.id} item={item} />)}</div> : <div className="empty-state"><h2>More work to share soon.</h2><p>A selection of projects is being put together.</p></div>}
  </section>
}
