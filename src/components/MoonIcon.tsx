import { useMemo } from 'react';

interface MoonIconProps {
  phase: string;
  size?: 'small' | 'medium' | 'large';
  illumination: number;
  className?: string;
}

export function MoonIcon({ phase, size = 'medium', illumination, className = '' }: MoonIconProps) {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-16 h-16',
    large: 'w-32 h-32'
  };

  const isWaxing = ['Waxing Crescent', 'First Quarter', 'Waxing Gibbous'].includes(phase);
  const isFull = phase === 'Full Moon';
  const isNew = phase === 'New Moon' || illumination < 1;

  const litRect = useMemo(() => {
    if (isNew || isFull) return null;
    return {
      x: isWaxing ? 100 - illumination : 0,
      y: 5,
      width: illumination,
      height: 90
    };
  }, [illumination, isWaxing, isNew, isFull]);

  return (
    <div className={`${sizeClasses[size]} ${className} relative`}>
      <svg className="w-full h-full block" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="moon-disk">
            <circle cx="50" cy="50" r="45" />
          </clipPath>
        </defs>

        {/* Dark moon body */}
        <circle cx="50" cy="50" r="44" fill="#020617" stroke="#334155" strokeWidth="2" />

        {/* Lit portion */}
        {isFull ? (
          <circle cx="50" cy="50" r="42" fill="#f8fafc" />
        ) : (
          litRect && (
            <rect
              x={litRect.x}
              y={litRect.y}
              width={litRect.width}
              height={litRect.height}
              fill="#f8fafc"
              clipPath="url(#moon-disk)"
            />
          )
        )}
      </svg>

      {size === 'large' && (
        <div className="absolute inset-0 rounded-full bg-white/10 blur-sm scale-110 pointer-events-none"></div>
      )}
    </div>
  );
}
