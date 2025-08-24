import React from 'react';
import { Sunrise, Sunset } from 'lucide-react';

interface Location {
  name: string;
  lat: number;
  lng: number;
}

interface MoonTimesProps {
  location: Location;
  moonrise: string;
  moonset: string;
}

export function MoonTimes({ location, moonrise, moonset }: MoonTimesProps) {
  const isPastTime = (timeStr: string) => {
    const now = new Date();
    const [hours, minutes] = timeStr.split(':').map(Number);
    const timeDate = new Date();
    timeDate.setHours(hours, minutes, 0, 0);
    return now > timeDate;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="bg-gradient-to-br from-orange-900/20 to-amber-900/20 backdrop-blur-lg rounded-2xl border border-orange-700/30 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-orange-500/20 rounded-lg">
            <Sunrise className="w-5 h-5 text-orange-400" />
          </div>
          <div>
            <div className="text-sm text-orange-300">Moonrise</div>
            <div className="text-xs text-orange-400/70">When the moon appears</div>
          </div>
        </div>
        
        <div className="text-3xl font-bold text-white mb-2">{moonrise}</div>
        <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
          isPastTime(moonrise) 
            ? 'bg-orange-500/20 text-orange-300' 
            : 'bg-blue-500/20 text-blue-300'
        }`}>
          {isPastTime(moonrise) ? 'Past' : 'Upcoming'}
        </div>
      </div>

      <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 backdrop-blur-lg rounded-2xl border border-indigo-700/30 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-indigo-500/20 rounded-lg">
            <Sunset className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <div className="text-sm text-indigo-300">Moonset</div>
            <div className="text-xs text-indigo-400/70">When the moon disappears</div>
          </div>
        </div>
        
        <div className="text-3xl font-bold text-white mb-2">{moonset}</div>
        <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
          isPastTime(moonset) 
            ? 'bg-indigo-500/20 text-indigo-300' 
            : 'bg-blue-500/20 text-blue-300'
        }`}>
          {isPastTime(moonset) ? 'Past' : 'Upcoming'}
        </div>
      </div>
    </div>
  );
}