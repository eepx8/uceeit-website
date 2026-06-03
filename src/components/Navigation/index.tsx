'use client'
import React, { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { handleAnchorClick } from '@/lib/scroll'
import {
  NavOuter,
  LogoLink,
  NavLinks,
  NavLinkButton,
  FrostedBar,
  RightGroup,
  Logo,
  NavSeparator,
  NavCtaButton,
} from './styles'

const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
]

const Navigation: React.FC = () => {
  const navRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return

    gsap.fromTo(
      nav,
      { opacity: 0, y: -12 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.15 },
    )
  }, [])

  return (
    <NavOuter ref={navRef}>
      <FrostedBar>
        <LogoLink
          href="#top"
          onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
            handleAnchorClick(event, '#top')
          }}
        >
          <Logo>uCeeit</Logo>
        </LogoLink>

        <RightGroup>
          <NavLinks>
            {navLinks.map((link, i) => (
              <React.Fragment key={link.href}>
                <NavLinkButton
                  as="a"
                  href={link.href}
                  onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
                    handleAnchorClick(event, link.href)
                  }}
                >
                  {link.label}
                </NavLinkButton>
                {i < navLinks.length - 1 && <NavSeparator />}
              </React.Fragment>
            ))}
            <NavSeparator />
          </NavLinks>

          <NavCtaButton variant="primary" size="md" href="#get-started">
            Start Building →
          </NavCtaButton>
        </RightGroup>
      </FrostedBar>
    </NavOuter>
  )
}

export default Navigation
