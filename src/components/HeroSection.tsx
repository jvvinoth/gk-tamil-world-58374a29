import { MessageCircle, Phone, Sprout } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function HeroSection() {
  const handleContactClick = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 pb-16 md:pb-24 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&w=1600&q=80"
          alt="Buffalo dairy farming"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/90 to-primary/85"></div>
        {/* Subtle pattern overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v6h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="lg:col-span-3 animate-fade-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent border border-accent/30 rounded-full px-4 py-1.5 text-sm font-medium">
              <Sprout size={14} />
              {siteContent.hero.badge}
            </div>

            {/* Headline */}
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mt-6 leading-tight tracking-tight">
              {siteContent.hero.headline}
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-white/90 mt-6 max-w-2xl leading-relaxed">
              {siteContent.hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <button
                onClick={handleContactClick}
                className="inline-flex items-center justify-center gap-2 bg-accent text-white rounded-full px-8 py-4 text-lg font-medium hover:scale-105 transition-transform duration-200 shadow-lg"
              >
                <MessageCircle size={20} />
                {siteContent.hero.ctaPrimary}
              </button>
              <a
                href="tel:+919876543210"
                className="inline-flex items-center justify-center gap-2 text-white hover:text-white/80 transition-colors underline decoration-2 underline-offset-4 px-8 py-4 text-lg font-medium"
              >
                <Phone size={20} />
                {siteContent.hero.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Right Column - Credibility Card */}
          <div className="lg:col-span-2 lg:translate-y-12">
            <div className="bg-surface rounded-2xl p-8 shadow-2xl border border-border">
              <div className="space-y-6">
                {siteContent.hero.stats.map((stat, index) => (
                  <div key={index} className="border-l-4 border-primary pl-6">
                    <div className="text-4xl font-bold text-primary font-display">
                      {stat.number}
                    </div>
                    <div className="text-sm text-text-muted mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
