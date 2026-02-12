import { Shield, Lock, CheckCircle2 } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { GlassPanel } from '../ui/GlassPanel';
import { trustContent } from '../content/trust';

export function TrustSection() {
  return (
    <section id="trust" className="py-24 relative">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Security You Can <span className="text-gradient">Trust</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your financial data is protected by enterprise-grade security
            </p>
          </div>
        </Reveal>

        {/* Security Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {trustContent.securityStats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 100}>
              <GlassPanel className="text-center">
                <div className="text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </GlassPanel>
            </Reveal>
          ))}
        </div>

        {/* Encryption Highlights */}
        <Reveal delay={300}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {trustContent.encryptionHighlights.map((highlight, index) => (
              <GlassPanel key={highlight} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-card-foreground">{highlight}</p>
                </div>
              </GlassPanel>
            ))}
          </div>
        </Reveal>

        {/* Partner Logos */}
        <Reveal delay={400}>
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-center mb-8">Trusted by Leading Organizations</h3>
            <div className="glass-panel rounded-lg p-8">
              <img 
                src="/assets/generated/partner-logos-set.dim_1200x240.png" 
                alt="Partner Logos" 
                className="w-full h-auto opacity-70 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>
        </Reveal>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trustContent.testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={500 + index * 100}>
              <GlassPanel className="h-full">
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-card-foreground italic">"{testimonial.quote}"</p>
              </GlassPanel>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
