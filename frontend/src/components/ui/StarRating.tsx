import React, { useState } from 'react';
import { Star } from 'lucide-react';
import clsx from 'clsx';

interface StarRatingProps {
  value: number;
  onChange?: (value: number) => void;
  size?: 'sm' | 'md' | 'lg';
}

export const StarRating: React.FC<StarRatingProps> = ({ value, onChange, size = 'md' }) => {
  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const isInteractive = onChange !== undefined;

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  const handleClick = (index: number) => {
    if (isInteractive) onChange(index);
  };

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const isFilled = (hoverValue !== null ? hoverValue : value) >= star;
        return (
          <button
            key={star}
            type="button"
            disabled={!isInteractive}
            onClick={() => handleClick(star)}
            onMouseEnter={() => isInteractive && setHoverValue(star)}
            onMouseLeave={() => isInteractive && setHoverValue(null)}
            className={clsx(
              'transition-all duration-150',
              isInteractive && 'hover:scale-110 cursor-pointer focus:outline-none',
              !isInteractive && 'cursor-default'
            )}
          >
            <Star
              className={clsx(
                sizeClasses[size],
                isFilled ? 'fill-amber-500 text-amber-500' : 'fill-transparent text-gray-200'
              )}
            />
          </button>
        );
      })}
    </div>
  );
};
