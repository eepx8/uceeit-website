import type { Metadata } from 'next'
import { Rethink_Sans } from 'next/font/google'
import StyledComponentsRegistry from '@/lib/styled-components'
import SmoothScrollProvider from '@/components/SmoothScroll'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import './globals.scss'

const rethinkSans = Rethink_Sans({
  subsets: ['latin'],
  variable: '--font-rethink-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'uCeeIt — Build Corporate Structures with AI',
  description: 'Turn prompts into structured corporate frameworks in seconds. Visualise your company.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={rethinkSans.variable}>
      <body className={rethinkSans.className}>
        <StyledComponentsRegistry>
          <Navigation />
          <SmoothScrollProvider>
            {children}
            <Footer />
          </SmoothScrollProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  )
}
