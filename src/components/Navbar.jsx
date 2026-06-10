import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Explore', path: '/listings' },
    { name: 'About', path: '/#about' },
    { name: 'Contact', path: '/#contact' },
  ];

  const handleLinkClick = (path) => {
    if (path.startsWith('/#')) {
      const id = path.replace('/#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const isTransparent = location.pathname === '/' && !isScrolled;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isTransparent
          ? 'bg-transparent border-b border-transparent py-6'
          : 'glass-nav py-4 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span
            className={`font-serif text-2xl md:text-3xl font-semibold tracking-wider transition-colors duration-300 ${
              isTransparent ? 'text-white' : 'text-charcoal-900 dark:text-white'
            }`}
          >
            NESTEFY<span className="text-gold-400">.</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <React.Fragment key={link.name}>
              {link.path.startsWith('/#') ? (
                <a
                  href={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.path);
                  }}
                  className={`text-sm tracking-widest uppercase transition-colors duration-300 ${
                    isTransparent
                      ? 'text-white/80 hover:text-white'
                      : 'text-charcoal-600 dark:text-charcoal-300 hover:text-gold-500 dark:hover:text-gold-300'
                  }`}
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  to={link.path}
                  className={`text-sm tracking-widest uppercase transition-colors duration-300 ${
                    location.pathname === link.path
                      ? isTransparent
                        ? 'text-white font-medium border-b border-white pb-1'
                        : 'text-gold-500 dark:text-gold-400 font-medium border-b border-gold-400 pb-1'
                      : isTransparent
                      ? 'text-white/80 hover:text-white'
                      : 'text-charcoal-600 dark:text-charcoal-300 hover:text-gold-500 dark:hover:text-gold-300'
                  }`}
                >
                  {link.name}
                </Link>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-6">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-all duration-300 hover:bg-black/5 dark:hover:bg-white/5 ${
              isTransparent ? 'text-white' : 'text-charcoal-800 dark:text-white'
            }`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <Link
            to="/login"
            className={`text-sm tracking-widest uppercase transition-colors duration-300 ${
              isTransparent
                ? 'text-white/90 hover:text-white'
                : 'text-charcoal-800 dark:text-charcoal-200 hover:text-gold-500'
            }`}
          >
            Login
          </Link>

          <Link
            to="/signup"
            className={`text-sm tracking-widest uppercase px-6 py-2.5 rounded-full transition-all duration-300 ${
              isTransparent
                ? 'bg-white text-charcoal-900 hover:bg-gold-100 hover:scale-105'
                : 'bg-gold-500 text-white hover:bg-gold-600 dark:bg-gold-400 dark:text-charcoal-950 dark:hover:bg-gold-300 hover:scale-105 shadow-md shadow-gold-500/10'
            }`}
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-4">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full ${
              isTransparent ? 'text-white' : 'text-charcoal-800 dark:text-white'
            }`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-md ${
              isTransparent ? 'text-white' : 'text-charcoal-800 dark:text-white'
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 glass shadow-xl border-t border-charcoal-100/10 p-6 flex flex-col gap-6 animate-fade-in">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <React.Fragment key={link.name}>
                {link.path.startsWith('/#') ? (
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.path);
                      setIsOpen(false);
                    }}
                    className="text-base tracking-widest uppercase text-charcoal-800 dark:text-charcoal-200 border-b border-charcoal-100/10 pb-2"
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    to={link.path}
                    className={`text-base tracking-widest uppercase border-b border-charcoal-100/10 pb-2 ${
                      location.pathname === link.path
                        ? 'text-gold-500 dark:text-gold-400 font-semibold'
                        : 'text-charcoal-800 dark:text-charcoal-200'
                    }`}
                  >
                    {link.name}
                  </Link>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="flex flex-col gap-4 mt-2">
            <Link
              to="/login"
              className="text-center text-sm tracking-widest uppercase py-3 border border-charcoal-200 dark:border-charcoal-700 rounded-full text-charcoal-800 dark:text-charcoal-200"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="text-center text-sm tracking-widest uppercase py-3 rounded-full bg-gold-500 text-white dark:bg-gold-400 dark:text-charcoal-950 font-medium"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
