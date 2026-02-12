import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ButtonHTMLAttributes, forwardRef } from 'react';

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'cyan' | 'purple';
  children: React.ReactNode;
}

export const NeonButton = forwardRef<HTMLButtonElement, NeonButtonProps>(
  ({ variant = 'cyan', className, children, ...props }, ref) => {
    return (
      <Button
        ref={ref}
        className={cn(
          'font-semibold transition-all duration-300',
          variant === 'cyan' && 'bg-primary hover:bg-primary/90 text-primary-foreground neon-glow',
          variant === 'purple' && 'bg-accent hover:bg-accent/90 text-accent-foreground neon-glow-purple',
          className
        )}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

NeonButton.displayName = 'NeonButton';
