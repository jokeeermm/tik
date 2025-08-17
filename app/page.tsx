import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ModernHeroSection } from '@/components/sections/modern-hero-section'
import { ModernBenefitsSection } from '@/components/sections/modern-benefits-section'
import { ModernServicesSection } from '@/components/sections/modern-services-section'
import { ModernHowItWorksSection } from '@/components/sections/modern-how-it-works-section'
import { ModernPricingSection } from '@/components/sections/modern-pricing-section'
import { ModernTestimonialsSection } from '@/components/sections/modern-testimonials-section'
import { ModernFAQSection } from '@/components/sections/modern-faq-section'
import { ModernCtaSection } from '@/components/sections/modern-cta-section'
import { AIChatWidget } from '@/components/ai-assistant/ai-chat-widget'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <ModernHeroSection />
        <ModernBenefitsSection />
        <ModernServicesSection />
        <ModernHowItWorksSection />
        <ModernPricingSection />
        <ModernTestimonialsSection />
        <ModernFAQSection />
        <ModernCtaSection />
      </main>
      <Footer />
      <AIChatWidget />
    </div>
  )
}
