import { ArrowLeft } from 'lucide-react';
import { MoonIcon } from './MoonIcon';
import { get7DayForecast } from '../utils/lunarCalculations';

interface ForecastViewProps {
  onBack: () => void;
}

export function ForecastView({ onBack }: ForecastViewProps) {
  const forecast = get7DayForecast();

  return (
    <div className="space-y-6 fade-in">
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="glass-panel p-2.5 hover:bg-slate-800/60 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-slate-300" />
        </button>
        <h2 className="text-xl font-light text-white tracking-tight uppercase">7-day forecast</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {forecast.map((day, index) => (
          <div
            key={index}
            className="glass-panel p-4 hover:bg-slate-800/60 hover:border-purple-500/40 transition-all duration-300 group flex flex-col items-center justify-center gap-2"
          >
            <div className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">
              {day.date}
            </div>
            <div className="text-[10px] text-slate-400">
              {new Date(day.fullDate).toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()}
            </div>
            <div className="w-10 h-10 flex items-center justify-center">
              <MoonIcon phase={day.phase} size="small" illumination={day.illumination} />
            </div>
            <div className="text-xs font-medium text-white">{day.phase}</div>
            <div className="text-[10px] text-slate-500">{day.illumination}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}
