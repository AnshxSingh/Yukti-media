import Navbar from '@/components/Navbar';
import Motion from '@/components/Motion';
import HeroSection from '@/components/HeroSection';
import { ReelProvider } from '@/components/ReelPlayer';
import WorkSection from '@/components/WorkSection';
import WebsitesSection from '@/components/WebsitesSection';
import { ProjectReference } from '@/components/ProjectReference';
import ServicesSection from '@/components/ServicesSection';
import AboutSection from '@/components/AboutSection';
import ReviewsSection from '@/components/ReviewsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <Motion>
      <a className="skip" href="#work">Skip to work</a>
      <Navbar />
      <main>
        <ReelProvider>
          <HeroSection />
          <WorkSection />
        </ReelProvider>
        <ProjectReference>
          <WebsitesSection />
          <ServicesSection />
          <AboutSection />
          <ReviewsSection />
          <ContactSection />
        </ProjectReference>
      </main>
      <Footer />
    </Motion>
  );
}
