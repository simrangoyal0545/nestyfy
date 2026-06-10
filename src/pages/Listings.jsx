import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Search, RefreshCw, Grid, MapPin } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import SkeletonCard from '../components/SkeletonCard';
import propertiesData from '../data/properties.json';

const Listings = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filter states
  const [searchTerm, setSearchTerm] = useState(searchParams.get('location') || '');
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || '');
  
  // Parse initial price range from URL
  const initialPriceRange = searchParams.get('priceRange') || '';
  const [priceRange, setPriceRange] = useState(initialPriceRange);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  // Set initial state from search params
  useEffect(() => {
    window.scrollTo(0, 0);
    const loc = searchParams.get('location') || '';
    const type = searchParams.get('type') || '';
    const range = searchParams.get('priceRange') || '';
    
    setSearchTerm(loc);
    setSelectedType(type);
    setPriceRange(range);

    if (range) {
      const [min, max] = range.split('-');
      setMinPrice(min || '');
      setMaxPrice(max || '');
    } else {
      setMinPrice('');
      setMaxPrice('');
    }
  }, [searchParams]);

  // Extract cities for location select
  const uniqueCities = useMemo(() => {
    const cities = propertiesData.map(p => p.location.city);
    return ['All', ...new Set(cities)];
  }, []);

  const handlePriceRangeChange = (val) => {
    setPriceRange(val);
    if (val) {
      const [min, max] = val.split('-');
      setMinPrice(min || '');
      setMaxPrice(max || '');
    } else {
      setMinPrice('');
      setMaxPrice('');
    }
    
    // Update URL param
    const newParams = new URLSearchParams(searchParams);
    if (val) {
      newParams.set('priceRange', val);
    } else {
      newParams.delete('priceRange');
    }
    setSearchParams(newParams);
  };

  const handleCityChange = (city) => {
    setSearchTerm(city === 'All' ? '' : city);
    const newParams = new URLSearchParams(searchParams);
    if (city && city !== 'All') {
      newParams.set('location', city);
    } else {
      newParams.delete('location');
    }
    setSearchParams(newParams);
  };

  const handleTypeChange = (type) => {
    setSelectedType(type);
    const newParams = new URLSearchParams(searchParams);
    if (type) {
      newParams.set('type', type);
    } else {
      newParams.delete('type');
    }
    setSearchParams(newParams);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const newParams = new URLSearchParams(searchParams);
    if (searchTerm) {
      newParams.set('location', searchTerm);
    } else {
      newParams.delete('location');
    }
    setSearchParams(newParams);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedType('');
    setPriceRange('');
    setMinPrice('');
    setMaxPrice('');
    setSearchParams({});
  };

  // Filtered properties
  const filteredProperties = useMemo(() => {
    return propertiesData.filter(property => {
      // 1. Location match (case-insensitive neighborhood or city)
      if (searchTerm) {
        const cityMatch = property.location.city.toLowerCase().includes(searchTerm.toLowerCase());
        const neighborhoodMatch = property.location.neighborhood.toLowerCase().includes(searchTerm.toLowerCase());
        const addressMatch = property.location.address.toLowerCase().includes(searchTerm.toLowerCase());
        if (!cityMatch && !neighborhoodMatch && !addressMatch) return false;
      }

      // 2. Type match
      if (selectedType && property.type !== selectedType) {
        return false;
      }

      // 3. Price range match
      const price = property.price;
      if (minPrice && price < parseInt(minPrice, 10)) {
        return false;
      }
      if (maxPrice && price > parseInt(maxPrice, 10)) {
        return false;
      }

      return true;
    });
  }, [searchTerm, selectedType, minPrice, maxPrice]);

  // Simulate loading state on filter change
  const [displayProperties, setDisplayProperties] = useState([]);
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setDisplayProperties(filteredProperties);
      setLoading(false);
    }, 600); // Shimmer for 600ms to show design refinement

    return () => clearTimeout(timer);
  }, [filteredProperties]);

  const propertyTypes = ['Mansion', 'Penthouse', 'Villa', 'Apartment', 'Office'];

  return (
    <div className="w-full pt-28 pb-24 max-w-7xl mx-auto px-6 md:px-12">
      {/* Page Header */}
      <div className="text-left mb-12">
        <span className="text-xs tracking-[0.25em] uppercase text-gold-600 dark:text-gold-400 font-semibold mb-3.5 block">
          PORTFOLIO DISCOVERY
        </span>
        <h1 className="font-serif text-3xl md:text-5xl font-light tracking-wide text-charcoal-900 dark:text-white mb-4">
          Discover Extraordinary <span className="italic font-normal">Estates</span>
        </h1>
        <p className="text-charcoal-500 dark:text-charcoal-400 text-sm max-w-xl">
          Browse through our active collection of premium properties across coastal Malibu, skyline New York, sunny Miami, and historic Santa Barbara.
        </p>
      </div>

      {/* Main Grid: Sidebar + Listings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Mobile Filters Toggle Button */}
        <div className="lg:hidden flex gap-4 w-full mb-2">
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="flex-grow py-3 px-6 bg-white dark:bg-charcoal-900 border border-beige-200 dark:border-charcoal-800 rounded-xl flex items-center justify-center gap-2 text-xs tracking-wider uppercase font-semibold text-charcoal-800 dark:text-white"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters ({showMobileFilters ? 'Hide' : 'Show'})</span>
          </button>
          <button
            onClick={handleResetFilters}
            className="p-3 bg-beige-100 dark:bg-charcoal-800 rounded-xl text-charcoal-600 dark:text-charcoal-300"
            title="Reset Filters"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {/* 1. Sidebar Filters (Desktop + Mobile overlay drawer) */}
        <aside
          className={`lg:col-span-3 lg:block ${
            showMobileFilters ? 'block' : 'hidden'
          } bg-white dark:bg-charcoal-900 lg:bg-transparent lg:dark:bg-transparent p-6 lg:p-0 rounded-2xl border border-beige-200 lg:border-0 dark:border-charcoal-800 lg:dark:border-0 shadow-lg lg:shadow-none mb-8 lg:mb-0`}
        >
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-beige-200/50 dark:border-charcoal-800/40">
            <h3 className="font-serif text-lg font-semibold text-charcoal-900 dark:text-white flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-gold-500" />
              <span>Filters</span>
            </h3>
            <button
              onClick={handleResetFilters}
              className="text-xs text-gold-600 dark:text-gold-450 hover:underline flex items-center gap-1.5 cursor-pointer font-medium"
            >
              <RefreshCw className="w-3 h-3" /> Reset All
            </button>
          </div>

          {/* Search bar inside filters */}
          <div className="mb-6">
            <label className="block text-xs font-bold tracking-widest uppercase text-charcoal-550 dark:text-charcoal-400 mb-2">
              Keyword Search
            </label>
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Search location, address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-beige-200 dark:border-charcoal-800 bg-beige-50/50 dark:bg-charcoal-950 text-xs focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 dark:text-white"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-gold-500"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Location Select filter */}
          <div className="mb-6">
            <label className="block text-xs font-bold tracking-widest uppercase text-charcoal-550 dark:text-charcoal-400 mb-2">
              City / Destination
            </label>
            <div className="flex flex-col gap-1.5">
              {uniqueCities.map((city) => (
                <button
                  key={city}
                  onClick={() => handleCityChange(city)}
                  className={`w-full py-2 px-3.5 rounded-lg text-left text-xs transition-all duration-300 flex justify-between items-center ${
                    (city === 'All' && !searchTerm) || (searchTerm && city.toLowerCase() === searchTerm.toLowerCase())
                      ? 'bg-gold-500 text-white dark:bg-gold-400 dark:text-charcoal-950 font-semibold'
                      : 'hover:bg-beige-100 dark:hover:bg-charcoal-800 text-charcoal-700 dark:text-charcoal-350'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5" />
                    {city}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Property Type Radio Filter */}
          <div className="mb-6">
            <label className="block text-xs font-bold tracking-widest uppercase text-charcoal-550 dark:text-charcoal-400 mb-2.5">
              Property Type
            </label>
            <div className="flex flex-col gap-2.5">
              <label className="flex items-center gap-2.5 text-xs text-charcoal-700 dark:text-charcoal-350 cursor-pointer">
                <input
                  type="radio"
                  name="property-type"
                  checked={selectedType === ''}
                  onChange={() => handleTypeChange('')}
                  className="accent-gold-500 w-4 h-4"
                />
                <span>All Properties</span>
              </label>
              {propertyTypes.map((type) => (
                <label key={type} className="flex items-center gap-2.5 text-xs text-charcoal-700 dark:text-charcoal-350 cursor-pointer">
                  <input
                    type="radio"
                    name="property-type"
                    checked={selectedType === type}
                    onChange={() => handleTypeChange(type)}
                    className="accent-gold-500 w-4 h-4"
                  />
                  <span>{type}s</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="mb-6">
            <label className="block text-xs font-bold tracking-widest uppercase text-charcoal-550 dark:text-charcoal-400 mb-2">
              Budget Limit
            </label>
            <div className="flex flex-col gap-2">
              {[
                { label: 'Any Budget', value: '' },
                { label: 'Under $5M', value: '0-5000000' },
                { label: '$5M - $10M', value: '5000000-10000000' },
                { label: '$10M - $20M', value: '10000000-20000000' },
                { label: 'Over $20M', value: '20000000-999999999' },
              ].map((rangeOption) => (
                <label key={rangeOption.value} className="flex items-center gap-2.5 text-xs text-charcoal-700 dark:text-charcoal-350 cursor-pointer">
                  <input
                    type="radio"
                    name="price-range"
                    checked={priceRange === rangeOption.value}
                    onChange={() => handlePriceRangeChange(rangeOption.value)}
                    className="accent-gold-500 w-4 h-4"
                  />
                  <span>{rangeOption.label}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* 2. Listings Grid */}
        <main className="lg:col-span-9 flex flex-col">
          {/* Grid Metadata Control */}
          <div className="flex justify-between items-center mb-6 text-xs text-charcoal-500 dark:text-charcoal-400">
            <div>
              Showing <span className="font-semibold text-charcoal-900 dark:text-white">{displayProperties.length}</span> of <span className="font-semibold text-charcoal-900 dark:text-white">{propertiesData.length}</span> properties
            </div>
            <div className="flex gap-2">
              <button className="p-2 border border-beige-200 dark:border-charcoal-800 rounded bg-beige-100 dark:bg-charcoal-800 text-gold-600 dark:text-gold-400">
                <Grid className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Grid display */}
          {loading ? (
            // Shimmer skeletons
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, idx) => (
                <SkeletonCard key={idx} />
              ))}
            </div>
          ) : displayProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            // Empty view
            <div className="w-full bg-white dark:bg-charcoal-900 border border-beige-200 dark:border-charcoal-800 p-16 rounded-2xl text-center flex flex-col items-center justify-center">
              <SlidersHorizontal className="w-12 h-12 text-gold-300 mb-4 animate-pulse" />
              <h3 className="font-serif text-xl font-medium text-charcoal-900 dark:text-white mb-2">
                No Properties Match Your Search
              </h3>
              <p className="text-charcoal-500 dark:text-charcoal-400 text-sm max-w-sm mb-6">
                Try expanding your search terms, adjusting the budget limit, or changing the selected property type.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-6 py-3 rounded-full bg-gold-500 text-white dark:bg-gold-400 dark:text-charcoal-950 hover:bg-gold-600 font-semibold text-xs tracking-wider uppercase transition-all duration-300"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Listings;
