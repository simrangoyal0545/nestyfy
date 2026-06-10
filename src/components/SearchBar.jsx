import React, { useState } from 'react';
import { Search, MapPin, Home, DollarSign } from 'lucide-react';

const SearchBar = ({ onSearch, initialValues = {} }) => {
  const [location, setLocation] = useState(initialValues.location || '');
  const [type, setType] = useState(initialValues.type || '');
  const [priceRange, setPriceRange] = useState(initialValues.priceRange || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ location, type, priceRange });
    }
  };

  const propertyTypes = ['Mansion', 'Penthouse', 'Villa', 'Apartment', 'Office'];

  const priceRanges = [
    { label: 'Any Price', value: '' },
    { label: 'Under $5M', value: '0-5000000' },
    { label: '$5M - $10M', value: '5000000-10000000' },
    { label: '$10M - $20M', value: '10000000-20000000' },
    { label: 'Over $20M', value: '20000000-999999999' },
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-5xl mx-auto glass rounded-2xl md:rounded-full p-4 md:p-2.5 shadow-2xl flex flex-col md:flex-row items-center gap-4 border border-white/20 dark:border-white/5"
    >
      {/* Location Field */}
      <div className="w-full md:w-1/3 flex items-center gap-3 px-4 py-2 border-b md:border-b-0 md:border-r border-charcoal-200/40 dark:border-charcoal-700/40">
        <MapPin className="text-gold-500 w-5 h-5 flex-shrink-0" />
        <div className="w-full text-left">
          <label className="block text-[10px] tracking-widest uppercase font-bold text-charcoal-400 dark:text-charcoal-500">
            Location
          </label>
          <input
            type="text"
            placeholder="e.g. Malibu, New York, Miami"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-transparent outline-none text-sm font-medium text-charcoal-900 dark:text-white placeholder-charcoal-400 dark:placeholder-charcoal-600 mt-0.5"
          />
        </div>
      </div>

      {/* Property Type Field */}
      <div className="w-full md:w-1/4 flex items-center gap-3 px-4 py-2 border-b md:border-b-0 md:border-r border-charcoal-200/40 dark:border-charcoal-700/40">
        <Home className="text-gold-500 w-5 h-5 flex-shrink-0" />
        <div className="w-full text-left">
          <label className="block text-[10px] tracking-widest uppercase font-bold text-charcoal-400 dark:text-charcoal-500">
            Property Type
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full bg-transparent outline-none text-sm font-medium text-charcoal-900 dark:text-white placeholder-charcoal-450 mt-0.5 cursor-pointer appearance-none"
          >
            <option value="" className="bg-white dark:bg-charcoal-900">All Properties</option>
            {propertyTypes.map((t) => (
              <option key={t} value={t} className="bg-white dark:bg-charcoal-900">
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Budget Field */}
      <div className="w-full md:w-1/4 flex items-center gap-3 px-4 py-2">
        <DollarSign className="text-gold-500 w-5 h-5 flex-shrink-0" />
        <div className="w-full text-left">
          <label className="block text-[10px] tracking-widest uppercase font-bold text-charcoal-400 dark:text-charcoal-500">
            Budget Range
          </label>
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="w-full bg-transparent outline-none text-sm font-medium text-charcoal-900 dark:text-white placeholder-charcoal-450 mt-0.5 cursor-pointer appearance-none"
          >
            {priceRanges.map((range) => (
              <option key={range.value} value={range.value} className="bg-white dark:bg-charcoal-900">
                {range.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="w-full md:w-auto h-12 md:h-14 px-8 rounded-xl md:rounded-full bg-gold-500 hover:bg-gold-600 text-white dark:bg-gold-400 dark:text-charcoal-950 dark:hover:bg-gold-300 font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-md shadow-gold-500/10 cursor-pointer hover:scale-[1.02]"
      >
        <Search className="w-4 h-4" />
        <span className="md:hidden lg:inline text-sm tracking-wider">Search Properties</span>
      </button>
    </form>
  );
};

export default SearchBar;
