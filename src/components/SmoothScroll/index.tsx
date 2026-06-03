'use client'

import React, { createContext, useContext, useLayoutEffect, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { setLenisInstance } from '@/lib/scroll'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

type SmoothScrollContextValue = {
  ready: boolean
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  ready: false,
})

export function useSmoothScrollReady() {
  return useContext(SmoothScrollContext).ready
}

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [ready, setReady] = useState(false)

  useLayoutEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: true,
    })

    setLenisInstance(lenis)

    lenis.on('scroll', ScrollTrigger.update)

    const onTick = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    setReady(true)

    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => {
      setReady(false)
      gsap.ticker.remove(onTick)
      setLenisInstance(null)
      lenis.destroy()
    }
  }, [])

  return (
    <SmoothScrollContext.Provider value={{ ready }}>
      {children}
    </SmoothScrollContext.Provider>
  )
}
