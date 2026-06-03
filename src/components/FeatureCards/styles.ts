import styled from 'styled-components'
import { media } from '@/styles/breakpoints'

export const Section = styled.section`
  position: relative;
  z-index: 1;
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 var(--spacing-md);

  ${media.md} {
    padding: 0 54px;
  }
`

export const Card = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0;
  margin-bottom: 24px;
  contain: layout style paint;

  ${media.maxMd} {
    margin-bottom: 10px;
  }

  ${media.md} {
    width: 100%;
    max-width: 1333px;
    margin: 0 auto 70vh;
    height: 80vh;
    min-height: 580px;
    max-height: 720px;

    &:last-child {
      margin-bottom: 0;
    }
  }
`

export const CardTransform = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 48px 20px;
  gap: 32px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 24px;
  overflow: hidden;
  transform-origin: center center;
  backface-visibility: hidden;
  transform: translate3d(0, 0, 0);

  ${media.maxMd} {
    padding: 32px 16px 0;
    gap: 24px;
    border-radius: 20px;
  }

  ${media.md} {
    padding: 64px 80px;
    gap: 48px;
  }
`

export const TextColumn = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;

  ${media.maxMd} {
    justify-content: flex-start;
    gap: 16px;
  }

  ${media.md} {
    max-width: 44%;
    padding-right: 40px;
  }
`

export const TopContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const TagPill = styled.span<{ $color: 'orange' | 'blue' | 'green' }>`
  display: inline-flex;
  align-self: flex-start;
  font-family: var(--font-primary);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: var(--spacing-xs) 12px;
  border-radius: 8px;
  will-change: opacity, transform;
  opacity: 0;

  ${({ $color }) => {
    switch ($color) {
      case 'orange':
        return `
          color: #E09527;
          background: rgba(252, 238, 215, 0.2);
          border: 1px solid rgba(249, 216, 174, 0.8);
        `
      case 'blue':
        return `
          color: #2346DD;
          background: rgba(220, 235, 255, 0.2);
          border: 1px solid rgba(154, 196, 254, 0.8);
        `
      case 'green':
        return `
          color: #35966A;
          background: rgba(217, 249, 230, 0.2);
          border: 1px solid rgba(86, 209, 151, 0.8);
        `
    }
  }}
`

export const CardTitle = styled.h2`
  font-family: var(--font-primary);
  font-size: 30px;
  font-weight: var(--font-weight-normal);
  color: var(--color-text);
  line-height: 40px;
  margin: 0;
  will-change: opacity, transform;
  opacity: 0;

  strong {
    font-weight: var(--font-weight-semibold);
  }

  ${media.maxMd} {
    font-size: var(--font-size-xl);
    line-height: 1.25;
  }
`

export const CardBody = styled.p`
  font-family: var(--font-primary);
  font-size: var(--font-size-base);
  color: var(--color-text-muted);
  line-height: 24px;
  margin: 0;
  will-change: opacity, transform;
  opacity: 0;

  ${media.maxMd} {
    font-size: var(--font-size-sm);
  }
`

export const ImageColumn = styled.div`
  position: relative;
  width: 100%;
  height: 320px;

  ${media.maxMd} {
    width: calc(100% + 32px);
    margin-left: -16px;
    margin-right: -16px;
    margin-bottom: 0;
    height: 240px;
    border-radius: 0;
    overflow: hidden;
  }

  ${media.md} {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: 50%;
    height: 100%;
  }
`

export const FeatureImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transform: translate3d(0, 0, 0);

  ${media.maxMd} {
    border-radius: 0;
  }
`

export const FeatureVideo = styled.video`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transform: translate3d(0, 0, 0);

  ${media.maxMd} {
    border-radius: 0;
  }
`
