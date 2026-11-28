'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { useAnimate, useInView, useReducedMotion } from 'framer-motion'
import { useSiteMotion } from './SiteMotion'
import ProductDoodle from './ProductDoodle'

const tools = {
  figma: { name: 'Figma', color: '#c4aff0', angle: -9, duration: 5.4 },
  claude: { name: 'Claude', color: '#fbe0d5', angle: 8, duration: 6.2 },
  openai: { name: 'OpenAI', color: '#9ddbbd', angle: -7, duration: 5.8 },
  react: { name: 'React', color: '#242824', angle: 7, duration: 6.5 },
  github: { name: 'GitHub', color: '#f7f4ee', angle: 8, duration: 5.6 },
  supabase: { name: 'Supabase', color: '#242824', angle: -8, duration: 6.7 },
  notion: { name: 'Notion', color: '#e2edf8', angle: 9, duration: 6 },
  jira: { name: 'Jira', color: '#d9e7fb', angle: -8, duration: 5.9 },
  growth: { name: 'Growth', color: '#51bfae', angle: -7, duration: 6.3, doodle: true },
  roadmap: { name: 'Roadmaps', color: '#c4aff0', angle: 7, duration: 5.7, doodle: true },
  discovery: { name: 'Discovery', color: '#f29e86', angle: -6, duration: 6.1, doodle: true },
  experiments: { name: 'Experiments', color: '#9ddbbd', angle: 8, duration: 6.8, doodle: true },
}

export default function ToolSticker({ brand, className = '' }) {
  const tool = tools[brand]
  const [scope, animate] = useAnimate()
  const visible = useInView(scope, { amount: 0.2 })
  const reduceMotion = useReducedMotion()
  const { paused } = useSiteMotion()
  const loop = useRef(null)

  useEffect(() => {
    if (reduceMotion) {
      animate(scope.current, { y: 0, rotate: tool.angle }, { duration: 0 })
      return
    }
    const animation = animate(scope.current, { y: [0, -8, 0], rotate: [tool.angle, tool.angle * -0.5, tool.angle] }, { duration: tool.duration, repeat: Infinity, ease: 'easeInOut' })
    animation.pause()
    loop.current = animation
    return () => { animation.stop(); loop.current = null }
  }, [animate, scope, tool, reduceMotion])

  useEffect(() => {
    const sync = () => {
      if (visible && !paused && !reduceMotion && !document.hidden) loop.current?.play()
      else loop.current?.pause()
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [visible, paused, reduceMotion])

  return <div className={'tool-sticker-slot ' + className}>
    <figure ref={scope} className={'tool-sticker tool-sticker-' + brand + (tool.doodle ? ' product-doodle' : '')} data-tool-sticker={tool.doodle ? undefined : brand} data-product-doodle={tool.doodle ? brand : undefined} style={{ '--sticker-color': tool.color, '--sticker-angle': tool.angle + 'deg', transform: `rotate(${tool.angle}deg)` }}>
      {tool.doodle ? <ProductDoodle kind={brand} /> : <span className="tool-sticker-mark"><Image src={'/tool-logos/' + brand + '.svg'} alt="" width={42} height={42} unoptimized /></span>}
      <figcaption>{tool.name}</figcaption>
    </figure>
  </div>
}
