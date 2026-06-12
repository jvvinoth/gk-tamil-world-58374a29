import { BookOpen, Calculator, Users, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  Calculator,
  Users,
};

export default function AboutSection() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section
      id="about"
      ref={ref}
      className="py-16 md:py-24 bg-secondary"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className={`mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-sm uppercase tracking-wider text-primary font-medium">
            {siteContent.about.overline}
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-text mt-3 max-w-3xl">
            {siteContent.about.heading}
          </h2>
        </div>

        {/* Story */}
        <div className={`space-y-6 mb-16 max-w-4xl transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {siteContent.about.description.map((paragraph, index) => (
            <p key={index} className="text-lg text-text-muted leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteContent.about.principles.map((principle, index) => {
            const Icon = iconMap[principle.icon];
            return (
              <div
                key={index}
                className={`bg-surface rounded-2xl p-8 border border-border transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
                  <Icon size={24} />
                </div>
                <h3 className="font-display text-xl font-semibold text-text mb-3">
                  {principle.title}
                </h3>
                <p className="text-base text-text-muted leading-relaxed">
                  {principle.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
