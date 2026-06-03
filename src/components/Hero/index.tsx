'use client'
import React, { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import { gsap } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/motion'
import Button from '@/components/Button'
import {
  HERO_BG_DURATION,
  HERO_STAGGER,
  HERO_WORD_DURATION,
  HERO_WORD_STAGGER,
} from './timing'
import {
  HeroSection,
  HeroBackground,
  HeroGradient,
  Content,
  TextGroup,
  Pill,
  Title,
  TitleWord,
  Description,
  ButtonRow,
} from './styles'

const HeroGraph = dynamic(() => import('./HeroGraph'), { ssr: false })

const BUTTON_STAGGER = 0.02

const titleWords = [
  { text: 'Build' },
  { text: 'Corporate' },
  { text: 'Structures' },
  { text: 'with' },
  { text: 'AI.', bold: true },
]

const Hero: React.FC = () => {
  const bgRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const descriptionRef = useRef<HTMLParagraphElement>(null)
  const pillRef = useRef<HTMLSpanElement>(null)
  const buttonRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bg = bgRef.current
    const title = titleRef.current
    const description = descriptionRef.current
    const pill = pillRef.current
    const button = buttonRef.current

    if (!bg || !title || !description || !pill || !button) return

    const words = title.querySelectorAll('[data-title-word]')

    if (prefersReducedMotion()) {
      gsap.set([bg, words, description, pill, button], { opacity: 1, y: 0, clearProps: 'transform' })
      return
    }

    gsap.set(bg, { opacity: 0 })
    gsap.set(words, { opacity: 0, y: 16 })
    gsap.set([description, pill, button], { opacity: 0, y: 16 })

    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      onStart: () => {
        gsap.set([words, description, pill, button], { willChange: 'transform, opacity' })
      },
      onComplete: () => {
        gsap.set([words, description, pill, button], { willChange: 'auto' })
      },
    })

    tl.to(bg, { opacity: 1, duration: HERO_BG_DURATION })
      .to(
        words,
        { opacity: 1, y: 0, duration: HERO_WORD_DURATION, stagger: HERO_WORD_STAGGER },
        `+=${HERO_STAGGER}`,
      )
      .to(description, { opacity: 1, y: 0, duration: 0.5 }, `+=${HERO_STAGGER}`)
      .to(pill, { opacity: 1, y: 0, duration: 0.5 }, `+=${HERO_STAGGER}`)
      .to(button, { opacity: 1, y: 0, duration: 0.28 }, `+=${BUTTON_STAGGER}`)
  }, [])

  return (
    <HeroSection id="top">
      <HeroBackground ref={bgRef} />
      <HeroGradient />
      <HeroGraph />
      <Content>
        <TextGroup>
          <Pill ref={pillRef}>Visualise your Company</Pill>
          <Title ref={titleRef}>
            {titleWords.map((word) => (
              <TitleWord
                key={word.text}
                data-title-word
                $bold={word.bold}
              >
                {word.text}
              </TitleWord>
            ))}
          </Title>
          <Description ref={descriptionRef}>
            Turn prompts into structured corporate frameworks in seconds. Map each stage of the restructuring process visually and export everything in the format your team needs.
          </Description>
        </TextGroup>
        <ButtonRow ref={buttonRef}>
          <Button variant="primary" size="lg" href="#get-started">
            Start Building →
          </Button>
        </ButtonRow>
      </Content>
    </HeroSection>
  )
}

export default Hero
