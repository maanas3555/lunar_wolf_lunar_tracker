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
          <div className="absolute inset-0 rounded-full overflow-hidden">
            <div className="w-full h-full bg-black rounded-full"></div>
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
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
        onClick={() => {}}
        className="mt-8 flex items-center justify-center gap-2 rounded-full border border-purple-500/40 bg-gradient-to-r from-purple-500/10 to-transparent px-8 py-3 text-purple-300 font-medium text-sm hover:bg-purple-500/20 hover:text-white hover:border-purple-500/60 transition-all duration-300"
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
