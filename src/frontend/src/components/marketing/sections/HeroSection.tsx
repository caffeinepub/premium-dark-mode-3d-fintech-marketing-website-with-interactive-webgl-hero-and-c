import { Suspense, lazy } from 'react';
import { ArrowRight, Shield, Zap, Users } from 'lucide-react';
import { NeonButton } from '../ui/NeonButton';
import { scrollToSection } from '../scrollToSection';

const HeroScene = lazy(() => import('../three/HeroScene.lazy'));

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<div className="w-full h-full bg-gradient-radial" />}>
          <HeroScene />
        </Suspense>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            The Future of Digital Finance{' '}
            <span className="text-gradient">Starts Here</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Secure. Instant. Borderless.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <NeonButton 
              variant="cyan" 
              className="text-lg px-8 py-6"
              onClick={() => scrollToSection('#get-started')}
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </NeonButton>
            <NeonButton 
              variant="purple" 
              className="text-lg px-8 py-6"
              onClick={() => scrollToSection('#product')}
            >
              View Demo
            </NeonButton>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <span>Secure</span>
            </div>
            <span className="text-muted-foreground/50">•</span>
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              <span>Fast</span>
            </div>
            <span className="text-muted-foreground/50">•</span>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <span>Trusted by thousands</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
