import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

ScrollTrigger.config({ limitCallbacks: true })
ScrollTrigger.defaults({ fastScrollEnd: true })

let refreshScheduled = false

export function scheduleScrollTriggerRefresh() {
  if (refreshScheduled) return
  refreshScheduled = true
  requestAnimationFrame(() => {
    refreshScheduled = false
    ScrollTrigger.refresh()
  })
}

export { gsap, ScrollTrigger }
