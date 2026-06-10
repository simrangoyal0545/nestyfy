import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Globe, Apple, ArrowRight, Eye, EyeOff } from 'lucide-react';

const SignUp = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Validation states
  const [passwordError, setPasswordError] = useState('');
  const [matchError, setMatchError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Validate passwords
  useEffect(() => {
    if (password && password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
    } else {
      setPasswordError('');
    }

    if (password && confirmPassword && password !== confirmPassword) {
      setMatchError('Passwords do not match');
    } else {
      setMatchError('');
    }
  }, [password, confirmPassword]);

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (passwordError || matchError) return;

    setIsSubmitting(true);
    // Simulate user creation
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Account successfully registered! Welcome to Nestefy.');
      navigate('/login');
    }, 1200);
  };

  return (
    <div className="w-full min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white dark:bg-charcoal-950 transition-colors duration-300">
      {/* 1. Left side: Decorative Image */}
      <div className="hidden lg:block lg:col-span-7 relative h-screen bg-charcoal-950">
        <img
          src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80"
          alt="Luxury Villa Architectural Interior"
          className="w-full h-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-charcoal-950/80 to-transparent" />
        
        {/* Editorial Text Overlay */}
        <div className="absolute bottom-20 left-16 text-left text-white max-w-lg">
          <span className="text-xs tracking-[0.25em] uppercase text-gold-300 font-semibold mb-4 block">
            THE NESTEFY STANDARD
          </span>
          <h3 className="font-serif text-3xl md:text-4xl font-light tracking-wide leading-tight mb-4">
            Unlocking Access To Secret <br />
            <span className="italic font-normal text-gold-200">Architectural Jewels</span>
          </h3>
          <p className="text-white/60 text-xs leading-relaxed max-w-sm">
            Become a registered member of our elite group. Recieve off-market listings, private virtual walkthroughs, and custom alerts.
          </p>
        </div>
      </div>

      {/* 2. Right side: Register Form Panel */}
      <div className="lg:col-span-5 flex flex-col justify-center px-6 sm:px-12 md:px-20 py-24 text-left">
        <div className="max-w-sm w-full mx-auto flex flex-col">
          {/* Logo */}
          <Link to="/" className="mb-8 font-serif text-2xl font-semibold tracking-wider text-charcoal-900 dark:text-white">
            NESTEFY<span className="text-gold-400">.</span>
          </Link>

          {/* Heading */}
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-charcoal-900 dark:text-white mb-2 leading-tight">
            Create Advisor Account
          </h2>
          <p className="text-xs text-charcoal-500 dark:text-charcoal-400 mb-6">
            Join the elite club of home discoverers and listing advisors.
          </p>

          {/* Form */}
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] tracking-widest uppercase font-bold text-charcoal-450 dark:text-charcoal-500 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-400 w-4 h-4" />
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-beige-200 dark:border-charcoal-800 bg-beige-50/50 dark:bg-charcoal-900 text-xs focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] tracking-widest uppercase font-bold text-charcoal-450 dark:text-charcoal-500 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-400 w-4 h-4" />
                <input
                  type="email"
                  required
                  placeholder="e.g. address@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-beige-200 dark:border-charcoal-800 bg-beige-50/50 dark:bg-charcoal-900 text-xs focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 dark:text-white"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-[10px] tracking-widest uppercase font-bold text-charcoal-450 dark:text-charcoal-500">
                  Choose Password
                </label>
                {passwordError && (
                  <span className="text-[9px] font-semibold text-red-500">{passwordError}</span>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-400 w-4 h-4" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full pl-10 pr-10 py-2.5 rounded-xl border bg-beige-50/50 dark:bg-charcoal-900 text-xs focus:outline-none focus:ring-1 dark:text-white ${
                    passwordError
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                      : 'border-beige-200 dark:border-charcoal-800 focus:border-gold-500 focus:ring-gold-500'
                  }`}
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

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-[10px] tracking-widest uppercase font-bold text-charcoal-450 dark:text-charcoal-500">
                  Confirm Password
                </label>
                {matchError && (
                  <span className="text-[9px] font-semibold text-red-500">{matchError}</span>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-400 w-4 h-4" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-beige-50/50 dark:bg-charcoal-900 text-xs focus:outline-none focus:ring-1 dark:text-white ${
                    matchError
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                      : 'border-beige-200 dark:border-charcoal-800 focus:border-gold-500 focus:ring-gold-500'
                  }`}
                />
              </div>
            </div>

            {/* Terms check */}
            <div className="flex items-start gap-2.5 py-1">
              <input
                type="checkbox"
                required
                id="terms"
                className="accent-gold-500 rounded border-beige-300 dark:border-charcoal-800 cursor-pointer mt-0.5"
              />
              <label htmlFor="terms" className="text-[10px] text-charcoal-500 dark:text-charcoal-400 cursor-pointer font-medium leading-relaxed">
                I authorize Nestefy to manage my credentials and agree to the{' '}
                <a href="#terms" onClick={(e) => e.preventDefault()} className="text-gold-600 dark:text-gold-450 hover:underline">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#privacy" onClick={(e) => e.preventDefault()} className="text-gold-600 dark:text-gold-450 hover:underline">
                  Privacy Policy
                </a>.
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || passwordError !== '' || matchError !== ''}
              className="w-full h-11 bg-gold-500 hover:bg-gold-600 disabled:bg-gold-300 text-white dark:bg-gold-400 dark:text-charcoal-950 dark:hover:bg-gold-300 font-semibold rounded-xl flex items-center justify-center gap-2 text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer shadow-md shadow-gold-500/10"
            >
              <span>{isSubmitting ? 'Creating Account...' : 'Register'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-5">
            <div className="flex-grow h-[1px] bg-beige-200 dark:bg-charcoal-800" />
            <span className="text-[9px] uppercase tracking-widest text-charcoal-400">Or Register with</span>
            <div className="flex-grow h-[1px] bg-beige-200 dark:bg-charcoal-800" />
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={() => navigate('/')}
              className="py-2 rounded-xl border border-beige-200 dark:border-charcoal-800 flex items-center justify-center gap-2 text-xs text-charcoal-700 dark:text-charcoal-250 hover:bg-beige-50 dark:hover:bg-charcoal-900 transition-all duration-300"
            >
              <Globe className="w-4 h-4 text-red-500" />
              <span>Google</span>
            </button>
            <button
              onClick={() => navigate('/')}
              className="py-2 rounded-xl border border-beige-200 dark:border-charcoal-800 flex items-center justify-center gap-2 text-xs text-charcoal-700 dark:text-charcoal-250 hover:bg-beige-50 dark:hover:bg-charcoal-900 transition-all duration-300"
            >
              <Apple className="w-4 h-4" />
              <span>Apple</span>
            </button>
          </div>

          {/* Login Link */}
          <p className="text-xs text-charcoal-550 dark:text-charcoal-400 text-center">
            Already have an account?{' '}
            <Link to="/login" className="text-gold-600 dark:text-gold-450 hover:underline font-semibold">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
