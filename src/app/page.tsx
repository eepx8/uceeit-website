import Hero from '@/components/Hero'
import FeatureCards from '@/components/FeatureCards'
import Pricing from '@/components/Pricing'
import CtaBlock from '@/components/CtaBlock'

export default function Home() {
  return (
    <main>
      <Hero />
      <FeatureCards />
      <Pricing />
      <CtaBlock />
    </main>
  )
}
