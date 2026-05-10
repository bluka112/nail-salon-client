import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { ServicesSection } from "@/components/services-section"
import { BranchesSection } from "@/components/branches-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { GallerySection } from "@/components/gallery-section"
import { PromotionsSection } from "@/components/promotions-section"
import { FaqSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"
import { MobileBookingButton } from "@/components/mobile-booking-button"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <ServicesSection />
      <BranchesSection />
      <TestimonialsSection />
      <GallerySection />
      <PromotionsSection />
      <FaqSection />
      <Footer />
      <MobileBookingButton />
    </main>
  )
}
