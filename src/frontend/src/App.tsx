import { HeaderNav } from './components/marketing/HeaderNav';
import { HeroSection } from './components/marketing/sections/HeroSection';
import { FeaturesSection } from './components/marketing/sections/FeaturesSection';
import { HowItWorksSection } from './components/marketing/sections/HowItWorksSection';
import { ProductPreviewSection } from './components/marketing/sections/ProductPreviewSection';
import { TrustSection } from './components/marketing/sections/TrustSection';
import { StatsCounterSection } from './components/marketing/sections/StatsCounterSection';
import { PricingSection } from './components/marketing/sections/PricingSection';
import { FinalCtaSection } from './components/marketing/sections/FinalCtaSection';
import { FooterSection } from './components/marketing/sections/FooterSection';

function App() {
  return (
    <div className="dark min-h-screen bg-gradient-radial">
      <HeaderNav />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <ProductPreviewSection />
        <TrustSection />
        <StatsCounterSection />
        <PricingSection />
        <FinalCtaSection />
      </main>
      <FooterSection />
    </div>
  );
}

export default App;
