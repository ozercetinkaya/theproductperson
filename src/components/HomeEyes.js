'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { motion, useAnimate, useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useSiteMotion } from './SiteMotion'

export default function HomeEyes({ href }) {
  const [scope, animate] = useAnimate()
  const visible = useInView(scope)
  const reduced = useReducedMotion()
  const { paused } = useSiteMotion()
  const loop = useRef(null)
  const targetX = useMotionValue(0), targetY = useMotionValue(0)
  const x = useSpring(targetX, { stiffness: 180, damping: 22 }), y = useSpring(targetY, { stiffness: 180, damping: 22 })
  useEffect(() => {
    if (reduced) return
    const animation = animate('.eye-white', { scaleY: [1, 1, 0.08, 1] }, { duration: 5.6, times: [0, 0.92, 0.96, 1], repeat: Infinity })
    animation.pause(); loop.current = animation
    return () => { animation.stop(); loop.current = null }
  }, [animate, reduced])
  useEffect(() => {
    const sync = () => {
      if (visible && !paused && !reduced && !document.hidden) loop.current?.play()
      else loop.current?.pause()
    }
    const look = event => {
      if (!visible || paused || reduced || document.hidden) return
      const rect = scope.current.getBoundingClientRect()
      targetX.set(Math.max(-4, Math.min(4, (event.clientX - rect.x - rect.width / 2) / 80)))
      targetY.set(Math.max(-5, Math.min(5, (event.clientY - rect.y - rect.height / 2) / 80)))
    }
    sync()
    if (paused || reduced) { targetX.set(0); targetY.set(0) }
    window.addEventListener('pointermove', look, { passive: true })
    document.addEventListener('visibilitychange', sync)
    return () => { window.removeEventListener('pointermove', look); document.removeEventListener('visibilitychange', sync) }
  }, [visible, paused, reduced, scope, targetX, targetY])
  return <Link href={href} className="home-eyes" ref={scope} aria-label="Back to The Product Person home" title="Back to the main site"><span aria-hidden="true" className="eyes-pair">{[0, 1].map(eye => <span className="eye-white" key={eye}><motion.span className="eye-pupil" style={reduced ? {} : { x, y }} /></span>)}</span></Link>
}
