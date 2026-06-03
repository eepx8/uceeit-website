'use client'

import styled from 'styled-components'
import { media } from '@/styles/breakpoints'

export const Outer = styled.div`
  position: relative;
  width: 100%;
  background: var(--color-background);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-color: #FDFCFC;
    background-image: radial-gradient(circle, #EDECEC 1.5px, transparent 1.5px);
    background-size: 32px 32px;
    z-index: 0;
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to bottom,
      var(--color-background) 0%,
      transparent 18%,
      transparent 72%,
      var(--color-background) 100%
    );
    z-index: 1;
    pointer-events: none;
  }
`

export const Section = styled.section`
  position: relative;
  z-index: 2;
  padding: 16vh var(--spacing-md) 26vh;
  max-width: 1440px;
  margin: 0 auto;

  ${media.md} {
    padding: 18vh 54px 32vh;
  }

  ${media.maxMd} {
    padding: 12vh var(--spacing-md) 16vh;
  }
`

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 533px;
  margin: 0 auto;
  gap: 40px;

  ${media.maxMd} {
    gap: 32px;
    width: 100%;
  }
`

export const Pill = styled.span`
  display: inline-block;
  font-family: var(--font-primary);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
  background: rgba(252, 252, 252, 0.05);
  backdrop-filter: blur(1px);
  -webkit-backdrop-filter: blur(1px);
  border: 1px solid rgba(36, 36, 36, 0.1);
  border-radius: 8px;
  padding: var(--spacing-xs) 14px;
  box-shadow: var(--color-card-shadow);
  will-change: opacity, transform;
  opacity: 0;
`

export const Title = styled.h2`
  font-family: var(--font-primary);
  font-size: 30px;
  font-weight: var(--font-weight-normal);
  color: var(--color-text);
  line-height: 36px;
  margin: 0;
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

export const Subtitle = styled.p`
  font-family: var(--font-primary);
  font-size: var(--font-size-base);
  color: var(--color-text-muted);
  line-height: 28px;
  margin: 0;
  will-change: opacity, transform;
  opacity: 0;

  ${media.maxMd} {
    font-size: var(--font-size-sm);
    line-height: 26px;
  }
`

export const ButtonRow = styled.div`
  margin-top: 0;
  will-change: opacity, transform;
  opacity: 0;

  ${media.maxMd} {
    width: 100%;
    max-width: 320px;

    a,
    button {
      width: 100%;
    }
  }
`
