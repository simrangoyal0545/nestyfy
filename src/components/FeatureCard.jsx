import React from 'react';

const FeatureCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="group bg-white dark:bg-charcoal-900 p-8 rounded-2xl border border-beige-200/50 dark:border-charcoal-800/40 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col items-start text-left">
      {/* Icon Wrapper */}
      <div className="w-12 h-12 rounded-xl bg-gold-50 dark:bg-charcoal-800 flex items-center justify-center text-gold-500 group-hover:bg-gold-500 group-hover:text-white dark:group-hover:bg-gold-400 dark:group-hover:text-charcoal-950 transition-all duration-300 mb-6">
        <Icon className="w-6 h-6" />
      </div>

      {/* Content */}
      <h3 className="font-serif text-lg font-semibold text-charcoal-900 dark:text-white mb-3">
        {title}
      </h3>
      <p className="text-charcoal-500 dark:text-charcoal-400 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;
