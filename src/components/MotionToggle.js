'use client'

import { Pause, Play } from 'lucide-react'
import { useSiteMotion } from './SiteMotion'

export default function MotionToggle() {
  const { paused, setPaused } = useSiteMotion()
  return <button className="motion-toggle" type="button" onClick={() => setPaused(!paused)}>{paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}{paused ? 'Play animations' : 'Pause animations'}</button>
}
