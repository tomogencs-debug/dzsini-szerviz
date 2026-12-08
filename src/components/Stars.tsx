import { Star } from 'lucide-react';

interface StarsProps {
  value: number;
  className?: string;
  starClassName?: string;
}

export default function Stars({ value, className = '', starClassName = 'h-4 w-4' }: StarsProps) {
  return (
    <div className={`flex items-center gap-0.5 ${className}`} aria-label={`${value} csillag`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${starClassName} ${
            i <= value ? 'fill-amber-400 text-amber-400' : 'fill-night-800 text-night-800'
          }`}
        />
      ))}
    </div>
  );
}
