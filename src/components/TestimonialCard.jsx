import React from 'react';
import { Star } from 'lucide-react';

const TestimonialCard = ({ testimonial }) => {
  const { quote, name, role, company, image, rating } = testimonial;

  return (
    <div className="bg-white dark:bg-charcoal-900 p-8 rounded-2xl border border-beige-200/50 dark:border-charcoal-800/40 shadow-sm relative flex flex-col justify-between">
      {/* Quotation mark decoration */}
      <span className="absolute top-4 right-8 font-serif text-8xl text-gold-100 dark:text-charcoal-800 select-none pointer-events-none">
        “
      </span>

      {/* Ratings */}
      <div className="flex gap-1 mb-6 relative z-10">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? 'fill-gold-400 text-gold-400' : 'text-charcoal-200 dark:text-charcoal-700'
            }`}
          />
        ))}
      </div>

      {/* Quote Text */}
      <p className="text-charcoal-600 dark:text-charcoal-350 italic text-sm leading-relaxed mb-8 relative z-10">
        "{quote}"
      </p>

      {/* Reviewer Details */}
      <div className="flex items-center gap-4 relative z-10 mt-auto">
        <img
          src={image}
          alt={name}
          className="w-12 h-12 rounded-full object-cover border border-gold-200"
          loading="lazy"
        />
        <div className="text-left">
          <h4 className="font-serif text-sm font-semibold text-charcoal-900 dark:text-white">
            {name}
          </h4>
          <p className="text-xs text-charcoal-400 dark:text-charcoal-505">
            {role}, <span className="text-gold-500">{company}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
