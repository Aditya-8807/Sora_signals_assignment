import { useReveal, useTheme } from './hooks'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Ticker } from './components/Ticker'
import { HowItWorks } from './components/HowItWorks'
import { Scanner } from './components/Scanner'
import { DetailShowcase } from './components/DetailShowcase'
import { Toolkit } from './components/Toolkit'
import { Exchanges } from './components/Exchanges'
import { Pricing } from './components/Pricing'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'

export default function App() {
  const { dark, toggle } = useTheme()
  useReveal()
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-ink-950">Skip to content</a>
      <Nav dark={dark} onToggle={toggle} />
      <main id="main">
        <Hero />
        <Ticker />
        <HowItWorks />
        <Scanner />
        <DetailShowcase />
        <Toolkit />
        <Exchanges />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
