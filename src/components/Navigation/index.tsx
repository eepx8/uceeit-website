'use client'
import React, { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { handleAnchorClick } from '@/lib/scroll'
import {
  NavOuter,
  LogoLink,
  NavLinks,
  NavLinkButton,
  FrostedBar,
  FrostedBackdrop,
  FrostedBarContent,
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
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const content = contentRef.current
    if (!content) return

    gsap.fromTo(
      content,
      { opacity: 0, y: -12 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.15 },
    )
  }, [])

  return (
    <NavOuter>
      <FrostedBar>
        <FrostedBackdrop aria-hidden />
        <FrostedBarContent ref={contentRef}>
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
        </FrostedBarContent>
      </FrostedBar>
    </NavOuter>
  )
}

export default Navigation
