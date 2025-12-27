import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { WorkSection } from '@/components/WorkSection';
import { PricingSection } from '@/components/PricingSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { ThreeBackground } from '@/components/ThreeBackground';
import { ScrollProgress } from '@/components/ScrollProgress';

import { MouseFollower } from '@/components/MouseFollower';

const Index = () => {
  return (
    <div className="relative min-h-screen">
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
