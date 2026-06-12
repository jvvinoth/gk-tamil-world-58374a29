import { Phone, Mail, MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Footer() {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-text text-white/80 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <h3 className="font-display text-2xl font-bold text-white mb-4">
              {siteContent.header.logo}
            </h3>
            <p className="text-white/70 leading-relaxed">
              {siteContent.footer.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {siteContent.footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${siteContent.footer.contact.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 hover:text-accent transition-colors"
                >
                  <Phone size={16} />
                  {siteContent.footer.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteContent.footer.contact.email}`}
                  className="flex items-center gap-2 hover:text-accent transition-colors break-all"
                >
                  <Mail size={16} />
                  {siteContent.footer.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="flex-shrink-0 mt-1" />
                <span>{siteContent.footer.contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8 text-center text-sm text-white/60">
          {siteContent.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
