import type Lenis from 'lenis'

let lenisInstance: Lenis | null = null

export const ANCHOR_SCROLL_DURATION = 1.15

/** easeOutQuart — quick but soft landing, no hard stop */
export const anchorScrollEasing = (t: number) => 1 - (1 - t) ** 4

export function setLenisInstance(instance: Lenis | null) {
  lenisInstance = instance
}

export function scrollToHash(hash: string) {
  if (typeof window === 'undefined') return

  const target = document.querySelector(hash)
  if (!target) return

  if (lenisInstance) {
    lenisInstance.scrollTo(target as HTMLElement, {
      duration: ANCHOR_SCROLL_DURATION,
      easing: anchorScrollEasing,
    })
    return
  }

  target.scrollIntoView({ behavior: 'smooth' })
}

export function handleAnchorClick(
  event: { preventDefault: () => void },
  hash: string,
) {
  if (!hash.startsWith('#')) return

  event.preventDefault()
  scrollToHash(hash)
}
