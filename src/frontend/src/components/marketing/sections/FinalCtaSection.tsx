import { useState } from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { NeonButton } from '../ui/NeonButton';
import { Reveal } from '../ui/Reveal';
import { LeadCaptureDialog } from '../lead/LeadCaptureDialog';
import { scrollToSection } from '../scrollToSection';

export function FinalCtaSection() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <section id="get-started" className="py-24 relative">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="max-w-4xl mx-auto text-center glass-panel rounded-2xl p-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Join the next generation of <span className="text-gradient">finance</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Start your journey towards smarter, faster, and more secure financial management today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <NeonButton 
                variant="cyan" 
                className="text-lg px-8 py-6"
                onClick={() => scrollToSection('#hero')}
              >
                Create Free Account
                <ArrowRight className="ml-2 h-5 w-5" />
              </NeonButton>
              <NeonButton 
                variant="purple" 
                className="text-lg px-8 py-6"
                onClick={() => setIsDialogOpen(true)}
              >
                <MessageSquare className="mr-2 h-5 w-5" />
                Talk to Sales
              </NeonButton>
            </div>
          </div>
        </Reveal>
      </div>

      <LeadCaptureDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </section>
  );
}
