// Mathataqra Suez - Landing Page
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/layout/HeroSection'
import { FeaturesSection } from '@/components/layout/FeaturesSection'
import { BooksSection } from '@/components/layout/BooksSection'
import { EventsSection } from '@/components/layout/EventsSection'
import { CTASection } from '@/components/layout/CTASection'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <BooksSection />
        <EventsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
