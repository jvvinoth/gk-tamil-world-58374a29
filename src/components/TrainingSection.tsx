import { Sprout, Home, Wheat, Heart, Milk, TrendingUp, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const iconMap: Record<string, LucideIcon> = {
  Sprout,
  Home,
  Wheat,
  Heart,
  Milk,
  TrendingUp,
};

export default function TrainingSection() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section
      id="training"
      ref={ref}
      className="py-16 md:py-24 bg-background"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-sm uppercase tracking-wider text-primary font-medium">
            {siteContent.training.overline}
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-text mt-3">
            {siteContent.training.heading}
          </h2>
          <p className="text-lg text-text-muted mt-4 max-w-3xl mx-auto">
            {siteContent.training.subtext}
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {siteContent.training.modules.map((module, index) => {
            const Icon = iconMap[module.icon];
            return (
              <div
                key={index}
                className={`transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="mb-4">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent/10 text-accent">
                    <Icon size={28} />
                  </div>
                </div>
                <h3 className="font-display text-2xl font-semibold text-text mb-3">
                  {module.title}
                </h3>
                <p className="text-base text-text-muted leading-relaxed">
                  {module.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
