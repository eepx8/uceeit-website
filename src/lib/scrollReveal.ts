import { gsap, ScrollTrigger } from '@/lib/gsap'

export const REVEAL_FROM = { opacity: 0, y: 16 }
export const REVEAL_EASE = 'power2.out'
export const REVEAL_DURATION = 0.5
export const REVEAL_STAGGER = 0.08
export const REVEAL_GAP = 0.08
export const REVEAL_START = 'top 75%'

function setRevealMotionHint(targets: gsap.TweenTarget, active: boolean) {
  gsap.set(targets, { willChange: active ? 'transform, opacity' : 'auto' })
}

export function setRevealInitial(targets: gsap.TweenTarget) {
  gsap.set(targets, REVEAL_FROM)
}

export function playReveal(
  targets: gsap.TweenTarget,
  options?: { stagger?: number; duration?: number },
) {
  setRevealMotionHint(targets, true)

  return gsap.to(targets, {
    opacity: 1,
    y: 0,
    duration: options?.duration ?? REVEAL_DURATION,
    stagger: options?.stagger ?? REVEAL_STAGGER,
    ease: REVEAL_EASE,
    onComplete: () => setRevealMotionHint(targets, false),
  })
}

export function createScrollReveal(
  trigger: Element,
  targets: gsap.TweenTarget,
  options?: {
    start?: string
    stagger?: number
    duration?: number
    once?: boolean
  },
): ScrollTrigger {
  setRevealInitial(targets)

  return ScrollTrigger.create({
    trigger,
    start: options?.start ?? REVEAL_START,
    once: options?.once ?? true,
    onEnter: () => {
      playReveal(targets, options)
    },
  })
}

export function createScrollRevealTimeline(
  trigger: Element,
  steps: gsap.TweenTarget[],
  options?: {
    start?: string
    once?: boolean
    stagger?: number
    duration?: number
    gap?: number
  },
): ScrollTrigger {
  steps.forEach((targets) => setRevealInitial(targets))

  return ScrollTrigger.create({
    trigger,
    start: options?.start ?? REVEAL_START,
    once: options?.once ?? true,
    onEnter: () => {
      const allTargets = steps.flatMap((step) =>
        gsap.utils.toArray(step),
      ) as Element[]
      setRevealMotionHint(allTargets, true)

      const tl = gsap.timeline({
        defaults: { ease: REVEAL_EASE },
        onComplete: () => setRevealMotionHint(allTargets, false),
      })
      const duration = options?.duration ?? REVEAL_DURATION
      const stagger = options?.stagger ?? REVEAL_STAGGER
      const gap = options?.gap ?? REVEAL_GAP

      steps.forEach((targets, index) => {
        tl.to(
          targets,
          { opacity: 1, y: 0, duration, stagger },
          index === 0 ? 0 : `+=${gap}`,
        )
      })
    },
  })
}
