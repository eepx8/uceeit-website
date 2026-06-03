import styled from 'styled-components'
import Button from '@/components/Button'
import { media } from '@/styles/breakpoints'
import { layoutContainer } from '@/styles/layout'

export const NavOuter = styled.nav`
  position: fixed;
  top: 16px;
  left: 0;
  right: 0;
  z-index: var(--z-sticky);
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;

  ${media.maxMd} {
    top: max(16px, env(safe-area-inset-top));
  }
`

export const FrostedBackdrop = styled.div`
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--nav-bg-color);
  backdrop-filter: var(--nav-bg-blur);
  -webkit-backdrop-filter: var(--nav-bg-blur);
  pointer-events: none;
`

export const FrostedBar = styled.div`
  position: relative;
  ${layoutContainer}
  height: 64px;
  padding: 0 32px;
  overflow: hidden;
  isolation: isolate;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.45);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.75),
    0 8px 32px rgba(36, 36, 36, 0.06);
  pointer-events: auto;

  ${media.maxMd} {
    height: 56px;
    padding: 0 16px;
  }
`

export const FrostedBarContent = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 100%;
  opacity: 0;

  ${media.maxMd} {
    justify-content: center;
  }
`

export const LogoLink = styled.a`
  display: inline-flex;
  text-decoration: none;
  opacity: 1;
  transition: opacity 0.25s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    opacity: 0.6;
    text-decoration: none;
  }
`

export const Logo = styled.span`
  display: inline-block;
  font-family: var(--font-primary);
  font-weight: var(--font-weight-bold);
  font-size: 24px;
  line-height: 20px;
  color: var(--color-text);
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);

  ${media.maxMd} {
    font-size: 20px;
  }

  ${LogoLink}:hover & {
    transform: translateX(2px);
  }
`

export const RightGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;

  ${media.maxMd} {
    display: none;
  }
`

export const NavLinks = styled.div`
  display: none;
  align-items: center;
  gap: 32px;

  ${media.md} {
    display: flex;
  }
`

export const NavLinkButton = styled.button`
  position: relative;
  display: inline-block;
  color: var(--color-text);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-normal);
  font-family: var(--font-primary);
  letter-spacing: -0.01em;
  cursor: pointer;
  padding: 0;
  border: none;
  background: transparent;
  text-decoration: none;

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

export const NavSeparator = styled.div`
  width: 16px;
  height: 0;
  transform: rotate(90deg);
  border-top: 1px solid rgba(36, 36, 36, 0.1);
`

export const NavCtaButton = styled(Button)`
  && {
    padding: 10px 18px;
    min-height: 40px;
    font-size: var(--font-size-sm);
  }

  ${media.maxMd} {
    display: none;
  }
`
