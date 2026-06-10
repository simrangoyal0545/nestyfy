import React from 'react';
import { Link } from 'react-router-dom';
import { Bed, Bath, Maximize, MapPin, ArrowUpRight } from 'lucide-react';

const PropertyCard = ({ property }) => {
  const { id, name, price, type, beds, baths, sqft, location, images, featured } = property;

  // Format currency
  const formatPrice = (num) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="group relative bg-white dark:bg-charcoal-900 rounded-2xl overflow-hidden border border-beige-200/50 dark:border-charcoal-800/40 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full hover-zoom">
      {/* Property Image Container */}
      <div className="relative overflow-hidden aspect-[4/3] bg-beige-100 dark:bg-charcoal-950">
        <img
          src={images[0]}
          alt={name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/40 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {featured && (
            <span className="text-[10px] font-bold tracking-widest uppercase bg-gold-500 text-white dark:bg-gold-400 dark:text-charcoal-950 px-3 py-1 rounded-full shadow-sm">
              Featured
            </span>
          )}
          <span className="text-[10px] font-bold tracking-widest uppercase bg-white/90 text-charcoal-900 dark:bg-charcoal-900/90 dark:text-white px-3 py-1 rounded-full backdrop-blur-md">
            {type}
          </span>
        </div>

        {/* Floating Quick view Arrow */}
        <Link
          to={`/property/${id}`}
          className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white/90 dark:bg-charcoal-900/90 text-charcoal-900 dark:text-white flex items-center justify-center shadow-lg transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gold-500 hover:text-white dark:hover:bg-gold-400 dark:hover:text-charcoal-950"
        >
          <ArrowUpRight className="w-5 h-5" />
        </Link>
      </div>

      {/* Property Details */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Location & Title */}
        <div className="flex items-center gap-1.5 text-xs text-charcoal-400 dark:text-charcoal-505 mb-2.5">
          <MapPin className="w-3.5 h-3.5 text-gold-500" />
          <span>{location.neighborhood}, {location.city}</span>
        </div>
        
        <h3 className="font-serif text-lg font-medium text-charcoal-900 dark:text-white group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors mb-2 line-clamp-1">
          <Link to={`/property/${id}`}>{name}</Link>
        </h3>

        {/* Pricing */}
        <div className="font-serif text-xl font-semibold text-gold-600 dark:text-gold-400 mb-5">
          {formatPrice(price)}
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-3 gap-2 py-4 border-t border-beige-200/50 dark:border-charcoal-800/40 text-xs text-charcoal-500 dark:text-charcoal-400 mt-auto">
          {beds > 0 ? (
            <div className="flex items-center gap-1.5">
              <Bed className="w-4 h-4 text-charcoal-350 dark:text-charcoal-505" />
              <span>{beds} Bed{beds > 1 ? 's' : ''}</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <Bed className="w-4 h-4 text-charcoal-350 dark:text-charcoal-505" />
              <span>N/A</span>
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <Bath className="w-4 h-4 text-charcoal-350 dark:text-charcoal-505" />
            <span>{baths} Bath{baths > 1 ? 's' : ''}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Maximize className="w-4 h-4 text-charcoal-350 dark:text-charcoal-505" />
            <span>{sqft.toLocaleString()} sqft</span>
          </div>
        </div>

        {/* CTA link */}
        <Link
          to={`/property/${id}`}
          className="mt-4 w-full py-3 rounded-xl border border-beige-200 dark:border-charcoal-800 text-center text-xs tracking-widest uppercase font-semibold text-charcoal-800 dark:text-charcoal-250 hover:bg-gold-500 hover:text-white dark:hover:bg-gold-400 dark:hover:text-charcoal-950 transition-all duration-300"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;
