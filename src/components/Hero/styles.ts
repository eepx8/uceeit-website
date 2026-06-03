import styled from 'styled-components'
import { media } from '@/styles/breakpoints'

export const HeroSection = styled.section`
  position: relative;
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: var(--color-background);

  ${media.maxMd} {
    min-height: 100svh;
    padding: 104px var(--spacing-md) 48px;
  }
`

export const HeroBackground = styled.div`
  position: absolute;
  inset: 0;
  background-color: #FDFCFC;
  background-image: radial-gradient(circle, #EDECEC 1.5px, transparent 1.5px);
  background-size: 32px 32px;
  z-index: 0;
  pointer-events: none;
  will-change: opacity;
  opacity: 0;
`

export const HeroGradient = styled.div`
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
`

export const Content = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 0 var(--spacing-md);
  max-width: 608px;
  gap: 40px;

  ${media.md} {
    padding: 0 var(--spacing-lg);
  }

  ${media.maxMd} {
    padding: 0;
    gap: 32px;
    width: 100%;
  }
`

export const TextGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;

  ${media.maxMd} {
    gap: 20px;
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

export const Title = styled.h1`
  font-family: var(--font-primary);
  font-size: 48px;
  font-weight: var(--font-weight-normal);
  line-height: 60px;
  color: var(--color-text);
  margin: 0;

  ${media.md} {
    font-size: 48px;
    line-height: 60px;
  }

  ${media.maxMd} {
    font-size: 40px;
    line-height: 50px;
  }
`

export const TitleWord = styled.span<{ $bold?: boolean }>`
  display: inline-block;
  margin-right: 0.28em;
  font-weight: ${({ $bold }) =>
    $bold ? 'var(--font-weight-semibold)' : 'inherit'};
  will-change: opacity, transform;
  opacity: 0;

  &:last-child {
    margin-right: 0;
  }
`

export const Description = styled.p`
  font-family: var(--font-primary);
  font-size: var(--font-size-base);
  color: var(--color-text-muted);
  line-height: 28px;
  margin: 0;
  max-width: 566px;
  will-change: opacity, transform;
  opacity: 0;

  ${media.maxMd} {
    font-size: var(--font-size-sm);
    line-height: 26px;
  }
`

export const ButtonRow = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-sm);
  width: 100%;
  max-width: 320px;
  margin-top: 0;
  will-change: opacity, transform;
  opacity: 0;

  ${media.sm} {
    flex-direction: row;
    justify-content: center;
    gap: var(--spacing-md);
    width: auto;
    max-width: none;
  }

  ${media.maxMd} {
    align-items: stretch;

    a,
    button {
      width: 100%;
    }
  }
`
