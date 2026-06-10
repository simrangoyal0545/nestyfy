import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="bg-white dark:bg-charcoal-900 rounded-2xl overflow-hidden border border-beige-200/50 dark:border-charcoal-800/40 shadow-sm flex flex-col h-full animate-pulse">
      {/* Image Skeleton */}
      <div className="aspect-[4/3] bg-beige-100 dark:bg-charcoal-950 w-full" />

      {/* Content Skeleton */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Location */}
        <div className="h-3 w-1/3 bg-beige-200 dark:bg-charcoal-800 rounded mb-3" />
        
        {/* Title */}
        <div className="h-5 w-3/4 bg-beige-200 dark:bg-charcoal-800 rounded mb-3" />

        {/* Price */}
        <div className="h-6 w-1/2 bg-beige-200 dark:bg-charcoal-800 rounded mb-6" />

        {/* Specs Grid */}
        <div className="grid grid-cols-3 gap-2 py-4 border-t border-beige-200/50 dark:border-charcoal-800/40 mt-auto">
          <div className="h-3 bg-beige-200 dark:bg-charcoal-800 rounded" />
          <div className="h-3 bg-beige-200 dark:bg-charcoal-800 rounded" />
          <div className="h-3 bg-beige-200 dark:bg-charcoal-800 rounded" />
        </div>

        {/* CTA */}
        <div className="h-10 bg-beige-200 dark:bg-charcoal-800 rounded-xl mt-4" />
      </div>
    </div>
  );
};

export default SkeletonCard;
