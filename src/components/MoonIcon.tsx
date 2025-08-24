import React from 'react';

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

  const getMoonShape = () => {
    const normalizedIllumination = illumination / 100;
    
    // More accurate moon phase visualizations based on actual illumination
    if (illumination < 1) {
      // New Moon
      return (
        <div className="relative w-full h-full">
          <div className="w-full h-full bg-slate-800 rounded-full border-2 border-slate-700 shadow-inner">
            <div className="absolute inset-2 bg-gradient-to-br from-slate-900 to-black rounded-full"></div>
          </div>
        </div>
      );
    } else if (illumination < 49) {
      // Waxing Crescent
      return (
        <div className="relative w-full h-full">
          <div className="w-full h-full bg-slate-800 rounded-full border border-slate-700 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-slate-100 to-white rounded-full transition-all duration-700"
              style={{ 
                width: `${Math.max(normalizedIllumination * 100, 5)}%`,
                clipPath: `ellipse(${50 + normalizedIllumination * 50}% 50% at 0% 50%)`
              }}
            ></div>
          </div>
        </div>
      );
    } else if (illumination >= 49 && illumination <= 51) {
      // First Quarter
      return (
        <div className="relative w-full h-full">
          <div className="w-full h-full bg-slate-800 rounded-full border border-slate-700 overflow-hidden">
            <div className="absolute left-0 top-0 w-1/2 h-full bg-gradient-to-r from-slate-100 to-white"></div>
          </div>
        </div>
      );
    } else if (illumination < 99) {
      // Waxing Gibbous
      return (
        <div className="relative w-full h-full">
          <div className="w-full h-full bg-gradient-to-r from-slate-100 to-white rounded-full border border-slate-300 overflow-hidden">
            <div 
              className="absolute right-0 top-0 h-full bg-slate-800 transition-all duration-700"
              style={{ 
                width: `${Math.max(100 - (normalizedIllumination * 100), 1)}%`,
                clipPath: `ellipse(${100 - normalizedIllumination * 50}% 50% at 100% 50%)`
              }}
            ></div>
          </div>
        </div>
      );
    } else {
      // Full Moon
      return (
        <div className="relative w-full h-full">
          <div className="w-full h-full bg-gradient-to-br from-slate-50 to-slate-200 rounded-full border border-slate-300 shadow-lg">
            <div className="absolute inset-1 bg-gradient-to-br from-white to-slate-100 rounded-full opacity-90"></div>
            <div className="absolute inset-4 bg-gradient-to-br from-transparent to-slate-200/30 rounded-full"></div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className={`${sizeClasses[size]} ${className} relative`}>
      {getMoonShape()}
      {/* Subtle glow effect for larger sizes */}
      {size === 'large' && (
        <div className="absolute inset-0 rounded-full bg-white/5 blur-sm scale-110 pointer-events-none"></div>
      )}
    </div>
  );
}