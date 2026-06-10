import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Globe, Apple, ArrowRight, Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate auth
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/');
    }, 1000);
  };

  return (
    <div className="w-full min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white dark:bg-charcoal-950 transition-colors duration-300">
      {/* 1. Left side: Form Panel */}
      <div className="lg:col-span-5 flex flex-col justify-center px-6 sm:px-12 md:px-20 py-24 text-left">
        <div className="max-w-sm w-full mx-auto flex flex-col">
          {/* Logo */}
          <Link to="/" className="mb-10 font-serif text-2xl font-semibold tracking-wider text-charcoal-900 dark:text-white">
            NESTEFY<span className="text-gold-400">.</span>
          </Link>

          {/* Heading */}
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-charcoal-900 dark:text-white mb-2 leading-tight">
            Welcome Back
          </h2>
          <p className="text-xs text-charcoal-500 dark:text-charcoal-400 mb-8">
            Access your curated portfolio and private listings directory.
          </p>

          {/* Form */}
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] tracking-widest uppercase font-bold text-charcoal-450 dark:text-charcoal-500 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-400 w-4 h-4" />
                <input
                  type="email"
                  required
                  placeholder="e.g. name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-beige-200 dark:border-charcoal-800 bg-beige-50/50 dark:bg-charcoal-900 text-xs focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 dark:text-white"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-[10px] tracking-widest uppercase font-bold text-charcoal-450 dark:text-charcoal-500">
                  Password
                </label>
                <a
                  href="#forgot"
                  onClick={(e) => { e.preventDefault(); alert("Reset password instructions sent to email."); }}
                  className="text-[10px] font-semibold text-gold-600 dark:text-gold-450 hover:underline"
                >
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-400 w-4 h-4" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-beige-200 dark:border-charcoal-800 bg-beige-50/50 dark:bg-charcoal-900 text-xs focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-gold-500"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2 py-1.5">
              <input
                type="checkbox"
                id="remember"
                className="accent-gold-500 rounded border-beige-300 dark:border-charcoal-800 cursor-pointer"
              />
              <label htmlFor="remember" className="text-[10px] text-charcoal-500 dark:text-charcoal-400 cursor-pointer font-medium">
                Keep me logged in for 30 days
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 bg-gold-500 hover:bg-gold-600 disabled:bg-gold-300 text-white dark:bg-gold-400 dark:text-charcoal-950 dark:hover:bg-gold-300 font-semibold rounded-xl flex items-center justify-center gap-2 text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer shadow-md shadow-gold-500/10"
            >
              <span>{isSubmitting ? 'Authenticating...' : 'Sign In'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-grow h-[1px] bg-beige-200 dark:bg-charcoal-800" />
            <span className="text-[9px] uppercase tracking-widest text-charcoal-400">Or connect with</span>
            <div className="flex-grow h-[1px] bg-beige-200 dark:bg-charcoal-800" />
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => navigate('/')}
              className="py-2.5 rounded-xl border border-beige-200 dark:border-charcoal-800 flex items-center justify-center gap-2 text-xs text-charcoal-700 dark:text-charcoal-250 hover:bg-beige-50 dark:hover:bg-charcoal-900 transition-all duration-300"
            >
              <Globe className="w-4 h-4 text-red-500" />
              <span>Google</span>
            </button>
            <button
              onClick={() => navigate('/')}
              className="py-2.5 rounded-xl border border-beige-200 dark:border-charcoal-800 flex items-center justify-center gap-2 text-xs text-charcoal-700 dark:text-charcoal-250 hover:bg-beige-50 dark:hover:bg-charcoal-900 transition-all duration-300"
            >
              <Apple className="w-4 h-4" />
              <span>Apple</span>
            </button>
          </div>

          {/* Sign Up Link */}
          <p className="text-xs text-charcoal-550 dark:text-charcoal-400 text-center">
            Don't have an account?{' '}
            <Link to="/signup" className="text-gold-600 dark:text-gold-450 hover:underline font-semibold">
              Create free account
            </Link>
          </p>
        </div>
      </div>

      {/* 2. Right side: Decorative Image */}
      <div className="hidden lg:block lg:col-span-7 relative h-screen bg-charcoal-950">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
          alt="Luxury Architecture"
          className="w-full h-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/80 to-transparent" />
        
        {/* Editorial Text Overlay */}
        <div className="absolute bottom-20 left-16 text-left text-white max-w-lg">
          <span className="text-xs tracking-[0.25em] uppercase text-gold-300 font-semibold mb-4 block">
            NESTEFY CONCIERGE DIRECTORY
          </span>
          <h3 className="font-serif text-3xl md:text-4xl font-light tracking-wide leading-tight mb-4">
            Curating Masterpieces For The <br />
            <span className="italic font-normal text-gold-200">Aesthetic Connoisseur</span>
          </h3>
          <p className="text-white/60 text-xs leading-relaxed max-w-sm">
            Access customized dashboard listings, set private notifications for specific neighborhoods, and coordinate off-market bids.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
