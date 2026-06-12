import { Quote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function TestimonialsSection() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section
      id="testimonials"
      ref={ref}
      className="py-16 md:py-24 bg-background"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-sm uppercase tracking-wider text-primary font-medium">
            {siteContent.testimonials.overline}
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-text mt-3">
            {siteContent.testimonials.heading}
          </h2>
          <p className="text-lg text-text-muted mt-4 max-w-2xl mx-auto">
            {siteContent.testimonials.subtext}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteContent.testimonials.stories.map((story, index) => (
            <div
              key={index}
              className={`bg-surface rounded-2xl p-8 border border-border hover:shadow-lg transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <Quote className="text-accent/30 mb-4" size={32} />
              <p className="text-base text-text leading-relaxed mb-6 italic">
                "{story.quote}"
              </p>
              <div className="border-t border-border pt-4">
                <div className="font-display font-semibold text-text">
                  {story.name}
                </div>
                <div className="text-sm text-text-muted mt-1">
                  {story.location}
                </div>
                <div className="inline-block mt-3 px-3 py-1 bg-success/10 text-success text-xs font-medium rounded-full">
                  {story.result}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
