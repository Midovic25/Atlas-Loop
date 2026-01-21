import React, { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Linkedin, Instagram, Twitter } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import logoAtlasloop from '@/assets/logo-atlasloop.jpeg';

const Footer = forwardRef<HTMLElement>((props, ref) => {
  const { t, lang } = useLanguage();

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com/atlasloop', label: 'Facebook' },
    { icon: Linkedin, href: 'https://linkedin.com/company/atlasloop', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://instagram.com/atlasloop', label: 'Instagram' },
    { icon: Twitter, href: 'https://twitter.com/atlasloop', label: 'Twitter' },
  ];

  const quickLinks = [
    { label: t.home, href: '/' },
    { label: t.aboutUs, href: '/about' },
  ];

  return (
    <footer ref={ref} className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white rounded-lg p-2">
                <img
                  src={logoAtlasloop}
                  alt="ATLAS LOOP"
                  className="h-12 w-auto"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold">{t.title}</h3>
                <p className="text-sm text-background/70">{t.subtitle}</p>
              </div>
            </div>
            <p className="text-background/80 mb-6 max-w-md">
              {t.footerDescription}
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">{t.quickLinks}</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-background/80 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4">{t.contactUs}</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Mail className="w-4 h-4 text-primary" />
                </div>
                <a
                  href="mailto:contact@atlasloop.ma"
                  className="text-background/80 hover:text-primary transition-colors"
                >
                  contact@atlasloop.ma
                </a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-primary" />
                </div>
                <a
                  href="tel:+212522123456"
                  className="text-background/80 hover:text-primary transition-colors"
                >
                  +212 522 123 456
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <span className="text-background/80">
                  {lang === 'fr'
                    ? 'Zone Industrielle, Casablanca, Maroc'
                    : 'المنطقة الصناعية، الدار البيضاء، المغرب'}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
            <p className="text-background/60 text-sm">
              © {new Date().getFullYear()} ATLASLOOP. {t.allRightsReserved}
            </p>
            <p className="text-background/60 text-sm">
              {lang === 'fr' ? 'Fait avec ❤️ au Maroc' : 'صنع بـ ❤️ في المغرب'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
