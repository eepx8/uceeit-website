'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSmoothScrollReady } from '@/components/SmoothScroll'
import { createScrollRevealTimeline } from '@/lib/scrollReveal'
import Button from '@/components/Button'
import {
  Outer,
  Section,
  Content,
  Pill,
  Title,
  Subtitle,
  ButtonRow,
} from './styles'

gsap.registerPlugin(ScrollTrigger)

const CtaBlock: React.FC = () => {
  const scrollReady = useSmoothScrollReady()
  const sectionRef = useRef<HTMLElement>(null)
  const pillRef = useRef<HTMLSpanElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const buttonRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!scrollReady) return

    const section = sectionRef.current
    const pill = pillRef.current
    const title = titleRef.current
    const subtitle = subtitleRef.current
    const button = buttonRef.current

    if (!section || !pill || !title || !subtitle || !button) return

    const trigger = createScrollRevealTimeline(section, [
      pill,
      title,
      subtitle,
      button,
    ])

    ScrollTrigger.refresh()

    return () => {
      trigger.kill()
    }
  }, [scrollReady])

  return (
    <Outer>
      <Section id="get-started" ref={sectionRef}>
        <Content>
          <Pill ref={pillRef}>Built for Modern Corporate Teams</Pill>
          <Title ref={titleRef}>
            Restructure Complex Organisations <strong>with Clarity.</strong>
          </Title>
          <Subtitle ref={subtitleRef}>
            Generate corporate structures with AI, visualise every change in real
            time, and keep stakeholders aligned from planning to execution.
          </Subtitle>
          <ButtonRow ref={buttonRef}>
            <Button variant="primary" size="lg" href="#get-started">
              Start Building →
            </Button>
          </ButtonRow>
        </Content>
      </Section>
    </Outer>
  )
}

export default CtaBlock
