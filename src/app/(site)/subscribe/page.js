import Link from 'next/link'
import { ArrowUpRight, Lightbulb, Users, FlaskConical } from 'lucide-react'
import SubscribeForm from '@/components/SubscribeForm'
import BlogCard from '@/components/BlogCard'
import ProductDoodle from '@/components/ProductDoodle'
import { getCMS, getSettings } from '@/lib/cms'
import { absoluteBlogURL, blogURL } from '@/lib/urls'

export const generateMetadata = () => ({ title: 'Subscribe to Product Notes', description: 'Product thinking, discovery, and lessons from building things. A newsletter by Özer Çetinkaya.', alternates: { canonical: absoluteBlogURL('/subscribe') } })

export default async function SubscribePage() {
  const cms = await getCMS()
  const [settings, posts] = await Promise.all([getSettings(), cms.find({ collection: 'posts', overrideAccess: false, draft: false, depth: 1, limit: 2, sort: ['-featured', '-publishedAt'], where: { _status: { equals: 'published' } } })])
  return <div className="subscribe-page">
    <section className="subscribe-hero site-shell" aria-labelledby="subscribe-title"><div className="subscribe-story"><p className="eyebrow">A NEWSLETTER BY ÖZER ÇETİNKAYA</p><div className="newsletter-emblem" aria-hidden="true"><ProductDoodle kind="growth" /><span>GOOD QUESTIONS.<br />BETTER PRODUCTS.</span></div><h1 id="subscribe-title">A little curiosity.<br /><span className="serif-accent">In your inbox.</span></h1><p>Product thinking, discovery, and lessons from building things. Notes for people who care about the people behind the products.</p><span className="newsletter-name">THE PRODUCT NOTES ✳</span></div><div className="subscribe-join"><p className="eyebrow">LET’S KEEP LEARNING</p><h2>Join Product Notes.</h2><p>A fresh perspective for your next product conversation.</p><SubscribeForm contactEmail={settings.contactEmail} /></div></section>
    <section className="newsletter-topics"><div className="site-shell"><h2>What we’ll explore.</h2><div className="newsletter-topic-grid">{[{ Icon: Users, title: 'People before features.', text: 'Discovery, user needs, and the questions worth asking.' }, { Icon: Lightbulb, title: 'Product decisions.', text: 'Priorities, trade-offs, and finding a useful direction.' }, { Icon: FlaskConical, title: 'Learning by building.', text: 'Experiments, tools, and lessons from hands-on projects.' }].map(({ Icon, title, text }) => <article key={title}><Icon size={30} strokeWidth={1.6} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    {posts.docs.length > 0 && <section className="subscribe-preview site-shell section-space"><div className="section-heading"><div><p className="eyebrow">A TASTE OF THE NOTES</p><h2>Start with <span className="serif-accent">a read.</span></h2></div><Link className="underlined-link" href={blogURL()}>All articles <ArrowUpRight size={19} aria-hidden="true" /></Link></div><div className={'newsletter-preview-grid' + (posts.docs.length === 1 ? ' is-single' : '')}>{posts.docs.map(post => <BlogCard key={post.id} post={post} />)}</div></section>}
  </div>
}
