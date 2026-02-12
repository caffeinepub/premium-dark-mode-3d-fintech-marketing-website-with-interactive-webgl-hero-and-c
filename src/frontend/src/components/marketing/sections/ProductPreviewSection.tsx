import { Suspense, lazy } from 'react';
import { Reveal } from '../ui/Reveal';

const ProductPreviewScene = lazy(() => import('../three/ProductPreviewScene.lazy'));

export function ProductPreviewSection() {
  return (
    <section id="product" className="py-24 relative">
      <div className="container mx-auto px-4">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Experience the <span className="text-gradient">Platform</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our intuitive interface designed for modern finance
            </p>
          </div>
        </Reveal>

        <div className="max-w-6xl mx-auto h-[600px] relative">
          <Suspense fallback={
            <div className="w-full h-full glass-panel rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">Loading preview...</p>
              </div>
            </div>
          }>
            <ProductPreviewScene />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
