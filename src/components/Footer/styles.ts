import styled from 'styled-components'
import { media } from '@/styles/breakpoints'

export const FooterOuter = styled.footer`
  padding: 0 20px 32px;
  max-width: 1400px;
  margin: 0 auto;

  ${media.maxMd} {
    padding: 0 var(--spacing-md) max(32px, env(safe-area-inset-bottom));
  }
`

export const FooterBar = styled.div`
  background: #18181b;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0 40px;
  min-height: 96px;

  ${media.maxMd} {
    flex-direction: column;
    align-items: center;
    gap: 24px;
    padding: 32px 20px;
  }
`

export const FooterLinks = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 1110px;
  justify-content: space-between;
  gap: 24px;

  ${media.md} {
    gap: 32px;
  }

  ${media.maxMd} {
    flex-direction: column;
    align-items: center;
    gap: 24px;
  }
`

export const FooterLink = styled.a`
  position: relative;
  display: inline-block;
  font-family: var(--font-primary);
  font-size: var(--font-size-base);
  color: var(--color-text-on-dark);
  text-decoration: none;

  ${media.maxMd} {
    font-size: var(--font-size-sm);
    text-align: center;
  }

  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -3px;
    width: 100%;
    height: 1px;
    background: currentColor;
    transform: scaleX(0);
    transform-origin: left center;
    transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  }

  &:hover {
    text-decoration: none;

    &::after {
      transform: scaleX(1);
    }
  }
`

export const FooterLogo = styled.a`
  display: inline-flex;
  font-family: var(--font-primary);
  font-size: 24px;
  font-weight: var(--font-weight-bold);
  line-height: 20px;
  color: #ffffff;
  opacity: 0.6;
  text-decoration: none;
  transition: opacity 0.25s cubic-bezier(0.4, 0, 0.2, 1);

  ${media.maxMd} {
    font-size: 32px;
    line-height: 1;
    order: -1;
    width: 100%;
    justify-content: center;
    padding-bottom: 24px;
    margin-bottom: 0;
    border-bottom: 1px solid rgba(252, 252, 252, 0.1);
  }

  &:hover {
    opacity: 1;
    text-decoration: none;
  }
`

export const FooterLogoText = styled.span`
  display: inline-block;
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);

  ${FooterLogo}:hover & {
    transform: translateX(2px);
  }
`

export const FooterSeparator = styled.div<{ $hideOnMobile?: boolean }>`
  width: 1px;
  height: 32px;
  flex-shrink: 0;
  background: rgba(252, 252, 252, 0.1);

  ${media.maxMd} {
    width: min(200px, 60%);
    height: 1px;
    align-self: center;
    display: ${({ $hideOnMobile }) => ($hideOnMobile ? 'none' : 'block')};
  }
`

export const Copyright = styled.p`
  font-family: var(--font-primary);
  font-size: var(--font-size-base);
  color: var(--color-text-muted);
  text-align: center;
  margin: 16px 0 0;
  padding-bottom: 4px;

  ${media.maxMd} {
    font-size: var(--font-size-sm);
  }
`
