'use client'

import { createContext, useContext, useState } from 'react'

const MotionContext = createContext({ paused: false, setPaused: () => {} })

export function SiteMotionProvider({ children }) {
  const [paused, setPaused] = useState(false)
  return <MotionContext.Provider value={{ paused, setPaused }}>{children}</MotionContext.Provider>
}

export function useSiteMotion() { return useContext(MotionContext) }
