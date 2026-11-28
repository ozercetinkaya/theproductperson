'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function MotionCard({ children, className, tilt = 0, lift = 7 }) {
  const reduceMotion = useReducedMotion()
  const [focused, setFocused] = useState(false)
  const resting = { y: 0, rotate: 0, boxShadow: '4px 4px 0 #242824' }
  const raised = { y: -lift, rotate: tilt, boxShadow: '8px 11px 0 #242824' }
  return <motion.article className={className} data-motion-card initial={false}
    animate={!reduceMotion && focused ? raised : resting}
    whileHover={reduceMotion ? undefined : raised}
    onFocusCapture={() => setFocused(true)}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}
    transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 24 }}>
    {children}
  </motion.article>
}
