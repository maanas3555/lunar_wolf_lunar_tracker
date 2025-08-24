import React from 'react';
import { Eye, Calendar } from 'lucide-react';

interface ActionButtonsProps {
  onViewChange: (view: 'forecast' | 'calendar') => void;
}

export function ActionButtons({ onViewChange }: ActionButtonsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <button
        onClick={() => onViewChange('forecast')}
        className="group w-full bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 hover:border-purple-400/50 rounded-2xl p-4 transition-all duration-300"
      >
        <div className="flex items-center justify-center space-x-3">
          <Eye className="w-5 h-5 text-purple-300 group-hover:scale-110 transition-transform" />
          <span className="font-medium text-purple-100">Show 7-Day Forecast</span>
        </div>
      </button>

      <button
        onClick={() => onViewChange('calendar')}
        className="group w-full bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 hover:border-emerald-400/50 rounded-2xl p-4 transition-all duration-300"
      >
        <div className="flex items-center justify-center space-x-3">
          <Calendar className="w-5 h-5 text-emerald-300 group-hover:scale-110 transition-transform" />
          <span className="font-medium text-emerald-100">Show Calendar View</span>
        </div>
      </button>
    </div>
  );
}