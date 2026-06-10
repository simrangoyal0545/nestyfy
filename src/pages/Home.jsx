import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Compass, ShieldCheck, Heart } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import PropertyCard from '../components/PropertyCard';
import TestimonialCard from '../components/TestimonialCard';
import FeatureCard from '../components/FeatureCard';
import propertiesData from '../data/properties.json';

// Animated Count-Up Stat Component
const AnimatedCounter = ({ target, suffix = '', duration = 1500 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const end = parseInt(target, 10);
    
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [target, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
};

const Home = () => {
  const navigate = useNavigate();
  const [featuredProperties, setFeaturedProperties] = useState([]);

  useEffect(() => {
    // Scroll to top on load
    window.scrollTo(0, 0);
    // Get featured properties
    const featured = propertiesData.filter(prop => prop.featured).slice(0, 3);
    setFeaturedProperties(featured);
  }, []);

  const handleSearch = (filters) => {
    const params = new URLSearchParams();
    if (filters.location) params.append('location', filters.location);
    if (filters.type) params.append('type', filters.type);
    if (filters.priceRange) params.append('priceRange', filters.priceRange);
    
    navigate(`/listings?${params.toString()}`);
  };

  const testimonials = [
    {
      id: 1,
      quote: "Nestefy completely changed how we viewed high-end home buying. The visual clarity of their platform and the caliber of properties showcased saved us months of research. Their presentation is unmatched.",
      name: "Marcus & Clara Montgomery",
      role: "Founder",
      company: "Montgomery Tech",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      rating: 5
    },
    {
      id: 2,
      quote: "As an architect, I appreciate space, light, and design integrity. Nestefy curates listings that actually speak to aesthetic excellence rather than just square footage. A premium, seamless portal.",
      name: "Julianne de Beauvoir",
      role: "Lead Architect",
      company: "Atelier Beauvoir",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      rating: 5
    },
    {
      id: 3,
      quote: "Buying commercial offices in Manhattan is usually a labyrinth of paperwork and hidden details. Nestefy presented One Centenary Plaza with beautiful lucidity. A truly exceptional client experience.",
      name: "Arthur Pendelton",
      role: "Managing Director",
      company: "Pendelton Capital",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80",
      rating: 5
    }
  ];

  const features = [
    {
      icon: Compass,
      title: "Prime Curation",
      description: "We don't list everything. We curate only the most architecturally significant and aesthetically elevated properties."
    },
    {
      icon: ShieldCheck,
      title: "Absolute Discretion",
      description: "Our high-net-worth clients benefit from confidential transacting, bespoke search assistance, and off-market matches."
    },
    {
      icon: Award,
      title: "Exquisite Standard",
      description: "Every residence listed must satisfy our strict criteria for materials, positioning, light design, and landscaping quality."
    }
  ];

  return (
    <div className="relative w-full">
      {/* 1. Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-charcoal-950">
        {/* Background Image with Vignette */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
            alt="Luxury Mansion Background"
            className="w-full h-full object-cover opacity-60 transform scale-105"
          />
          <div className="absolute inset-0 hero-vignette" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center text-white flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-xs md:text-sm tracking-[0.25em] uppercase text-gold-300 font-semibold mb-6 block"
          >
            WELCOME TO NESTEFY LUXURY REAL ESTATE
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
            className="font-serif text-4xl sm:text-5xl md:text-7xl font-light tracking-wide leading-tight max-w-4xl mb-8"
          >
            Find a Place You'll <br />
            <span className="italic text-gold-250 font-normal">Love to Call Home</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-white/80 max-w-lg text-sm sm:text-base mb-12 tracking-wide font-light"
          >
            Discover handpicked, award-winning residential and commercial estates across premier global destinations.
          </motion.p>

          {/* Search Bar Container */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45 }}
            className="w-full max-w-4xl"
          >
            <SearchBar onSearch={handleSearch} />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 text-[10px] tracking-widest uppercase z-10">
          <span>Scroll to Discover</span>
          <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-4 bg-gold-400 animate-bounce" />
          </div>
        </div>
      </section>

      {/* 2. Statistics Section */}
      <section className="bg-beige-100 dark:bg-charcoal-900 border-y border-beige-200/60 dark:border-charcoal-800/50 py-16 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div>
            <div className="font-serif text-4xl md:text-5xl font-light text-gold-600 dark:text-gold-450 mb-2">
              <AnimatedCounter target="1450" suffix="+" />
            </div>
            <p className="text-xs tracking-widest uppercase text-charcoal-500 dark:text-charcoal-400 font-medium">
              Properties Listed
            </p>
          </div>
          <div>
            <div className="font-serif text-4xl md:text-5xl font-light text-gold-600 dark:text-gold-450 mb-2">
              <AnimatedCounter target="24" suffix="+" />
            </div>
            <p className="text-xs tracking-widest uppercase text-charcoal-500 dark:text-charcoal-400 font-medium">
              Global Cities
            </p>
          </div>
          <div>
            <div className="font-serif text-4xl md:text-5xl font-light text-gold-600 dark:text-gold-450 mb-2">
              <AnimatedCounter target="99" suffix="%" />
            </div>
            <p className="text-xs tracking-widest uppercase text-charcoal-500 dark:text-charcoal-400 font-medium">
              Happy Customers
            </p>
          </div>
        </div>
      </section>

      {/* 3. Featured Properties Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12 text-center">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 text-left">
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-gold-600 dark:text-gold-400 font-semibold mb-3 block">
              OUR LUXURY COLLECTION
            </span>
            <h2 className="text-3xl md:text-5xl font-light text-charcoal-900 dark:text-white leading-tight">
              Featured <span className="italic font-normal">Masterpieces</span>
            </h2>
          </div>
          <button
            onClick={() => navigate('/listings')}
            className="mt-6 md:mt-0 text-xs tracking-widest uppercase font-semibold text-charcoal-900 dark:text-white pb-1.5 border-b-2 border-gold-400 hover:text-gold-600 dark:hover:text-gold-300 transition-colors"
          >
            View All Listings
          </button>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* 4. Why Choose Nestefy Section */}
      <section id="about" className="bg-white dark:bg-charcoal-950 py-24 transition-colors duration-300 border-t border-beige-200/50 dark:border-charcoal-900/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Text block */}
          <div className="lg:col-span-5 text-left">
            <span className="text-xs tracking-[0.2em] uppercase text-gold-600 dark:text-gold-400 font-semibold mb-3.5 block">
              THE NESTEFY DIFFERENCE
            </span>
            <h2 className="text-3xl md:text-5xl font-light text-charcoal-900 dark:text-white leading-tight mb-8">
              Curation & Discretion in <span className="italic font-normal">Perfect Harmony</span>
            </h2>
            <p className="text-charcoal-500 dark:text-charcoal-400 text-sm leading-relaxed mb-8">
              We understand that buying high-end real estate is more than a financial transaction — it is the acquisition of an artistic statement and a sanctuary. Nestefy provides an elevated gateway where technology meets bespoke architectural advisory.
            </p>
            <div className="p-6 border-l-2 border-gold-400 bg-beige-50/50 dark:bg-charcoal-900 rounded-r-xl">
              <p className="font-serif italic text-charcoal-700 dark:text-charcoal-350 text-sm">
                "Real estate is not about houses. It is about how you want to live your life and the aesthetics you choose to frame it."
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <FeatureCard
                key={idx}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
            
            {/* Custom 4th Feature Block */}
            <div className="group bg-beige-100 dark:bg-charcoal-900/40 p-8 rounded-2xl border border-gold-200/40 dark:border-charcoal-800/30 flex flex-col justify-between items-start text-left">
              <div className="w-12 h-12 rounded-xl bg-gold-400 text-charcoal-950 flex items-center justify-center font-bold text-lg mb-6">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-charcoal-900 dark:text-white mb-2">
                Curated Just For You
              </h3>
              <p className="text-charcoal-500 dark:text-charcoal-400 text-sm mb-4">
                Looking for something rare or specific? Talk to our private concierge team.
              </p>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-xs font-bold tracking-wider uppercase text-gold-600 dark:text-gold-400 hover:text-gold-800 dark:hover:text-gold-200"
              >
                Inquire Now &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Testimonials Section */}
      <section className="bg-beige-50 dark:bg-charcoal-900/60 py-24 border-t border-beige-200/50 dark:border-charcoal-900/50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <span className="text-xs tracking-[0.2em] uppercase text-gold-600 dark:text-gold-400 font-semibold mb-3.5 block">
            CLIENT TESTIMONIALS
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-charcoal-900 dark:text-white mb-16">
            Reflections of <span className="italic font-normal">Satisfaction</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact Inquiries Call to Action */}
      <section id="contact" className="py-24 max-w-7xl mx-auto px-6 md:px-12 text-center">
        <div className="glass rounded-3xl border border-beige-200/60 dark:border-charcoal-800/40 p-12 md:p-20 relative overflow-hidden flex flex-col items-center">
          {/* Subtle design element */}
          <div className="absolute -top-24 -left-24 w-60 h-60 bg-gold-200/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-gold-200/20 rounded-full blur-3xl pointer-events-none" />

          <span className="text-xs tracking-[0.2em] uppercase text-gold-600 dark:text-gold-400 font-semibold mb-4 relative z-10">
            PRIVATE CLIENT INQUIRIES
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-charcoal-900 dark:text-white mb-6 max-w-2xl relative z-10 leading-tight">
            Ready to Begin Your <span className="italic font-normal">Architectural Journey</span>?
          </h2>
          <p className="text-charcoal-550 dark:text-charcoal-400 max-w-md text-sm md:text-base mb-10 relative z-10">
            Speak with one of our global advisors today. We provide private tours, confidential consulting, and tailormade portfolio management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 relative z-10">
            <button
              onClick={() => navigate('/listings')}
              className="px-8 py-3.5 rounded-full bg-gold-500 hover:bg-gold-600 text-white dark:bg-gold-400 dark:text-charcoal-950 dark:hover:bg-gold-300 font-semibold transition-all duration-300 shadow-md shadow-gold-500/10 cursor-pointer"
            >
              Browse Listings
            </button>
            <a
              href="mailto:concierge@nestefy.com"
              className="px-8 py-3.5 rounded-full border border-charcoal-350 dark:border-charcoal-700 hover:bg-charcoal-900 hover:text-white dark:hover:bg-white dark:hover:text-charcoal-950 text-charcoal-800 dark:text-charcoal-200 font-semibold transition-all duration-300"
            >
              Contact Concierge
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
