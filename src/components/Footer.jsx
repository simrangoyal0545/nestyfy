import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Camera, Send, Briefcase, Globe, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-beige-200 dark:bg-charcoal-900 dark:border-charcoal-800 transition-colors duration-300">
      {/* Top Newsletter Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-beige-200 dark:border-charcoal-800">
        <div className="lg:col-span-6">
          <h3 className="font-serif text-2xl md:text-3xl font-medium mb-2 text-charcoal-900 dark:text-white">
            Subscribe to Our Collection
          </h3>
          <p className="text-charcoal-500 dark:text-charcoal-400 max-w-md">
            Receive exclusive early access listings, market insights, and editorial design trends.
          </p>
        </div>
        <div className="lg:col-span-6 w-full">
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-400 w-5 h-5" />
              <input
                type="email"
                placeholder="Enter your email address"
                required
                className="w-full pl-12 pr-4 py-3.5 rounded-full border border-beige-300 dark:border-charcoal-700 bg-beige-50/50 dark:bg-charcoal-950 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 dark:text-white transition-all text-sm"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-3.5 rounded-full bg-charcoal-900 text-white dark:bg-gold-400 dark:text-charcoal-950 font-medium hover:bg-gold-500 dark:hover:bg-gold-300 transition-all duration-300 text-sm whitespace-nowrap"
            >
              Join Nestefy
            </button>
          </form>
        </div>
      </div>

      {/* Main Links Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-8">
        {/* Brand */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <span className="font-serif text-2xl font-semibold tracking-wider text-charcoal-900 dark:text-white">
            NESTEFY<span className="text-gold-400">.</span>
          </span>
          <p className="text-charcoal-500 dark:text-charcoal-400 text-sm leading-relaxed max-w-xs">
            Redefining the real estate experience through modern architecture, exquisite aesthetics, and seamless discovery.
          </p>
          {/* Socials */}
          <div className="flex gap-4 mt-2">
            {[
              { icon: <Camera className="w-5 h-5" />, href: '#' },
              { icon: <Send className="w-5 h-5" />, href: '#' },
              { icon: <Briefcase className="w-5 h-5" />, href: '#' },
              { icon: <Globe className="w-5 h-5" />, href: '#' },
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                className="w-9 h-9 rounded-full bg-beige-100 dark:bg-charcoal-800 flex items-center justify-center text-charcoal-600 dark:text-charcoal-300 hover:bg-gold-500 hover:text-white dark:hover:bg-gold-400 dark:hover:text-charcoal-950 transition-all duration-300"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <div className="lg:col-span-2 lg:col-start-6 flex flex-col gap-4">
          <h4 className="text-xs font-semibold tracking-widest uppercase text-charcoal-850 dark:text-white">
            Explore
          </h4>
          <ul className="flex flex-col gap-3 text-sm text-charcoal-500 dark:text-charcoal-400">
            <li>
              <Link to="/listings" className="hover:text-gold-500 transition-colors">
                All Listings
              </Link>
            </li>
            <li>
              <Link to="/listings?type=Villa" className="hover:text-gold-500 transition-colors">
                Luxury Villas
              </Link>
            </li>
            <li>
              <Link to="/listings?type=Penthouse" className="hover:text-gold-500 transition-colors">
                Sky Penthouses
              </Link>
            </li>
            <li>
              <Link to="/listings?type=Office" className="hover:text-gold-500 transition-colors">
                Commercial
              </Link>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h4 className="text-xs font-semibold tracking-widest uppercase text-charcoal-850 dark:text-white">
            Company
          </h4>
          <ul className="flex flex-col gap-3 text-sm text-charcoal-500 dark:text-charcoal-400">
            <li>
              <a href="#about" className="hover:text-gold-500 transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="#press" className="hover:text-gold-500 transition-colors">
                Pressroom
              </a>
            </li>
            <li>
              <a href="#careers" className="hover:text-gold-500 transition-colors">
                Careers
              </a>
            </li>
            <li>
              <a href="#journal" className="hover:text-gold-500 transition-colors">
                Editorial Journal
              </a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h4 className="text-xs font-semibold tracking-widest uppercase text-charcoal-850 dark:text-white">
            Support
          </h4>
          <ul className="flex flex-col gap-3 text-sm text-charcoal-500 dark:text-charcoal-400">
            <li>
              <a href="#contact" className="hover:text-gold-500 transition-colors">
                Contact Agent
              </a>
            </li>
            <li>
              <a href="#privacy" className="hover:text-gold-500 transition-colors">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#terms" className="hover:text-gold-500 transition-colors">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-gold-500 transition-colors">
                FAQ Help
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row justify-between items-center gap-4 border-t border-beige-200 dark:border-charcoal-800 text-xs text-charcoal-400 dark:text-charcoal-500">
        <div>
          &copy; {currentYear} Nestefy Inc. All rights reserved. Designed for exquisite tastes.
        </div>
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 hover:text-gold-500 transition-colors font-medium tracking-wider uppercase text-[10px]"
        >
          Back to Top <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
