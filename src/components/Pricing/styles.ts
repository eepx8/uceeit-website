'use client'

import styled from 'styled-components'
import { media } from '@/styles/breakpoints'

export const Section = styled.section`
  position: relative;
  z-index: 2;
  padding: 17.5vh var(--spacing-md) 8vh;
  max-width: 1440px;
  margin: 0 auto;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    left: 50%;
    width: 100vw;
    transform: translateX(-50%);
    background: var(--color-background);
    z-index: -1;
  }

  ${media.md} {
    padding: 20vh 54px 10vh;
  }

  ${media.maxMd} {
    overflow-x: clip;

    &::before {
      left: 0;
      width: 100%;
      transform: none;
    }
  }
`

export const Header = styled.div`
  text-align: center;
  max-width: 840px;
  margin: 0 auto var(--spacing-md);
`

export const SectionTitle = styled.h2`
  font-family: var(--font-primary);
  font-size: 30px;
  font-weight: var(--font-weight-normal);
  color: var(--color-text);
  line-height: 36px;
  margin: 0 0 15px;
  will-change: opacity, transform;
  opacity: 0;

  strong {
    font-weight: var(--font-weight-semibold);
  }

  ${media.maxMd} {
    font-size: var(--font-size-xl);
    line-height: 1.2;
  }
`

export const SectionSubtitle = styled.p`
  font-family: var(--font-primary);
  font-size: var(--font-size-base);
  color: var(--color-text-muted);
  line-height: 28px;
  margin: 0 auto;
  will-change: opacity, transform;
  opacity: 0;
`

export const ToggleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--spacing-sm);
  max-width: 1182px;
  margin: 0 auto var(--spacing-md);
  will-change: opacity, transform;
  opacity: 0;

  ${media.maxMd} {
    justify-content: center;
  }
`

export const ToggleLabel = styled.button<{ $active?: boolean }>`
  font-family: var(--font-primary);
  font-size: var(--font-size-sm);
  color: ${({ $active }) => ($active ? 'var(--color-text)' : 'var(--color-text-muted)')};
  cursor: pointer;
  user-select: none;
  background: none;
  border: none;
  padding: 0;
  transition: color 0.35s ease, opacity 0.35s ease;
  opacity: ${({ $active }) => ($active ? 1 : 0.6)};
`

export const ToggleTrack = styled.button<{ $checked: boolean }>`
  position: relative;
  width: 40.625px;
  height: 20px;
  border-radius: 6249px;
  border: none;
  background: var(--color-primary);
  cursor: pointer;
  padding: 0;
  transition: background 0.35s ease;

  &::after {
    content: '';
    position: absolute;
    top: 2px;
    left: ${({ $checked }) => ($checked ? '21.625px' : '2px')};
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: white;
    box-shadow: var(--shadow-inset);
    transition: left 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  }
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  max-width: 1182px;
  margin: 0 auto;

  ${media.md} {
    grid-template-columns: repeat(3, 1fr);
  }
`

export const Card = styled.div`
  position: relative;
  background: linear-gradient(to bottom, rgba(252, 252, 252, 0), rgba(252, 252, 252, 1) 22.6%);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  padding: 24px 24px 32px;
  min-height: 480px;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-card);
  backdrop-filter: blur(2px);
  will-change: opacity, transform;
  opacity: 0;

  ${media.md} {
    min-height: 540px;
  }

  ${media.maxMd} {
    padding: 24px 20px 28px;
    min-height: auto;
  }
`

export const CardTop = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
`

export const CardHeader = styled.div`
  margin-bottom: var(--spacing-md);
`

export const DiscountBadge = styled.span`
  position: absolute;
  top: 24px;
  right: 24px;
  font-family: var(--font-primary);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  letter-spacing: 0.04em;
  color: #35966A;
  will-change: opacity, transform;
`

export const PriceBlock = styled.div`
  margin-bottom: var(--spacing-xs);
`

export const TierPill = styled.span<{ $color?: 'default' | 'blue' | 'orange' }>`
  display: inline-flex;
  font-family: var(--font-primary);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: var(--spacing-xs) 14px;
  border-radius: 8px;
  backdrop-filter: blur(2px);

  ${({ $color }) => {
    switch ($color) {
      case 'blue':
        return `
          color: #2346DD;
          background: rgba(220, 235, 255, 0.2);
          border: 1px solid rgba(154, 196, 254, 0.8);
        `
      case 'orange':
        return `
          color: #E09527;
          background: rgba(252, 238, 215, 0.2);
          border: 1px solid rgba(249, 216, 174, 0.8);
        `
      default:
        return `
          color: var(--color-text-muted);
          background: rgba(252, 252, 252, 0.05);
          border: 1px solid var(--color-border-light);
        `
    }
  }}
`

export const Price = styled.div`
  font-family: var(--font-primary);
  font-size: 30px;
  font-weight: var(--font-weight-normal);
  color: var(--color-text);
  line-height: 40px;
  margin: 0;
`

export const PriceAmount = styled.span`
  display: inline-block;
  will-change: opacity, transform;
`

export const PriceUnit = styled.span`
  display: inline-block;
  margin-left: 8px;
  font-size: var(--font-size-base);
  will-change: opacity, transform;
`

export const PriceDescription = styled.p`
  font-family: var(--font-primary);
  font-size: var(--font-size-base);
  color: var(--color-text-muted);
  font-weight: var(--font-weight-medium);
  margin: 0 0 22px;
`

export const Divider = styled.hr`
  border: none;
  border-top: 1px solid var(--color-border-light);
  margin: 0 0 22px;
`

export const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  color: var(--color-text-muted);
  font-family: var(--font-primary);
  font-size: var(--font-size-base);
  line-height: 28px;
`

export const FeatureItem = styled.li`
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
`

export const CtaWrapper = styled.div`
  margin-top: auto;
  padding-top: 32px;
`
