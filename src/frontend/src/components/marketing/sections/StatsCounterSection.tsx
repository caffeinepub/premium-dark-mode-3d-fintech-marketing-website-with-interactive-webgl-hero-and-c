import { useInViewOnce } from '@/hooks/useInViewOnce';
import { CountUp } from '../ui/CountUp';
import { statsMetrics } from '../content/stats';

export function StatsCounterSection() {
  const { ref, isInView } = useInViewOnce();

  return (
    <section ref={ref} className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsMetrics.map((metric, index) => (
            <div key={metric.label} className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-gradient mb-2">
                <CountUp 
                  end={metric.value} 
                  suffix={metric.suffix}
                  prefix={metric.prefix}
                  trigger={isInView}
                />
              </div>
              <div className="text-lg text-muted-foreground">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
