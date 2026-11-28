import Link from 'next/link'
import { ArrowDown, ArrowLeft, ArrowUpRight, SlidersHorizontal, Sparkles, Martini, CalendarDays, RefreshCw, BookOpen } from 'lucide-react'
import MotionCard from '@/components/MotionCard'
import ProductScreen from './ProductScreen'

const chapters = [
  { id: 'listing', label: 'Cocktail listing', icon: SlidersHorizontal },
  { id: 'quiz', label: 'Taste quiz', icon: Sparkles },
  { id: 'recipe', label: 'Recipe detail', icon: Martini },
  { id: 'events', label: 'Events', icon: CalendarDays },
  { id: 'weekly', label: 'Weekly Pick', icon: RefreshCw },
  { id: 'journal', label: 'Insights & Guides', icon: BookOpen },
]

function LiveLink({ href, children }) {
  return <a href={href} className="underlined-link" target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={19} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
}

function ChapterTitle({ number, label, title, children }) {
  return <div className="case-chapter-heading"><p className="eyebrow">{number} / {label}</p><h2>{title}</h2>{children && <p className="case-lead">{children}</p>}</div>
}

export default function FizzhallCaseStudy({ project }) {
  return <article className="fizzhall-case">
    <header className="case-hero site-shell">
      <Link className="case-back" href="/projects"><ArrowLeft size={17} aria-hidden="true" /> All work</Link>
      <div className="case-hero-heading"><div><p className="eyebrow">PRODUCT MANAGEMENT CASE STUDY</p><h1>Fizzhall<span className="case-title-dot">.</span></h1><p className="case-subtitle">Good taste.<br /><span className="serif-accent">Thoughtful discovery.</span></p></div>
        <div className="case-hero-sticker" aria-hidden="true"><Martini size={76} strokeWidth={1.4} /><span>A PRODUCT<br />WITH SPIRIT.</span><span className="case-sticker-star">✳</span></div>
      </div>
      <div className="case-intro-row"><p>A cocktail discovery app that brings browsing, personal taste, practical recipes, learning, and real-world experiences into one product.</p><a className="neo-button" href="#product-story">Explore the story <ArrowDown size={18} aria-hidden="true" /></a></div>
      <dl className="case-facts"><div><dt>MY ROLE</dt><dd>{project.role || 'End-to-end Product Manager'}</dd></div><div><dt>PRODUCT</dt><dd>Cocktail discovery app</dd></div><div><dt>FOCUS</dt><dd>Discovery · Utility · Engagement</dd></div><div><dt>EXPLORE</dt><dd><LiveLink href="https://fizzhall.com/">Visit Fizzhall</LiveLink></dd></div></dl>
      <div className="case-hero-preview"><span className="case-caption-pill">FROM “WHAT SHOULD I MAKE?” TO “THIS ONE.”</span><ProductScreen name="quiz" alt="Fizzhall discovery entrance with Find your cocktail and Pick for me options" priority /></div>
    </header>

    <nav className="case-chapter-nav" aria-label="Case study chapters"><div className="site-shell">{chapters.map(({ id, label, icon: Icon }) => <a key={id} href={`#${id}`}><Icon size={16} aria-hidden="true" />{label}</a>)}</div></nav>

    <section id="product-story" className="site-shell case-section">
      <div className="case-story-grid"><ChapterTitle number="01" label="THE PRODUCT CHALLENGE" title={<>A great drink starts<br />with a <span className="serif-accent">good decision.</span></>}>Help someone choose a cocktail that fits their taste, understand how to make it, and find a reason to keep exploring.</ChapterTitle>
        <aside className="case-ownership"><span className="case-small-label">MY OWNERSHIP</span><h3>The whole product picture.</h3><p>I owned Fizzhall’s product management end to end. This case study follows the connected experience across discovery, recipes, events, the weekly pick, and editorial content.</p><p>Each screen has a different job. Together, they take someone from curiosity to a choice they can act on.</p><span className="case-signature">Özer Çetinkaya ↗</span></aside></div>
      <div className="case-intent-grid">{[
        ['I know what I like.', 'Browse and narrow the options.', 'listing'],
        ['Help me choose.', 'Start with a guided discovery route.', 'quiz'],
        ['Show me how.', 'Turn a recipe into something usable.', 'recipe'],
        ['What’s next?', 'Explore an event or a fresh weekly pick.', 'weekly'],
      ].map(([title, text, id], i) => <MotionCard key={title} className={`case-intent case-intent-${i}`} tilt={i % 2 ? 1 : -1}><span className="case-intent-number">0{i + 1}</span><h3>{title}</h3><p>{text}</p><a href={`#${id}`} aria-label={`${title} Explore this product flow`}><ArrowDown size={20} aria-hidden="true" /></a></MotionCard>)}</div>
    </section>

    <section id="listing" className="case-band case-band-lilac"><div className="site-shell case-section">
      <ChapterTitle number="02" label="COCKTAIL LISTING" title={<>More possibilities.<br /><span className="serif-accent">A clearer way to choose.</span></>}>The catalogue is an active discovery surface. Taste, method, difficulty, occasion, and other filters give people different starting points.</ChapterTitle>
      <ProductScreen name="listing" alt="Fizzhall Explore Cocktails listing with category filters and cocktail cards" caption="Cocktail listing — browse visually, then narrow the choice with filters." />
      <div className="case-decision-row"><div><h3>Make the options comparable.</h3><p>Photography creates the first impression. Taste and method labels add context before someone opens a recipe. Visible filter selections keep the current search understandable.</p></div><div><h3>Product perspective</h3><p>The useful next step is a relevant recipe, not simply more scrolling. Filter use and listing-to-recipe journeys are the behaviours to examine when evaluating this experience.</p><LiveLink href="https://fizzhall.com/cocktails/explore">Explore the listing</LiveLink></div></div>
    </div></section>

    <section id="quiz" className="site-shell case-section">
      <div className="case-split"><div><ChapterTitle number="03" label="GUIDED DISCOVERY" title={<>Not sure?<br /><span className="serif-accent">Start with your taste.</span></>}>The quiz offers a different entrance for someone who doesn’t have a cocktail in mind.</ChapterTitle><p className="case-body">“Find your cocktail” invites a guided choice. “Pick for me” offers a shortcut for someone happy to be surprised. The product accommodates both intentions on the same screen.</p><LiveLink href="https://fizzhall.com/quiz">Try the quiz</LiveLink></div><div className="case-quiz-board"><span className="case-small-label">TWO WAYS IN. ONE CLEAR NEXT STEP.</span><div className="case-choice">I have preferences.<Sparkles aria-hidden="true" /><strong>Find your cocktail ↗</strong></div><span className="case-choice-or">OR</span><div className="case-choice case-choice-mint">Surprise me.<Martini aria-hidden="true" /><strong>Pick for me ↗</strong></div><p>A guided path and a quick pick, without forcing everyone through the same journey.</p></div></div>
      <ProductScreen name="quiz" alt="Fizzhall taste discovery page with two clear entry points" caption="Guided discovery — an invitation to choose, or to be surprised." />
    </section>

    <section id="recipe" className="case-band case-band-mint"><div className="site-shell case-section">
      <ChapterTitle number="04" label="COCKTAIL DETAIL" title={<>From inspiration<br /><span className="serif-accent">to something you can make.</span></>}>Amber Pear Fizz shows how the product connects a drink’s character with the practical information needed to prepare it.</ChapterTitle>
      <ProductScreen name="recipe" alt="Amber Pear Fizz recipe with ingredient quantities, serving controls, and a cocktail photograph" caption="Amber Pear Fizz — flavour context, ingredients, method, and serving controls in one view." />
      <div className="case-recipe-notes"><div><span>01</span><h3>Understand the drink</h3><p>Flavour, base spirit, texture, and difficulty help set expectations.</p></div><div><span>02</span><h3>Make it practical</h3><p>Quantities, unit options, and servings support different preparation needs.</p></div><div><span>03</span><h3>Keep the context</h3><p>Glassware, method, and pairings extend the recipe beyond a list of ingredients.</p></div></div>
      <LiveLink href="https://fizzhall.com/cocktails/amber-pear-fizz">Open the recipe</LiveLink>
    </div></section>

    <section id="events" className="case-band case-band-purple"><div className="site-shell case-section">
      <ChapterTitle number="05" label="COCKTAIL EVENTS" title={<>Discovery doesn’t<br /><span className="serif-accent">end at the glass.</span></>}>Events extend the product into tastings, masterclasses, and shared experiences beyond the recipe.</ChapterTitle>
      <ProductScreen name="events" alt="Fizzhall purple cocktail events section with an invitation to discover local events" caption="The events surface connects discovery with an account-based experience." />
      <div className="case-decision-row"><div><h3>A reason to explore locally.</h3><p>The purple section gives events their own identity while keeping them part of the wider cocktail discovery journey.</p></div><div><h3>A clear account boundary.</h3><p>Visitors can discover the events proposition before moving into the profile experience. The events destination may ask you to sign in.</p><LiveLink href="https://fizzhall.com/profile?tab=events">Explore events</LiveLink></div></div>
    </div></section>

    <section id="weekly" className="case-band case-band-peach"><div className="site-shell case-section">
      <ChapterTitle number="06" label="THIS WEEK’S PICK" title={<>One drink.<br /><span className="serif-accent">A fresh reason to return.</span></>}>Weekly Pick gives one cocktail an editorial moment. The Tom Collins presentation moves from a bold introduction to a closer look at the drink.</ChapterTitle>
      <div className="case-weekly-pair"><ProductScreen name="weekly-hero" alt="This Week’s Pick: Tom Collins with oversized typography and a cocktail photograph" caption="First: a focused introduction." /><ProductScreen name="weekly-detail" alt="Tom Collins detail with flavour profile and a visual ingredient breakdown" caption="Then: the information behind the choice." /></div>
      <div className="case-decision-row"><div><h3>Give curation a rhythm.</h3><p>A changing feature offers an alternative to searching the whole catalogue. It creates a natural place for returning visitors to start.</p></div><div><h3>Let curiosity lead to detail.</h3><p>The visual introduction is followed by ingredients, flavour, and preparation context. The intended journey is from noticing a drink to understanding it.</p><LiveLink href="https://fizzhall.com/weekly-pick">See this week’s pick</LiveLink></div></div>
    </div></section>

    <section id="journal" className="case-band case-band-sky"><div className="site-shell case-section">
      <ChapterTitle number="07" label="THE BLOG / INSIGHTS & GUIDES" title={<>Learn the craft.<br /><span className="serif-accent">Find your next idea.</span></>}>The journal adds a learning path to discovery: ingredient comparisons, seasonal inspiration, and practical guides that give a cocktail more context.</ChapterTitle>
      <div className="case-weekly-pair"><ProductScreen name="learn-the-craft" alt="Fizzhall Learn the Craft section with guide and insight cards" caption="Learn the Craft — editorial discovery starts on the homepage." /><ProductScreen name="blog" alt="Fizzhall Insights and Guides blog with topic filters and a featured article" caption="The journal — topics, content types, and featured stories make the archive approachable." /></div>
      <div className="case-decision-row"><div><h3>Match different learning intentions.</h3><p>Guides support practical learning. Insights offer context and inspiration. Topic filters give readers a route through the archive based on their interests.</p></div><div><h3>Connect reading with discovery.</h3><p>Ingredient and seasonal stories create opportunities to explore relevant cocktails. Article-to-recipe journeys and return visits are useful areas for future evaluation.</p><LiveLink href="https://fizzhall.com/blog">Explore the journal</LiveLink></div></div>
    </div></section>

    <section className="site-shell case-section case-closing">
      <ChapterTitle number="08" label="THE CONNECTED EXPERIENCE" title={<>Six surfaces.<br /><span className="serif-accent">One product story.</span></>}>Browse when you know what you want. Get guidance when you don’t. Understand the recipe, learn something new, and explore what comes next.</ChapterTitle>
      <div className="case-journey" aria-label="Fizzhall product experience">{chapters.map(({ id, label, icon: Icon }) => <a key={id} href={`#${id}`}><Icon size={24} aria-hidden="true" /><span>{label}</span><ArrowUpRight size={16} aria-hidden="true" /></a>)}</div>
      <div className="case-measurement-note"><h3>What I’d evaluate next</h3><p>Discovery-to-recipe journeys, quiz completion, recipe interactions, event interest, article-to-recipe journeys, and return visits to Weekly Pick. These are evaluation areas, not reported performance results.</p></div>
      <div className="case-end"><div><p className="eyebrow">CURIOUS TO EXPLORE?</p><h2>Meet Fizzhall<span className="serif-accent"> for yourself.</span></h2></div><LiveLink href="https://fizzhall.com/">Visit the live product</LiveLink></div>
      <div className="case-bottom-links"><Link className="underlined-link" href="/projects"><ArrowLeft size={18} aria-hidden="true" />Back to all work</Link><Link className="underlined-link" href="/#contact">Let’s talk product<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
    </section>
  </article>
}
