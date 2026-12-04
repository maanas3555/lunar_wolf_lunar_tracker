import { useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { MoonIcon } from './MoonIcon';
import { getMonthlyCalendar } from '../utils/lunarCalculations';

interface CalendarViewProps {
  onBack: () => void;
}

export function CalendarView({ onBack }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const calendar = getMonthlyCalendar(currentDate);

  const previousMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() - 1);
    setCurrentDate(newDate);
  };

  const nextMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + 1);
    setCurrentDate(newDate);
  };

  const monthName = currentDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  const isToday = (date: Date) => {
    return date.toDateString() === today.toDateString();
  };

  return (
    <div className="space-y-6 fade-in">
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="glass-panel p-2.5 hover:bg-slate-800/60 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-slate-300" />
        </button>
        <h2 className="text-xl font-light text-white tracking-tight uppercase">Monthly Calendar</h2>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={previousMonth}
            className="glass-panel p-2 hover:bg-slate-800/60 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-slate-300" />
          </button>

          <h3 className="text-lg font-light text-white tracking-tight">{monthName}</h3>

          <button
            onClick={nextMonth}
            className="glass-panel p-2 hover:bg-slate-800/60 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-slate-300" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-3">
          {weekdays.map((day) => (
            <div
              key={day}
              className="text-center text-[10px] font-medium text-slate-500 py-1.5 uppercase tracking-wider"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {calendar.map((day, index) => (
            <div
              key={index}
              className={`aspect-square rounded-xl p-1.5 border transition-all duration-200 flex flex-col items-center justify-center ${
                day
                  ? isToday(day.date)
                    ? 'bg-purple-600/20 border-purple-500/50'
                    : 'bg-slate-800/30 border-slate-700/50 hover:bg-slate-700/50 hover:border-slate-600/60'
                  : 'border-transparent'
              }`}
            >
              {day && (
                <div className="h-full flex flex-col items-center justify-center space-y-1">
                  <span className={`text-xs font-medium ${isToday(day.date) ? 'text-purple-300' : 'text-white'}`}>
                    {day.date.getDate()}
                  </span>
                  <MoonIcon phase={day.phase} size="small" illumination={day.illumination} />
                  <span className="text-[9px] text-slate-500 capitalize">{day.phase.split(' ')[0]}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
