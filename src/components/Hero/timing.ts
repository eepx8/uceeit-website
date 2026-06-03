export const HERO_BG_DURATION = 0.7
export const HERO_STAGGER = 0.08
export const HERO_WORD_STAGGER = 0.06
export const HERO_WORD_DURATION = 0.45
export const HERO_TITLE_WORD_COUNT = 5

/** Time (s) when the last hero title word finishes its fade-in. */
export function getHeroTitleRevealEndTime() {
  const titleStart = HERO_BG_DURATION + HERO_STAGGER
  return (
    titleStart +
    HERO_WORD_DURATION +
    (HERO_TITLE_WORD_COUNT - 1) * HERO_WORD_STAGGER
  )
}
