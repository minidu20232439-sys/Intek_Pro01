'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-navy/60 border-t border-cyan-primary/20 backdrop-blur-md mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="heading-futuristic text-xl text-gradient mb-4">INTEK</h3>
            <p className="text-white-soft/70 text-sm">
              Futuristic design and printing solutions for the modern era.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="heading-futuristic text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Shop', 'Customize', 'Templates', 'Contact'].map((link) => (
                <li key={link}>
                  <Link href={`/${link.toLowerCase()}`} className="text-white-soft/70 hover:text-cyan-primary text-sm transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="heading-futuristic text-sm mb-4">Support</h4>
            <ul className="space-y-2">
              {['FAQ', 'Help Center', 'Terms of Service', 'Privacy Policy'].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-white-soft/70 hover:text-cyan-primary text-sm transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="heading-futuristic text-sm mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-white-soft/70 text-sm">
                <Mail size={16} className="text-cyan-primary" />
                <span>contact@intek.lk</span>
              </li>
              <li className="flex items-center gap-2 text-white-soft/70 text-sm">
                <Phone size={16} className="text-cyan-primary" />
                <span>+94 70 123 4567</span>
              </li>
              <li className="flex items-center gap-2 text-white-soft/70 text-sm">
                <MapPin size={16} className="text-cyan-primary" />
                <span>Colombo, Sri Lanka</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social & Bottom */}
        <div className="border-t border-cyan-primary/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex gap-4 mb-4 md:mb-0">
              {[Facebook, Instagram, Linkedin].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="text-cyan-primary hover:text-blue-neon transition-colors p-2 rounded-lg hover:bg-cyan-primary/10"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
            <p className="text-white-soft/50 text-sm">
              &copy; {currentYear} Intek Lankan Solution. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
