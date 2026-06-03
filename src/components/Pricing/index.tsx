'use client'

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSmoothScrollReady } from '@/components/SmoothScroll'
import { createScrollRevealTimeline } from '@/lib/scrollReveal'
import Button from '@/components/Button'
import {
  Section,
  Header,
  SectionTitle,
  SectionSubtitle,
  ToggleRow,
  ToggleLabel,
  ToggleTrack,
  Grid,
  Card,
  CardTop,
  CardHeader,
  DiscountBadge,
  TierPill,
  PriceBlock,
  Price,
  PriceAmount,
  PriceUnit,
  PriceDescription,
  Divider,
  FeatureList,
  FeatureItem,
  CtaWrapper,
} from './styles'

const plans = [
  {
    tier: 'Free',
    tierColor: 'default' as const,
    monthly: 0,
    yearly: 0,
    tokens: '10K Tokens',
    features: [
      '→ 1 Active Graph',
      '→ Graph visualisation',
      '→ Basic export formats',
      '→ Community support',
    ],
    cta: 'Start Building →',
    ctaVariant: 'outline-muted' as const,
  },
  {
    tier: 'Starter',
    tierColor: 'blue' as const,
    monthly: 16.99,
    yearly: 169.99,
    discountPercent: 17,
    tokens: '100K Tokens',
    features: [
      '→ 10 Active Graphs',
      '→ Restructuring templates',
      '→ PDF & PNG exports',
      '→ Milestone tracking',
    ],
    cta: 'Select Plan →',
    ctaVariant: 'primary' as const,
  },
  {
    tier: 'Premium',
    tierColor: 'orange' as const,
    monthly: 39.99,
    yearly: 383.99,
    discountPercent: 20,
    tokens: '1M Tokens',
    features: [
      '→ 100 Active Graphs',
      '→ Unlimited restructuring scenarios',
      '→ Advanced visualisation tools',
      '→ Custom milestones & tracking',
    ],
    cta: 'Select Plan →',
    ctaVariant: 'primary' as const,
  },
]

const UNIT_ANIMATION_DELAY = 0.05
const DISCOUNT_ANIMATION_DELAY = 0.05

gsap.registerPlugin(ScrollTrigger)

