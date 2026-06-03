'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/motion'
import { getHeroTitleRevealEndTime } from '../timing'

const REVEAL_FROM = { opacity: 0, y: 8 }
const REVEAL_STEP = 0.09
const REVEAL_DURATION = 0.28

function preparePathDraw(path: SVGPathElement) {
  const length = path.getTotalLength()
  gsap.set(path, {
    strokeDasharray: length,
    strokeDashoffset: length,
  })
}

function getNodeRevealTargets(node: Element) {
  const icons = node.querySelectorAll('[data-graph-reveal="icon"]')
  const title = node.querySelector('[data-graph-reveal="title"]')
  const descriptions = node.querySelectorAll('[data-graph-reveal="description"]')

  return {
    icons,
    title,
    descriptions,
  }
}

function setupNodeReveal(
  node: Element,
  offset: { x?: number; y?: number },
) {
  const { icons, title, descriptions } = getNodeRevealTargets(node)

  gsap.set(node, { ...offset, opacity: 0 })
  gsap.set([...icons, title, ...descriptions].filter(Boolean), REVEAL_FROM)
}

function animateNodeReveal(
  node: Element,
  tl: gsap.core.Timeline,
  position: number | string,
  offset: { x?: number; y?: number },
) {
  const { icons, title, descriptions } = getNodeRevealTargets(node)

  tl.to(
    node,
    {
      x: offset.x ?? 0,
      y: offset.y ?? 0,
      opacity: 1,
      duration: 0.5,
      ease: 'power2.out',
    },
    position,
  )

  let delay = 0.1

  if (icons.length) {
    tl.to(
      icons,
      {
        opacity: 1,
        y: 0,
        duration: REVEAL_DURATION,
        ease: 'power2.out',
        stagger: 0.04,
      },
      `${position}+=${delay}`,
    )
    delay += REVEAL_STEP
  }

  if (title) {
    tl.to(
      title,
      { opacity: 1, y: 0, duration: REVEAL_DURATION, ease: 'power2.out' },
      `${position}+=${delay}`,
    )
    delay += REVEAL_STEP
  }

  descriptions.forEach((description) => {
    tl.to(
      description,
      { opacity: 1, y: 0, duration: REVEAL_DURATION, ease: 'power2.out' },
      `${position}+=${delay}`,
    )
    delay += REVEAL_STEP * 0.85
  })
}

function showFinalGraphState(layer: HTMLDivElement) {
  const nodes = layer.querySelectorAll('[data-graph-node]')
  const linePaths = layer.querySelectorAll<SVGPathElement>('[data-graph-line-path]')
  const dashedPaths = layer.querySelectorAll<SVGPathElement>('[data-graph-dashed-line]')
  const pills = layer.querySelectorAll('[data-graph-pill]')

  gsap.set(nodes, { opacity: 1, x: 0, y: 0, clearProps: 'transform' })
  gsap.set(layer.querySelectorAll('[data-graph-reveal]'), { opacity: 1, y: 0, clearProps: 'transform' })
  linePaths.forEach((path) => gsap.set(path, { strokeDashoffset: 0 }))
  dashedPaths.forEach((path) => gsap.set(path, { strokeDasharray: '8 6', strokeDashoffset: 0 }))
  gsap.set(pills, { opacity: 1 })
}

export function useHeroGraphAnimation() {
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return

    let mm: gsap.MatchMedia | undefined
    let frame = 0

    frame = requestAnimationFrame(() => {
      mm = gsap.matchMedia()

      mm.add('(min-width: 768px)', () => {
        if (prefersReducedMotion()) {
          showFinalGraphState(layer)
          return
        }

        const ctx = gsap.context(() => {
          const loanNode = layer.querySelector('[data-graph-node="loan"]')
          const bankNode = layer.querySelector('[data-graph-node="bank"]')
          const individualNode = layer.querySelector('[data-graph-node="individual"]')
          const companyNode = layer.querySelector('[data-graph-node="company"]')

          const linePaths = layer.querySelectorAll<SVGPathElement>('[data-graph-line-path]')
          const dashedPaths = layer.querySelectorAll<SVGPathElement>('[data-graph-dashed-line]')
          const pills = layer.querySelectorAll('[data-graph-pill]')

          if (!loanNode || !bankNode || !individualNode || !companyNode) return

          setupNodeReveal(loanNode, { x: -48 })
          setupNodeReveal(bankNode, { x: 48 })
          setupNodeReveal(individualNode, { y: 48 })
          setupNodeReveal(companyNode, { y: -48 })

          linePaths.forEach((path) => preparePathDraw(path))
          gsap.set(pills, { opacity: 0 })

          const tl = gsap.timeline({
            delay: getHeroTitleRevealEndTime(),
            defaults: { ease: 'power2.out' },
          })

          animateNodeReveal(loanNode, tl, 0, { x: 0 })
          animateNodeReveal(bankNode, tl, 0, { x: 0 })
          animateNodeReveal(individualNode, tl, 0, { y: 0 })
          animateNodeReveal(companyNode, tl, 0, { y: 0 })

          tl.to(
            linePaths,
            {
              strokeDashoffset: 0,
              duration: 0.6,
              stagger: 0.1,
              ease: 'power2.inOut',
            },
            '+=0.12',
          ).call(() => {
            dashedPaths.forEach((path) => {
              gsap.set(path, { strokeDasharray: '8 6', strokeDashoffset: 0 })
            })
          })

          tl.to(pills, { opacity: 1, duration: 0.35, stagger: 0.08, ease: 'power2.out' })
        }, layer)

        return () => ctx.revert()
      })
    })

    return () => {
      cancelAnimationFrame(frame)
      mm?.revert()
    }
  }, [])

  return layerRef
}
