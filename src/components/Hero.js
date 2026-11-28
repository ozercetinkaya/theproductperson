import Link from 'next/link'
import AnimatedPortrait from './AnimatedPortrait'
import ToolSticker from './ToolSticker'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

export default function Hero({ title = 'Product mind. People first.', description }) {
  const lines = title.match(/[^.!?]+[.!?]*/g) || [title]
  return <section className="home-hero site-shell" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="intro-line"><span className="hello-mark" aria-hidden="true">✳</span> Hi, I’m Özer. The Product Person.</p>
      <h1 id="hero-title">{lines.map((line, index) => <span key={index}>{line.trim()}</span>)}</h1>
      <p className="hero-description">{description || 'I connect user needs, business goals, and technology to turn complex problems into useful products.'}</p>
      <div className="hero-actions"><a className="neo-button" href="#work">Explore my work <ArrowDown size={19} aria-hidden="true" /></a><Link className="neo-button button-paper" href="/cv">View my CV <ArrowUpRight size={19} aria-hidden="true" /></Link></div>
      <ToolSticker brand="figma" className="hero-tool" />
    </div>
    <AnimatedPortrait />
  </section>
}
