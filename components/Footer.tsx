import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-semibold text-white mb-4">
              Laurel Oaks Dental Care
            </h3>
            <p className="text-slate-400 leading-relaxed max-w-md mb-6">
              Comprehensive, compassionate dental care for the whole family, delivered by experienced professionals in a comfortable, modern setting.
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="#services" 
                  className="text-slate-400 hover:text-primary-500 transition-colors duration-200"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link 
                  href="#about" 
                  className="text-slate-400 hover:text-primary-500 transition-colors duration-200"
                >
                  About
                </Link>
              </li>
              <li>
                <Link 
                  href="#contact" 
                  className="text-slate-400 hover:text-primary-500 transition-colors duration-200"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href="tel:+12818660822"
                  className="flex items-start gap-3 text-slate-400 hover:text-primary-500 transition-colors duration-200 group"
                >
                  <Phone className="w-5 h-5 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-200" />
                  <span>+1 281-866-0822</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://maps.google.com/?q=2200+Spears+Rd+220+Houston+TX+77067"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-slate-400 hover:text-primary-500 transition-colors duration-200 group"
                >
                  <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-200" />
                  <span>2200 Spears Rd #220, Houston, TX 77067, USA</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-800">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500">
              © {currentYear} Laurel Oaks Dental Care. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link 
                href="#privacy" 
                className="text-sm text-slate-500 hover:text-slate-300 transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link 
                href="#terms" 
                className="text-sm text-slate-500 hover:text-slate-300 transition-colors duration-200"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}