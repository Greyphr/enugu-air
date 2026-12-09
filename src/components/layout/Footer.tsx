/**
 * Footer Component
 */

'use client';

import Link from 'next/link';
import { Plane, Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

const footerLinks = {
  Company: [
    { name: 'About Us', href: '/about' },
    { name: 'Careers', href: '/careers' },
    { name: 'Press', href: '/press' },
    { name: 'Investors', href: '/investors' },
    { name: 'Sustainability', href: '/sustainability' },
  ],
  Support: [
    { name: 'Help Center', href: '/help' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'FAQs', href: '/faqs' },
    { name: 'Flight Status', href: '/flight-status' },
    { name: 'Baggage Info', href: '/baggage' },
  ],
  Legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms & Conditions', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
    { name: 'Accessibility', href: '/accessibility' },
    { name: 'Modern Slavery Statement', href: '/modern-slavery' },
  ],
  TravelInfo: [
    { name: 'Destinations', href: '/destinations' },
    { name: 'Timetables', href: '/timetables' },
    { name: 'Travel Requirements', href: '/travel-requirements' },
    { name: 'Special Assistance', href: '/special-assistance' },
    { name: 'Frequent Flyer', href: '/frequent-flyer' },
  ],
};

const socialLinks = [
  { name: 'Facebook', href: 'https://facebook.com/enuguair', icon: Facebook },
  { name: 'Twitter', href: 'https://twitter.com/enuguair', icon: Twitter },
  { name: 'Instagram', href: 'https://instagram.com/enuguair', icon: Instagram },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/enugu-air', icon: Linkedin },
];

const contactInfo = [
  { icon: MapPin, text: 'Akanu Ibiam International Airport, Enugu, Nigeria' },
  { icon: Phone, text: '+234 700 ENUGU AIR', href: 'tel:+23470036848247' },
  { icon: Mail, text: 'support@enuguairlines.ng', href: 'mailto:support@enuguairlines.ng' },
];

export function Footer() {
  return (
    <footer className="bg-surface-100 dark:bg-surface-900 border-t border-border" role="contentinfo">
      <div className="container-app py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4" aria-label="Enugu Air Home">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-600">
                <Plane className="h-5 w-5 text-white" aria-hidden="true" />
              </div>
              <span className="font-display font-bold text-xl text-surface-900 dark:text-surface-50">
                Enugu Air
              </span>
            </Link>
            <p className="text-sm text-surface-600 dark:text-surface-400 mb-4">
              Connecting Nigeria and beyond with comfort, reliability and warm hospitality.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-surface-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-surface-900 dark:text-surface-50 mb-4">{category}</h3>
              <ul className="space-y-2" role="list">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-surface-600 hover:text-brand-600 dark:text-surface-400 dark:hover:text-brand-400 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactInfo.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <item.icon className="h-5 w-5 text-brand-600 dark:text-brand-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm text-surface-600 hover:text-brand-600 dark:text-surface-400 dark:hover:text-brand-400 transition-colors"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <p className="text-sm text-surface-600 dark:text-surface-400">{item.text}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-surface-500 dark:text-surface-400">
            © {new Date().getFullYear()} Enugu Air. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-surface-500 dark:text-surface-400">
            <Link href="/privacy" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
              Terms
            </Link>
            <Link href="/cookies" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
              Cookies
            </Link>
            <Link href="/accessibility" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}