import { Check } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { GlassPanel } from '../ui/GlassPanel';
import { NeonButton } from '../ui/NeonButton';
import { pricingTiers } from '../content/pricing';
import { scrollToSection } from '../scrollToSection';

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Simple, Transparent <span className="text-gradient">Pricing</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that fits your needs
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <Reveal key={tier.name} delay={index * 100}>
              <GlassPanel 
                className={`h-full flex flex-col ${
                  tier.recommended ? 'neon-glow border-2 border-primary' : ''
                }`}
              >
                {tier.recommended && (
                  <div className="text-center mb-4">
                    <span className="inline-block px-3 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded-full">
                      RECOMMENDED
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                  <div className="text-4xl font-bold text-gradient mb-2">{tier.price}</div>
                  <p className="text-muted-foreground">{tier.period}</p>
                </div>

                <ul className="space-y-3 mb-8 flex-grow">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-card-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <NeonButton 
                  variant={tier.recommended ? 'cyan' : 'purple'}
                  className="w-full"
                  onClick={() => scrollToSection('#get-started')}
                >
                  {tier.cta}
                </NeonButton>
              </GlassPanel>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
