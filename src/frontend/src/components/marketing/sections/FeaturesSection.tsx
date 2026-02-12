import { Zap, TrendingUp, Shield, Wallet, BarChart3, Link2 } from 'lucide-react';
import { GlassPanel } from '../ui/GlassPanel';
import { TiltCard } from '../ui/TiltCard';
import { Reveal } from '../ui/Reveal';
import { features } from '../content/features';

const iconMap = {
  Zap,
  TrendingUp,
  Shield,
  Wallet,
  BarChart3,
  Link2,
};

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Powerful <span className="text-gradient">Features</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to manage your digital finances with confidence
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <Reveal key={feature.title} delay={index * 100}>
                <TiltCard>
                  <GlassPanel className="h-full hover:neon-glow transition-shadow duration-300">
                    <div className="mb-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </GlassPanel>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
