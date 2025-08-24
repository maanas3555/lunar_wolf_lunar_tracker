import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { MoonIcon } from './MoonIcon';
import { get7DayForecast } from '../utils/lunarCalculations';

interface ForecastViewProps {
  onBack: () => void;
}

export function ForecastView({ onBack }: ForecastViewProps) {
  const forecast = get7DayForecast();

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="p-2 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg border border-slate-600/50 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-slate-300" />
        </button>
        <h2 className="text-2xl font-bold text-white">7-Day Lunar Forecast</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {forecast.map((day, index) => (
          <div
            key={index}
            className="bg-slate-800/20 backdrop-blur-xl rounded-2xl border border-slate-700/30 p-5 hover:bg-slate-800/30 transition-all duration-300 group"
          >
            <div className="text-center space-y-4">
              <div className="space-y-1">
                <div className="text-sm font-medium text-white">
                  {day.date}
                </div>
                <div className="text-xs text-slate-400">
                  {new Date(day.fullDate).toLocaleDateString('en-US', { weekday: 'long' })}
                </div>
              </div>

              <div className="flex justify-center">
                <MoonIcon 
                  phase={day.phase} 
                  size="medium" 
                  illumination={day.illumination}
                  className="group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="space-y-3">
                <div className="font-medium text-white">{day.phase}</div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Illumination</span>
                    <span>{day.illumination}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${
                        day.illumination < 25 ? 'bg-gradient-to-r from-purple-500 to-indigo-500' :
                        day.illumination < 75 ? 'bg-gradient-to-r from-orange-500 to-yellow-500' :
                        'bg-gradient-to-r from-yellow-400 to-white'
                      }`}
                      style={{ width: `${day.illumination}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}