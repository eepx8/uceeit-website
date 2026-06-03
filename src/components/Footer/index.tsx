'use client'
import React from 'react'
import { handleAnchorClick } from '@/lib/scroll'
import {
  FooterOuter,
  FooterBar,
  FooterLinks,
  FooterLink,
  FooterLogo,
  FooterLogoText,
  FooterSeparator,
  Copyright,
} from './styles'

const footerItems = [
  { type: 'link' as const, label: 'Features', href: '#features' },
  { type: 'link' as const, label: 'Pricing', href: '#pricing' },
  { type: 'logo' as const, label: 'uCeeit', href: '#top' },
  { type: 'link' as const, label: 'Terms', href: '#' },
  { type: 'link' as const, label: 'Legal', href: '#' },
]

const Footer: React.FC = () => {
  const year = new Date().getFullYear()

  return (
    <FooterOuter>
      <FooterBar>
        <FooterLinks>
          {footerItems.map((item, i) => (
            <React.Fragment key={item.label}>
              {item.type === 'logo' ? (
                <FooterLogo
                  href={item.href}
                  onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
                    handleAnchorClick(event, item.href)
                  }}
                >
                  <FooterLogoText>{item.label}</FooterLogoText>
                </FooterLogo>
              ) : (
                <FooterLink
                  href={item.href}
                  onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
                    if (item.href.startsWith('#')) {
                      handleAnchorClick(event, item.href)
                    }
                  }}
                >
                  {item.label}
                </FooterLink>
              )}
              {i < footerItems.length - 1 && (
                <FooterSeparator
                  $hideOnMobile={
                    item.type === 'logo' || footerItems[i + 1].type === 'logo'
                  }
                />
              )}
            </React.Fragment>
          ))}
        </FooterLinks>
      </FooterBar>
      <Copyright>&copy; {year} uCeeIt Oy</Copyright>
    </FooterOuter>
  )
}

export default Footer
