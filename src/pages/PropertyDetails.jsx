import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Maximize, Calendar, DollarSign, Send, ArrowLeft, CheckCircle2 } from 'lucide-react';
import propertiesData from '../data/properties.json';
import PropertyCard from '../components/PropertyCard';

const PropertyDetails = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  
  // Inquiry Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Find the property
    const foundProperty = propertiesData.find((p) => p.id === id);
    if (foundProperty) {
      setProperty(foundProperty);
      setActiveImage(foundProperty.images[0]);
      setMessage(`Hello, I am interested in inquiring about ${foundProperty.name} at ${foundProperty.location.address}. Please send me additional details.`);
    }
  }, [id]);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      setFormSubmitted(true);
      setName('');
      setEmail('');
    }, 1200);
  };

  // Find similar properties (same type, excluding current one)
  const similarProperties = useMemo(() => {
    if (!property) return [];
    return propertiesData
      .filter((p) => p.type === property.type && p.id !== property.id)
      .slice(0, 3);
  }, [property]);

  if (!property) {
    return (
      <div className="w-full min-h-screen pt-32 pb-24 flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-serif text-2xl mb-4 text-charcoal-900 dark:text-white">Property Not Found</h2>
          <Link to="/listings" className="text-gold-500 hover:underline flex items-center justify-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to Listings
          </Link>
        </div>
      </div>
    );
  }

  // Format currency helper
  const formatPrice = (num) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="w-full pt-28 pb-24">
      {/* 1. Details Header Area */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-8">
        <Link
          to="/listings"
          className="inline-flex items-center gap-2 text-xs tracking-wider uppercase font-semibold text-charcoal-500 hover:text-gold-500 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to listings
        </Link>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 text-left">
          <div>
            <div className="flex items-center gap-2 text-xs text-charcoal-400 dark:text-charcoal-505 mb-2.5">
              <span className="font-bold tracking-widest uppercase bg-gold-100 dark:bg-charcoal-800 text-gold-600 dark:text-gold-400 px-3 py-1 rounded">
                {property.type}
              </span>
              <span>&bull;</span>
              <span>{property.location.neighborhood}, {property.location.city}</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl md:text-5xl font-light tracking-wide text-charcoal-900 dark:text-white leading-tight">
              {property.name}
            </h1>
            <p className="text-charcoal-500 dark:text-charcoal-400 text-xs md:text-sm mt-2 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-gold-500" />
              {property.location.address}, {property.location.city}
            </p>
          </div>
          <div className="text-left md:text-right mt-4 md:mt-0">
            <span className="text-[10px] tracking-widest uppercase text-charcoal-450 dark:text-charcoal-500 block mb-1">
              Asking Price
            </span>
            <div className="font-serif text-3xl md:text-4xl font-bold text-gold-600 dark:text-gold-400">
              {formatPrice(property.price)}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Image Gallery Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Main Large Image */}
          <div className="lg:col-span-9 aspect-[16/10] bg-beige-100 dark:bg-charcoal-950 rounded-2xl overflow-hidden border border-beige-200/50 dark:border-charcoal-800/40 relative">
            <img
              src={activeImage}
              alt={property.name}
              className="w-full h-full object-cover transition-all duration-700"
            />
          </div>

          {/* Vertical Thumbnails Grid */}
          <div className="lg:col-span-3 grid grid-cols-4 lg:grid-cols-1 gap-3 h-full">
            {property.images.map((imgUrl, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(imgUrl)}
                className={`aspect-[4/3] rounded-xl overflow-hidden border-2 bg-beige-100 dark:bg-charcoal-950 transition-all ${
                  activeImage === imgUrl
                    ? 'border-gold-500 scale-[0.98]'
                    : 'border-transparent hover:opacity-85'
                }`}
              >
                <img src={imgUrl} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Specs and Details Body */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
        
        {/* Left Side: Specs, Description, Amenities */}
        <div className="lg:col-span-8 flex flex-col">
          
          {/* Specification Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-white dark:bg-charcoal-900 border border-beige-200/50 dark:border-charcoal-800/40 rounded-2xl mb-10">
            {property.beds > 0 && (
              <div className="flex flex-col items-center justify-center p-4 border-r border-beige-200/50 dark:border-charcoal-800/40">
                <Bed className="w-6 h-6 text-gold-500 mb-2" />
                <span className="text-xs text-charcoal-450 dark:text-charcoal-500 uppercase tracking-widest font-semibold">Bedrooms</span>
                <span className="font-serif text-lg font-bold text-charcoal-900 dark:text-white mt-1">{property.beds}</span>
              </div>
            )}
            
            <div className="flex flex-col items-center justify-center p-4 border-r border-beige-200/50 dark:border-charcoal-800/40">
              <Bath className="w-6 h-6 text-gold-500 mb-2" />
              <span className="text-xs text-charcoal-450 dark:text-charcoal-500 uppercase tracking-widest font-semibold">Bathrooms</span>
              <span className="font-serif text-lg font-bold text-charcoal-900 dark:text-white mt-1">{property.baths}</span>
            </div>

            <div className="flex flex-col items-center justify-center p-4 border-r border-beige-200/50 dark:border-charcoal-800/40">
              <Maximize className="w-6 h-6 text-gold-500 mb-2" />
              <span className="text-xs text-charcoal-450 dark:text-charcoal-500 uppercase tracking-widest font-semibold">Est. Sqft</span>
              <span className="font-serif text-lg font-bold text-charcoal-900 dark:text-white mt-1">{property.sqft.toLocaleString()}</span>
            </div>

            <div className="flex flex-col items-center justify-center p-4">
              <Calendar className="w-6 h-6 text-gold-500 mb-2" />
              <span className="text-xs text-charcoal-450 dark:text-charcoal-500 uppercase tracking-widest font-semibold">Year Built</span>
              <span className="font-serif text-lg font-bold text-charcoal-900 dark:text-white mt-1">{property.yearBuilt}</span>
            </div>
          </div>

          {/* Description Section */}
          <div className="mb-10">
            <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal-900 dark:text-white mb-4 pb-2 border-b border-beige-200/50 dark:border-charcoal-800/40">
              The Property Story
            </h3>
            <p className="text-charcoal-600 dark:text-charcoal-400 text-sm leading-relaxed whitespace-pre-line">
              {property.description}
            </p>
          </div>

          {/* Technical Specs Details */}
          <div className="mb-10 p-6 bg-beige-100/50 dark:bg-charcoal-900/40 border border-beige-200/40 dark:border-charcoal-800/30 rounded-2xl">
            <h4 className="font-serif text-base font-semibold text-charcoal-900 dark:text-white mb-4">
              Specifications Sheet
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 text-xs">
              <div className="flex justify-between py-1 border-b border-beige-200/50 dark:border-charcoal-800/40">
                <span className="text-charcoal-450 dark:text-charcoal-500">Property Identifier</span>
                <span className="font-medium text-charcoal-900 dark:text-white">{property.id}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-beige-200/50 dark:border-charcoal-800/40">
                <span className="text-charcoal-450 dark:text-charcoal-500">Price per Square Foot</span>
                <span className="font-medium text-charcoal-900 dark:text-white">${property.pricePerSqft.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-beige-200/50 dark:border-charcoal-800/40">
                <span className="text-charcoal-450 dark:text-charcoal-500">City Jurisdiction</span>
                <span className="font-medium text-charcoal-900 dark:text-white">{property.location.city}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-beige-200/50 dark:border-charcoal-800/40">
                <span className="text-charcoal-450 dark:text-charcoal-500">Neighborhood Locale</span>
                <span className="font-medium text-charcoal-900 dark:text-white">{property.location.neighborhood}</span>
              </div>
            </div>
          </div>

          {/* Amenities Grid */}
          <div className="mb-10">
            <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal-900 dark:text-white mb-5 pb-2 border-b border-beige-200/50 dark:border-charcoal-800/40">
              Curated Amenities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {property.amenities.map((amenity, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-white dark:bg-charcoal-900 p-4 rounded-xl border border-beige-200/40 dark:border-charcoal-800/30">
                  <CheckCircle2 className="w-5 h-5 text-gold-500 flex-shrink-0" />
                  <span className="text-xs font-medium text-charcoal-800 dark:text-charcoal-300">{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Agent Card & Contact Form */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Agent Information Card */}
          <div className="bg-white dark:bg-charcoal-900 border border-beige-200/50 dark:border-charcoal-800/40 p-6 rounded-2xl text-center shadow-sm">
            <img
              src={property.agent.photo}
              alt={property.agent.name}
              className="w-24 h-24 rounded-full object-cover border border-gold-450/40 mx-auto mb-4"
              loading="lazy"
            />
            <span className="text-[10px] tracking-widest uppercase font-bold text-gold-600 dark:text-gold-400 block mb-1">
              LISTING ADVISOR
            </span>
            <h4 className="font-serif text-lg font-semibold text-charcoal-900 dark:text-white mb-1">
              {property.agent.name}
            </h4>
            <p className="text-xs text-charcoal-450 dark:text-charcoal-500 mb-4">
              Nestefy Luxury Advisory &bull; {property.agent.experience} Exp
            </p>

            <div className="space-y-2.5 text-xs border-t border-beige-200/50 dark:border-charcoal-800/40 pt-4 text-left">
              <div className="flex justify-between">
                <span className="text-charcoal-450 dark:text-charcoal-500">Phone:</span>
                <a href={`tel:${property.agent.phone}`} className="font-medium text-charcoal-800 dark:text-white hover:text-gold-500 transition-colors">
                  {property.agent.phone}
                </a>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-450 dark:text-charcoal-500">Email:</span>
                <a href={`mailto:${property.agent.email}`} className="font-medium text-charcoal-800 dark:text-white hover:text-gold-500 transition-colors">
                  {property.agent.email}
                </a>
              </div>
            </div>
          </div>

          {/* Contact / Inquire Form */}
          <div className="bg-white dark:bg-charcoal-900 border border-beige-200/50 dark:border-charcoal-800/40 p-6 rounded-2xl shadow-sm">
            <h4 className="font-serif text-base font-semibold text-charcoal-900 dark:text-white mb-4">
              Schedule a Private Tour
            </h4>

            {formSubmitted ? (
              <div className="py-8 text-center flex flex-col items-center justify-center bg-gold-50/50 dark:bg-charcoal-950 border border-gold-200/40 dark:border-charcoal-800 rounded-xl animate-fade-in">
                <CheckCircle2 className="w-10 h-10 text-gold-500 mb-3" />
                <h5 className="font-serif text-sm font-semibold text-charcoal-900 dark:text-white mb-1">
                  Inquiry Transmitted
                </h5>
                <p className="text-xs text-charcoal-500 dark:text-charcoal-400 px-4 leading-relaxed">
                  Your request has been forwarded to {property.agent.name}. An advisor will reach out to you within 2 hours.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-4 text-xs font-semibold text-gold-600 dark:text-gold-450 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] tracking-widest uppercase font-bold text-charcoal-450 dark:text-charcoal-500 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sterling Cooper"
                    className="w-full px-4 py-2.5 rounded-xl border border-beige-200 dark:border-charcoal-800 bg-beige-50/50 dark:bg-charcoal-950 text-xs focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] tracking-widest uppercase font-bold text-charcoal-450 dark:text-charcoal-500 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. sterling@cooper.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-beige-200 dark:border-charcoal-800 bg-beige-50/50 dark:bg-charcoal-950 text-xs focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] tracking-widest uppercase font-bold text-charcoal-450 dark:text-charcoal-500 mb-1.5">
                    Message Summary
                  </label>
                  <textarea
                    rows="4"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-beige-200 dark:border-charcoal-800 bg-beige-50/50 dark:bg-charcoal-950 text-xs focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 dark:text-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-11 bg-gold-500 hover:bg-gold-600 disabled:bg-gold-300 text-white dark:bg-gold-400 dark:text-charcoal-950 dark:hover:bg-gold-300 disabled:dark:bg-gold-200/50 font-semibold rounded-xl flex items-center justify-center gap-2 text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submitting ? 'Transmitting...' : 'Send Inquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* 4. Similar Properties Carousel Section */}
      {similarProperties.length > 0 && (
        <section className="mt-24 pt-20 border-t border-beige-200/60 dark:border-charcoal-800/40 bg-beige-100/30 dark:bg-charcoal-900/10 py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
            <span className="text-xs tracking-[0.2em] uppercase text-gold-600 dark:text-gold-400 font-semibold mb-3 block">
              SIMILAR MATCHES
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-light text-charcoal-900 dark:text-white mb-12">
              Other Estates You May <span className="italic font-normal">Appreciate</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {similarProperties.map((similarProp) => (
                <PropertyCard key={similarProp.id} property={similarProp} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default PropertyDetails;
