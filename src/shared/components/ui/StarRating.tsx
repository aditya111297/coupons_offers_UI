import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: string;
  reviews: string;
  className?: string;
}

export default function StarRating({ rating, reviews, className = '' }: StarRatingProps) {
  return (
    <div className={`flex items-center gap-1 text-amber-400 ${className}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
      ))}
      <span className="text-xs font-bold text-gray-500 dark:text-gray-400 ml-1 whitespace-nowrap">
        {rating} ({reviews} reviews)
      </span>
    </div>
  );
}
