'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { useAnimate, useInView, useReducedMotion } from 'framer-motion'
import { Pause, Play, Sparkles } from 'lucide-react'
import { useSiteMotion } from './SiteMotion'

export default function AnimatedPortrait() {
  const [scope, animate] = useAnimate()
  const reduceMotion = useReducedMotion()
  const visible = useInView(scope, { amount: 0.15 })
  const entered = useInView(scope, { amount: 0.15, once: true })
  const [photoReady, setPhotoReady] = useState(false)
  const { paused, setPaused } = useSiteMotion()
  const loops = useRef([])

  useEffect(() => {
    if (!photoReady || !entered) return
    const entry = animate('.portrait-image-motion', reduceMotion
      ? { y: 0, opacity: 1 }
      : { y: ['100%', '0%'], opacity: [0, 1] },
    { duration: reduceMotion ? 0 : 1.15, ease: [0.22, 1, 0.36, 1] })
    return () => entry.stop()
  }, [animate, photoReady, entered, reduceMotion])

  useEffect(() => {
    if (reduceMotion) {
      animate('.portrait-name', { y: 0, rotate: 8 }, { duration: 0 })
      animate('.portrait-star', { rotate: 9 }, { duration: 0 })
      return
    }
    const animations = [
      animate('.portrait-star', { rotate: [9, 369] }, { duration: 18, ease: 'linear', repeat: Infinity }),
      animate('.portrait-name', { y: [0, -10, 0], rotate: [8, 3, 8] }, { duration: 4.5, ease: 'easeInOut', repeat: Infinity }),
    ]
    animations.forEach(animation => animation.pause())
    loops.current = animations
    return () => { animations.forEach(animation => animation.stop()); loops.current = [] }
  }, [animate, reduceMotion])

  useEffect(() => {
    const syncPlayback = () => loops.current.forEach(animation => {
      if (visible && !paused && !reduceMotion && !document.hidden) animation.play()
      else animation.pause()
    })
    syncPlayback()
    document.addEventListener('visibilitychange', syncPlayback)
    return () => document.removeEventListener('visibilitychange', syncPlayback)
  }, [visible, paused, reduceMotion])

  return <div ref={scope} className="portrait-composition">
    <div className="portrait-halo"><div className="portrait-image-motion"><Image className="hero-portrait" src="/ozer-photo-hero.png" width={600} height={800} alt="Özer Çetinkaya, smiling with his arms crossed" priority fetchPriority="high" onLoad={() => setPhotoReady(true)} sizes="(max-width: 600px) 85vw, (max-width: 900px) 420px, 480px" /></div></div>
    <div className="portrait-note"><Sparkles size={22} aria-hidden="true" /><span>Curiosity is<br /><strong>part of the job.</strong></span></div>
    <div className="portrait-name" aria-hidden="true">Özer <span>↖</span></div>
    <div className="portrait-tag">Product thinking. Human touch.</div>
    <svg className="portrait-star" viewBox="0 0 100 100" aria-hidden="true"><path d="m50 4 9 28 26-16-15 27 26 7-28 10 16 25-26-15-8 26-10-27-25 16 15-26L4 50l27-9-16-26 27 16Z" fill="currentColor" stroke="var(--ink)" strokeWidth="2.5" /></svg>
    <button className="portrait-motion-toggle" type="button" aria-label={paused ? 'Play animations' : 'Pause animations'} onClick={() => setPaused(!paused)}>{paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}{paused ? 'Play animations' : 'Pause animations'}</button>
  </div>
}
