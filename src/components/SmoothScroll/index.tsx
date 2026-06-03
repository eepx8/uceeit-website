'use client'

import { useLayoutEffect, useSyncExternalStore } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/motion'
import {
  setLenisInstance,
  setScrollReady,
  subscribeScrollReady,
  getScrollReadySnapshot,
} from '@/lib/scroll'
import 'lenis/dist/lenis.css'

export function useSmoothScrollReady() {
  return useSyncExternalStore(
    subscribeScrollReady,
    getScrollReadySnapshot,
    () => false,
  )
}

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode
}) {
  useLayoutEffect(() => {
    if (prefersReducedMotion()) {
      setScrollReady(true)
      return () => setScrollReady(false)
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.15,
    })

    setLenisInstance(lenis)
    lenis.on('scroll', ScrollTrigger.update)

    const onTick = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(500, 33)
    setScrollReady(true)

    return () => {
      setScrollReady(false)
      gsap.ticker.remove(onTick)
      setLenisInstance(null)
      lenis.destroy()
    }
  }, [])

  return children
}
