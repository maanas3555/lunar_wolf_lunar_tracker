import React from 'react';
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
    day: 'numeric'
  });

  return (
    <div className="text-center space-y-6">
      {/* Enhanced Logo */}
      <div className="flex flex-col items-center space-y-4">
        <div className="relative group">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-indigo-600 p-1 animate-pulse">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-950 to-indigo-950 flex items-center justify-center relative overflow-hidden">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-300 to-pink-300 transform rotate-45 rounded-sm shadow-lg group-hover:scale-110 transition-transform duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-purple-400/20 to-transparent animate-spin-slow"></div>
            </div>
          </div>
          <div className="absolute inset-0 rounded-full bg-purple-500/20 blur-xl group-hover:bg-purple-400/30 transition-colors duration-300"></div>
        </div>
        
        <div className="space-y-2">
          <div className="text-sm font-medium text-purple-300 tracking-wider uppercase">
            LUNAR WOLF
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-300 to-indigo-300 bg-clip-text text-transparent">
            Lunar Tracker
          </h1>
          <div className="flex items-center justify-center space-x-2 text-purple-300/80">
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
            <div className="w-1 h-1 bg-pink-400 rounded-full animate-pulse delay-75"></div>
            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse delay-150"></div>
          </div>
        </div>
      </div>

      <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
        Discover the celestial dance of the moon through its eternal cycle of phases
      </p>

      {/* Date and Location */}
      <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-4 text-slate-400">
        <span className="text-sm">Today • {currentDate}</span>
        <div className="hidden sm:block w-px h-4 bg-slate-600"></div>
        <button className="px-3 py-1 rounded-full bg-indigo-900/30 text-xs font-medium text-indigo-300 border border-indigo-700/50 hover:bg-indigo-800/30 transition-colors">
          Today
        </button>
      </div>

      {/* Location Display */}
      {currentView === 'main' && (
        <div className="max-w-md mx-auto bg-slate-800/30 backdrop-blur-lg rounded-2xl border border-slate-700/50 p-4 hover:bg-slate-800/40 transition-colors">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-indigo-400" />
              <div className="text-left">
                <div className="font-medium text-white">{location.name}</div>
                <div className="text-xs text-slate-400">
                  {location.lat.toFixed(4)}°, {location.lng.toFixed(4)}°
                </div>
              </div>
            </div>
            <button className="p-2 rounded-lg hover:bg-slate-700/50 transition-colors group">
              <RefreshCw className="w-4 h-4 text-slate-400 group-hover:rotate-180 transition-transform duration-300" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}