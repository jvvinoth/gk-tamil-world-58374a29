import { TrendingUp, Leaf, Users, Shield, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const iconMap: Record<string, LucideIcon> = {
  TrendingUp,
  Leaf,
  Users,
  Shield,
};

export default function WhyBuffaloSection() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section
      id="why-buffalo"
      ref={ref}
      className="py-16 md:py-24 bg-secondary"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-sm uppercase tracking-wider text-primary font-medium">
            {siteContent.whyBuffalo.overline}
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-text mt-3">
            {siteContent.whyBuffalo.heading}
          </h2>
          <p className="text-lg text-text-muted mt-4 max-w-2xl mx-auto">
            {siteContent.whyBuffalo.subtext}
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {siteContent.whyBuffalo.benefits.map((benefit, index) => {
            const Icon = iconMap[benefit.icon];
            return (
              <div
                key={index}
                className={`bg-surface rounded-2xl p-8 border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Icon className="text-accent" size={32} />
                <div className="text-3xl font-bold text-primary mt-4 font-display">
                  {benefit.stat}
                </div>
                <p className="text-base text-text-muted mt-3 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