const Pricing: React.FC = () => {
  const scrollReady = useSmoothScrollReady()
  const [billedYearly, setBilledYearly] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const toggleRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const priceAmountRefs = useRef<(HTMLSpanElement | null)[]>([])
  const unitRefs = useRef<(HTMLSpanElement | null)[]>([])
  const discountRefs = useRef<(HTMLSpanElement | null)[]>([])
  const isAnimating = useRef(false)

  const handleToggle = async (yearly: boolean) => {
    if (yearly === billedYearly || isAnimating.current) return

    const amounts = priceAmountRefs.current.filter(Boolean) as HTMLSpanElement[]
    const units = unitRefs.current.filter(Boolean) as HTMLSpanElement[]
    const discounts = discountRefs.current.filter(Boolean) as HTMLSpanElement[]

    if (amounts.length === 0) {
      setBilledYearly(yearly)
      return
    }

    isAnimating.current = true

    const fadeOut = gsap.timeline()
    fadeOut.to(amounts, {
      opacity: 0,
      y: 8,
      duration: 0.18,
      ease: 'power2.in',
    })

    fadeOut.to(
      units,
      {
        opacity: 0,
        y: 8,
        duration: 0.18,
        ease: 'power2.in',
      },
      `+=${UNIT_ANIMATION_DELAY}`,
    )

    if (billedYearly) {
      fadeOut.to(
        discounts,
        {
          opacity: 0,
          y: 8,
          duration: 0.18,
          ease: 'power2.in',
        },
        `+=${DISCOUNT_ANIMATION_DELAY}`,
      )
    }

    await fadeOut

    setBilledYearly(yearly)

    const fadeIn = gsap.timeline()
    fadeIn.fromTo(
      amounts,
      { opacity: 0, y: -8 },
      { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' },
    )

    fadeIn.fromTo(
      units,
      { opacity: 0, y: -8 },
      { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' },
      `+=${UNIT_ANIMATION_DELAY}`,
    )

    if (yearly) {
      fadeIn.fromTo(
        discounts,
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' },
        `+=${DISCOUNT_ANIMATION_DELAY}`,
      )
    }

    await fadeIn

    if (!yearly) {
      gsap.set(discounts, { opacity: 0, y: 0 })
    }

    isAnimating.current = false
  }

  useLayoutEffect(() => {
    discountRefs.current.forEach((el) => {
      if (el) gsap.set(el, { opacity: 0, y: 0 })
    })
  }, [])

  useEffect(() => {
    if (!scrollReady) return

    const section = sectionRef.current
    const title = titleRef.current
    const subtitle = subtitleRef.current
    const toggle = toggleRef.current
    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[]

    if (!section || !title || !subtitle || !toggle || cards.length === 0) return

    const trigger = createScrollRevealTimeline(section, [
      [title, subtitle],
      toggle,
      cards,
    ])

    ScrollTrigger.refresh()

    return () => {
      trigger.kill()
    }
  }, [scrollReady])

  return (
    <Section id="pricing" ref={sectionRef}>
      <Header>
        <SectionTitle ref={titleRef}>
          Find Your <strong>Ideal Plan.</strong>
        </SectionTitle>
        <SectionSubtitle ref={subtitleRef}>
          Flexible plans for individuals, advisors, and teams.
        </SectionSubtitle>
      </Header>

      <ToggleRow ref={toggleRef}>
        <ToggleLabel
          type="button"
          $active={!billedYearly}
          onClick={() => handleToggle(false)}
        >
          Monthly
        </ToggleLabel>
        <ToggleTrack
          type="button"
          $checked={billedYearly}
          onClick={() => handleToggle(!billedYearly)}
          aria-label="Toggle yearly billing"
        />
        <ToggleLabel
          type="button"
          $active={billedYearly}
          onClick={() => handleToggle(true)}
        >
          Yearly
        </ToggleLabel>
      </ToggleRow>

      <Grid>
        {plans.map((plan, i) => {
          const displayPrice = billedYearly ? plan.yearly : plan.monthly
          const unit = billedYearly ? ' / Year' : ' / Month'

          return (
            <Card key={plan.tier} ref={(el) => { cardRefs.current[i] = el }}>
              {plan.discountPercent ? (
                <DiscountBadge ref={(el) => { discountRefs.current[i] = el }}>
                  Save {plan.discountPercent}%
                </DiscountBadge>
              ) : null}

              <CardTop>
                <CardHeader>
                  <TierPill $color={plan.tierColor}>{plan.tier}</TierPill>
                </CardHeader>

                <PriceBlock>
                  <Price>
                    <PriceAmount ref={(el) => { priceAmountRefs.current[i] = el }}>
                      {displayPrice === 0 ? '0€' : `${displayPrice.toFixed(2)}€`}
                    </PriceAmount>
                    <PriceUnit ref={(el) => { unitRefs.current[i] = el }}>
                      {unit}
                    </PriceUnit>
                  </Price>
                </PriceBlock>

                <PriceDescription>{plan.tokens}</PriceDescription>

                <Divider />

                <FeatureList>
                  {plan.features.map((feature) => (
                    <FeatureItem key={feature}>
                      {feature}
                    </FeatureItem>
                  ))}
                </FeatureList>
              </CardTop>

              <CtaWrapper>
                <Button
                  variant={plan.ctaVariant}
                  size="md"
                  href="#"
                >
                  {plan.cta}
                </Button>
              </CtaWrapper>
            </Card>
          )
        })}
      </Grid>
    </Section>
  )
}

export default Pricing
