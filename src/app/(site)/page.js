import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Search, Route, RefreshCw } from 'lucide-react'
import Hero from '@/components/Hero'
import ProjectCard from '@/components/ProjectCard'
import ContactSection from '@/components/ContactSection'
import ResumeSection from '@/components/ResumeSection'
import { getCMS, getSettings } from '@/lib/cms'
import FeaturedPosts from '@/components/FeaturedPosts'
import MotionCard from '@/components/MotionCard'
import FAQSection from '@/components/FAQSection'
import ToolSticker from '@/components/ToolSticker'

export const metadata = { alternates: { canonical: '/' } }
const approach = [
  { number: '01', icon: Search, title: 'Start with people.', text: 'Listen closely. Ask better questions. Find the real problem before falling in love with a solution.', tag: 'DISCOVERY & USER EXPERIENCE' },
  { number: '02', icon: Route, title: 'Make the choices.', text: 'Bring user needs, business goals, and technical constraints together. Give the team a clear direction.', tag: 'STRATEGY & PRIORITISATION' },
  { number: '03', icon: RefreshCw, title: 'Build. Learn. Repeat.', text: 'Work closely with design and engineering. Ship something useful, learn from it, and keep improving.', tag: 'DELIVERY & ITERATION' },
]

export default async function Home() {
  const cms = await getCMS()
  const [settings, { docs: projects }, { docs: posts }] = await Promise.all([
    getSettings(),
    cms.find({ collection: 'projects', overrideAccess: false, draft: false, depth: 1, limit: 2, sort: 'order', where: { _status: { equals: 'published' } } }),
    cms.find({ collection: 'posts', overrideAccess: false, draft: false, depth: 1, limit: 2, sort: ['-featured', '-publishedAt'], where: { _status: { equals: 'published' } } }),
  ])
  const cvUrl = typeof settings.cv === 'object' && settings.cv?.url || '/ozer-resume-2026.pdf'
  return <>
    <Hero title={settings.heroTitle} description={settings.heroDescription} />
    <section className="experience-strip" aria-label="Previous experience"><div className="site-shell"><p>Experience at the intersection of<br /><strong>product, design & technology.</strong></p><div className="experience-logos"><span className="emlakjet-wordmark">EmlakJet</span><Image src="/endeksa-logo.svg" alt="Endeksa" width={130} height={36} /><span className="kbox-wordmark" aria-label="Kbox">kbox<span aria-hidden="true">.</span></span><Image src="/userspots-logo.svg" alt="Userspots" width={135} height={36} /><span className="intema-wordmark">İNTEMA</span></div></div></section>
    <section id="work" className="home-work site-shell section-space" aria-labelledby="work-title"><div className="section-heading"><div><p className="eyebrow">01 / A LITTLE LESS TALK, A LITTLE MORE DOING</p><h2 id="work-title">Ideas into <span className="serif-accent">action.</span></h2></div><ToolSticker brand="react" className="work-tool" /><Link className="underlined-link" href="/projects">All work <ArrowUpRight size={21} aria-hidden="true" /></Link></div>{projects.length ? <div className="project-list">{projects.map(item => <ProjectCard key={item.id} item={item} compact />)}</div> : <div className="empty-state"><h3>More work to share soon.</h3><p>For a closer look at my experience, <Link className="underlined-link" href="/about">meet the person behind the products ↗</Link>.</p></div>}</section>
    <section className="approach-section" aria-labelledby="approach-title"><div className="site-shell section-space"><ToolSticker brand="jira" className="approach-tool" /><ToolSticker brand="roadmap" className="roadmap-doodle" /><div className="section-heading"><div><p className="eyebrow">02 / HOW I WORK</p><h2 id="approach-title">Big picture.<br /><span className="serif-accent">Sleeves rolled up.</span></h2></div><p>Good products take curiosity,<br />clear thinking, and a team that cares.</p></div><div className="approach-grid">{approach.map(({ number, icon: Icon, title, text, tag }) => <MotionCard className="approach-card" key={number} tilt={number === '02' ? 0.75 : -0.75}><div className="approach-card-top"><span>{number}</span><Icon size={34} strokeWidth={1.6} aria-hidden="true" /></div><h3>{title}</h3><p>{text}</p><span className="approach-tag">{tag}</span></MotionCard>)}</div></div></section>
    <section className="home-about site-shell section-space" aria-labelledby="about-title"><div className="about-note"><span className="note-pin" aria-hidden="true" /><p>A note to self</p><blockquote>Behind every<br />“user” is<br /><em>a person.</em></blockquote><div className="note-bottom"><span>Always start there.</span><span aria-hidden="true">✳</span></div><ToolSticker brand="notion" className="about-tool" /></div><div className="home-about-copy"><ToolSticker brand="discovery" className="discovery-doodle" /><p className="eyebrow">03 / THE PERSON BEHIND THE PRODUCTS</p><h2 id="about-title">Hi again.<br />I’m <span className="serif-accent">Özer.</span></h2><p>I’m an AI-driven Product Manager based in Istanbul, with 7+ years across B2B and B2C web and mobile products. I currently lead product strategy, AI initiatives, and integrations at EmlakJet.</p><p>From leading UX projects at Userspots and ordering platforms at Kbox to growing Endeksa’s products and shaping EmlakJet’s ecosystem, I connect discovery, delivery, and measurable outcomes.</p><p className="personal-note">Away from the backlog: basketball, a good run, and one more chapter.</p><Link className="underlined-link" href="/about">A little more about me <ArrowUpRight size={21} aria-hidden="true" /></Link></div></section>
    <ResumeSection cvUrl={cvUrl} />
    <FeaturedPosts posts={posts} />
    <FAQSection />
    <ContactSection email={settings.contactEmail} linkedin={settings.linkedin} />
  </>
}
