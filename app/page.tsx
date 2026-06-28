import { Navbar } from '@/components/landing/navbar'
import { Hero } from '@/components/landing/hero'
import { GeneratedNames } from '@/components/landing/generated-names'
import { BrandTools } from '@/components/landing/brand-tools'
import { HowItWorks } from '@/components/landing/how-it-works'
import { Pricing } from '@/components/landing/pricing'
import { UseCases } from '@/components/landing/use-cases'
import { EmailCapture } from '@/components/landing/email-capture'
import { Footer } from '@/components/landing/footer'

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-black">
      <Navbar />
      <Hero />
      <GeneratedNames />
      <BrandTools />
      <HowItWorks />
      <UseCases />
      <Pricing />
      <EmailCapture />
      <Footer />
    </main>
  )
}
