import HeroSection from '../components/HeroSection';
import FeaturesBento from '../components/FeaturesBento';
import ScreensShowcase from '../components/ScreensShowcase';
import VerificationSection from '../components/VerificationSection';
import BottomCta from '../components/BottomCta';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <>
      <main>
        <HeroSection />
        <FeaturesBento />
        <ScreensShowcase />
        <VerificationSection />
        <BottomCta />
      </main>
      <Footer showBrandBadge />
    </>
  );
}
