'use client'
import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSmoothScrollReady } from '@/components/SmoothScroll'
import { createScrollRevealTimeline } from '@/lib/scrollReveal'
import {
  Section,
  Card,
  CardTransform,
  TextColumn,
  TopContent,
  TagPill,
  CardTitle,
  CardBody,
  ImageColumn,
  FeatureImage,
  FeatureVideo,
} from './styles'

gsap.registerPlugin(ScrollTrigger)

const featureCards = [
  {
    tag: 'Build' as const,
    tagColor: 'orange' as const,
    title: (
      <>
        Build Structures with <strong>Prompts.</strong>
      </>
    ),
    body: (
      <>
        Describe the company setup you want in plain language and generate structured corporate frameworks instantly.
        <br />
        Adjust ownership, entities, jurisdictions, and relationships without starting from scratch.
      </>
    ),
    imageSrc: '/img/Feature_1.jpg',
    imageAlt: 'Build corporate structures with AI prompts on laptop',
  },
  {
    tag: 'Visualise' as const,
    tagColor: 'blue' as const,
    title: (
      <>
        Visualise Every Step With <strong>uCeeIt.</strong>
      </>
    ),
    body: (
      <>
        Follow the restructuring process through an interactive visual flow. Understand how entities connect, how ownership changes over time, and where each decision impacts the wider structure.
      </>
    ),
    imageSrc: '/img/Feature_2.jpg',
    imageAlt: 'Visualise restructuring steps on tablet',
  },
  {
    tag: 'Export' as const,
    tagColor: 'green' as const,
    title: (
      <>
        Export and Share Them <strong>Anywhere.</strong>
      </>
    ),
    body: (
      <>
        Export structures and documentation in multiple formats for presentations, legal review, compliance workflows, or internal collaboration. Keep outputs consistent across teams and systems.
      </>
    ),
    imageSrc: '/img/Feature_3.mp4',
    imageAlt: 'Export and share corporate structures on mobile',
    isVideo: true,
  },
]

const SCALE_MIN = 0.85
const FADE_MIN = 0
const ENTER_END = 'top 55%'
const SCRUB = 0.4
const TEXT_REVEAL_START = 'top 78%'
const TEXT_REVEAL_DURATION = 0.32
const TEXT_REVEAL_GAP = 0.04

const FeatureCards: React.FC = () => {
  const scrollReady = useSmoothScrollReady()
  const sectionRef = useRef<HTMLElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])
  const transformRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (!scrollReady) return

    const cards = cardRefs.current.filter(Boolean) as HTMLElement[]
    const triggers: ScrollTrigger[] = []

    cards.forEach((card) => {
      const tag = card.querySelector('[data-reveal="tag"]')
      const title = card.querySelector('[data-reveal="title"]')
      const body = card.querySelector('[data-reveal="body"]')
      const textElements = [tag, title, body].filter(Boolean) as Element[]

      if (textElements.length === 0) return

      triggers.push(
        createScrollRevealTimeline(card, textElements, {
          start: TEXT_REVEAL_START,
          duration: TEXT_REVEAL_DURATION,
          gap: TEXT_REVEAL_GAP,
        }),
      )
    })

    ScrollTrigger.refresh()

    return () => {
      triggers.forEach((trigger) => trigger.kill())
    }
  }, [scrollReady])

  useEffect(() => {
    if (!scrollReady) return

    ScrollTrigger.config({ limitCallbacks: true })

    const mm = gsap.matchMedia()

    mm.add('(min-width: 768px)', () => {
      const section = sectionRef.current
      const cards = cardRefs.current.filter(Boolean) as HTMLElement[]
      const transforms = transformRefs.current.filter(Boolean) as HTMLDivElement[]

      if (!section || cards.length === 0 || transforms.length !== cards.length) return

      const lastCard = cards[cards.length - 1]
      const stackedCards = cards.slice(0, -1)
      const triggers: ScrollTrigger[] = []

      transforms.forEach((inner) => {
        gsap.set(inner, { scale: SCALE_MIN, opacity: 1, force3D: true })
      })

      cards.forEach((card, i) => {
        const inner = transforms[i]

        triggers.push(
          ScrollTrigger.create({
            trigger: card,
            start: 'top bottom',
            end: ENTER_END,
            scrub: SCRUB,
            animation: gsap.fromTo(
              inner,
              { scale: SCALE_MIN },
              { scale: 1, ease: 'none' },
            ),
          }),
        )

        if (i === cards.length - 1) return

        triggers.push(
          ScrollTrigger.create({
            trigger: card,
            start: 'center center',
            endTrigger: lastCard,
            end: 'center center',
            pin: true,
            pinSpacing: false,
            anticipatePin: 1,
          }),
        )

        const shrinkTimeline = gsap.timeline()
        shrinkTimeline.fromTo(
          inner,
          { scale: 1, opacity: 1 },
          { scale: SCALE_MIN, opacity: FADE_MIN, ease: 'none' },
          0,
        )

        triggers.push(
          ScrollTrigger.create({
            trigger: cards[i + 1],
            start: 'top bottom',
            end: ENTER_END,
            scrub: SCRUB,
            animation: shrinkTimeline,
          }),
        )
      })

      const pricingSection = document.querySelector('#pricing')
      if (pricingSection && stackedCards.length > 0) {
        const setStackedOpacity = stackedCards.map((card) =>
          gsap.quickSetter(card, 'opacity'),
        )

        triggers.push(
          ScrollTrigger.create({
            trigger: pricingSection,
            start: 'top 90%',
            end: 'top 25%',
            onUpdate: (self) => {
              const opacity = 1 - self.progress
              setStackedOpacity.forEach((setOpacity) => setOpacity(opacity))
              gsap.set(lastCard, { opacity: 1, visibility: 'inherit' })
            },
            onLeaveBack: () => {
              setStackedOpacity.forEach((setOpacity) => setOpacity(1))
            },
          }),
        )
      }

      ScrollTrigger.refresh()

      return () => {
        triggers.forEach((trigger) => trigger.kill())
      }
    })

    return () => mm.revert()
  }, [scrollReady])

  return (
    <Section id="features" ref={sectionRef}>
      {featureCards.map((card, i) => (
        <Card
          key={card.tag}
          ref={(el) => { cardRefs.current[i] = el }}
        >
          <CardTransform ref={(el) => { transformRefs.current[i] = el }}>
            <TextColumn>
              <TopContent>
                <TagPill $color={card.tagColor} data-reveal="tag">{card.tag}</TagPill>
                <CardTitle data-reveal="title">{card.title}</CardTitle>
              </TopContent>
              <CardBody data-reveal="body">{card.body}</CardBody>
            </TextColumn>
            <ImageColumn>
              {card.isVideo ? (
                <FeatureVideo
                  src={card.imageSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-label={card.imageAlt}
                />
              ) : (
                <FeatureImage
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  decoding="async"
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
              )}
            </ImageColumn>
          </CardTransform>
        </Card>
      ))}
    </Section>
  )
}

export default FeatureCards
