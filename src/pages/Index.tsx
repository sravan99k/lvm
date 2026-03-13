import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { WorkSection } from '@/components/WorkSection';
import { PricingSection } from '@/components/PricingSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { ThreeBackground } from '@/components/ThreeBackground';
import { ScrollProgress } from '@/components/ScrollProgress';
import { SEO, StructuredData } from '@/components/SEO';
import { MouseFollower } from '@/components/MouseFollower';
import { useMobileScrollOptimizations } from '@/hooks/use-mobile-scroll';

const Index = () => {
  // Apply mobile scroll optimizations
  useMobileScrollOptimizations();
  return (
    <div className="relative min-h-screen">
      {/* SEO Optimization */}
      <SEO
        title="Lyric Video Makers | Professional Music Video Production - Affordable Pricing"
        description="Professional lyric video production for musicians & artists. 350+ videos created, 98% satisfaction rate, 48h average delivery. Packages starting at $40. Trusted by 200+ artists worldwide."
        keywords="lyric video maker, music video production, animated lyric videos, professional lyric videos, music video services, YouTube lyric videos, Spotify canvas, affordable music videos"
        ogImage="https://lyricvideomakers.com/og-image.jpg"
      />
      <StructuredData />

      <MouseFollower />
      <ScrollProgress />
      <ThreeBackground />
      <Navigation />
      <main className="relative z-10">
        <HeroSection />
        <WorkSection />
        <TestimonialsSection />
        <PricingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
