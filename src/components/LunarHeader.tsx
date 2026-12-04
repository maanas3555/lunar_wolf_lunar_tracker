import { MapPin, RefreshCw } from 'lucide-react';

interface Location {
  name: string;
  lat: number;
  lng: number;
}

interface LunarHeaderProps {
  currentView: string;
  location: Location;
  onLocationChange: (location: Location) => void;
}

export function LunarHeader({ currentView, location, onLocationChange }: LunarHeaderProps) {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="text-center space-y-8 fade-in">
      {/* Hero Moon Visualization */}
      <div className="relative w-full max-w-md mx-auto group">
        <div className="relative w-48 h-48 mx-auto">
          <div className="absolute inset-0 rounded-full bg-slate-900 border-2 border-slate-800 shadow-[0_0_60px_rgba(168,85,247,0.3)]">
            <div className="absolute inset-1 rounded-full bg-gradient-to-br from-slate-950 to-black"></div>
          </div>
          <div className="absolute inset-0 rounded-full overflow-hidden flex items-center justify-center">
            <svg width="200" height="200" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-white/90 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              <path
                d="M12 2C8.13 2 5 5.13 5 9C5 10.22 5.8 11.29 7 11.77V15H7.5V11.77C8.7 11.29 9.5 10.22 9.5 9C9.5 5.13 15.87 2 12 2ZM13 9C13 10.22 12.2 11.29 11 11.77V15H10.5V11.77C9.3 11.29 8.5 10.22 8.5 9C8.5 5.13 14.87 2 13 2Z"
                className="fill-current"
              />
              <path
                d="M12 20C13.1 20 14 19.1 14 18C14 16.9 13.1 16 12 16C10.9 16 10 16.9 10 18C10 19.1 10.9 20 12 20ZM12 14C12.6 14 13 13.6 13 13C13 12.4 12.6 12 12 12C11.4 12 11 12.4 11 13C11 13.6 11.4 14 12 14Z"
                className="fill-current"
              />
              <path
                d="M8.5 7.5C7.67 7.5 7 8.17 7 9C7 9.83 7.67 10.5 8.5 10.5C9.33 10.5 10 9.83 10 9C10 8.17 9.33 7.5 8.5 7.5ZM15.5 7.5C14.67 7.5 14 8.17 14 9C14 9.83 14.67 10.5 15.5 10.5C16.33 10.5 17 9.83 17 9C17 8.17 16.33 7.5 15.5 7.5Z"
                className="fill-current"
              />
            </svg>
          </div>
        </div>
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-full max-w-xs opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <p className="text-xs text-purple-300/70 text-center">{location.name} • {location.lat.toFixed(2)}°, {location.lng.toFixed(2)}°</p>
        </div>
      </div>

      {/* Hero Typography */}
      <div className="space-y-2">
        <div className="flex items-center justify-center gap-2 text-white font-mono text-xl tracking-widest">
          FIND
          <span className="w-px h-3 bg-white mx-1 self-center opacity-50 animate-pulse"></span>
          <span className="text-purple-400">✦</span>
          THE
        </div>
        <h1 className="text-4xl sm:text-5xl font-light text-white tracking-tighter text-balance leading-[0.9]">
          PERFECT
        </h1>
        <h1 className="text-4xl sm:text-5xl font-light text-white tracking-tighter text-balance leading-[0.9]">
          MOMENT
        </h1>
        <p className="text-sm text-slate-500 mt-2 uppercase tracking-widest font-medium">
          {currentDate}
        </p>
      </div>

      <button
        onClick={() => {
          window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
        }}
        className="mt-8 mx-auto flex items-center justify-center gap-2 rounded-full border border-purple-500/40 bg-gradient-to-r from-purple-500/20 to-transparent px-8 py-3 text-purple-300 font-medium text-sm hover:bg-purple-500/30 hover:text-white hover:border-purple-500/60 transition-all duration-300"
      >
        <span className="w-px h-3 bg-current mx-1"></span>
        STAR NOW
        <span className="w-px h-3 bg-current mx-1"></span>
      </button>

      {/* Location */}
      {currentView === 'main' && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            onClick={() => onLocationChange(location)}
            className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-1.5 text-xs text-slate-400 hover:text-white hover:border-slate-600 transition-colors"
          >
            <MapPin className="w-3 h-3 text-slate-500" />
            {location.name}
          </button>
          <button className="p-1.5 rounded-lg hover:bg-slate-800/60 transition-colors">
            <RefreshCw className="w-4 h-4 text-slate-500 group-hover:rotate-180 transition-transform duration-500" />
          </button>
        </div>
      )}
    </div>
  );
}
