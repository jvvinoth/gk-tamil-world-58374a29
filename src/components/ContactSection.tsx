import { Phone, Mail, MapPin, MessageCircle, CheckCircle2 } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function ContactSection() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section
      id="contact"
      ref={ref}
      className="py-16 md:py-24 bg-primary text-white"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-sm uppercase tracking-wider text-accent font-medium">
            {siteContent.contact.overline}
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mt-3">
            {siteContent.contact.heading}
          </h2>
          <p className="text-lg text-white/90 mt-4 max-w-2xl mx-auto">
            {siteContent.contact.subtext}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className={`transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="space-y-6 mb-8">
              {/* Phone */}
              <a
                href={`tel:${siteContent.contact.phone.replace(/\s/g, '')}`}
                className="flex items-start gap-4 group"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                  <Phone size={20} className="text-accent" />
                </div>
                <div>
                  <div className="font-medium text-white/70 text-sm mb-1">Call Us</div>
                  <div className="text-xl font-semibold group-hover:text-accent transition-colors">
                    {siteContent.contact.phone}
                  </div>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${siteContent.contact.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                  <MessageCircle size={20} className="text-accent" />
                </div>
                <div>
                  <div className="font-medium text-white/70 text-sm mb-1">WhatsApp</div>
                  <div className="text-xl font-semibold group-hover:text-accent transition-colors">
                    {siteContent.contact.whatsapp}
                  </div>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${siteContent.contact.email}`}
                className="flex items-start gap-4 group"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                  <Mail size={20} className="text-accent" />
                </div>
                <div>
                  <div className="font-medium text-white/70 text-sm mb-1">Email</div>
                  <div className="text-xl font-semibold group-hover:text-accent transition-colors break-all">
                    {siteContent.contact.email}
                  </div>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center">
                  <MapPin size={20} className="text-accent" />
                </div>
                <div>
                  <div className="font-medium text-white/70 text-sm mb-1">Location</div>
                  <div className="text-xl font-semibold">
                    {siteContent.contact.address}
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="space-y-3 pt-6 border-t border-white/20">
              {siteContent.contact.benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-white/90">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Card */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="bg-surface rounded-2xl p-8 md:p-10 border border-border">
              <h3 className="font-display text-2xl font-bold text-text mb-4">
                Ready to Start Your Dairy Journey?
              </h3>
              <p className="text-text-muted mb-6 leading-relaxed">
                {siteContent.contact.formNote}
              </p>
              
              <div className="space-y-4">
                <a
                  href={`tel:${siteContent.contact.phone.replace(/\s/g, '')}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-accent text-white rounded-full px-8 py-4 text-lg font-medium hover:scale-105 transition-transform duration-200 shadow-lg"
                >
                  <Phone size={20} />
                  Call Now
                </a>
                
                <a
                  href={`https://wa.me/${siteContent.contact.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary text-white rounded-full px-8 py-4 text-lg font-medium hover:scale-105 transition-transform duration-200 border-2 border-primary"
                >
                  <MessageCircle size={20} />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
