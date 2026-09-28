import LandingHeader from '../../components/landing/LandingHeader';
import HeroSection from '../../components/landing/HeroSection';
import ValueProposition from '../../components/landing/ValueProposition';
import HowItWorks from '../../components/landing/HowItWorks';
import TrustSection from '../../components/landing/TrustSection';
import MarketplacePreview from '../../components/landing/MarketplacePreview';
import CommunitySection from '../../components/landing/CommunitySection';
import FinalCTA from '../../components/landing/FinalCTA';
import LandingFooter from '../../components/landing/LandingFooter';
import '../../components/landing/landing.css';

export default function Welcome() {
  return (
    <div className="cc-landing">
      <LandingHeader />
      <main>
        <HeroSection />
        <ValueProposition />
        <HowItWorks />
        <TrustSection />
        <MarketplacePreview />
        <CommunitySection />
        <FinalCTA />
      </main>
      <LandingFooter />
    </div>
  );
}
