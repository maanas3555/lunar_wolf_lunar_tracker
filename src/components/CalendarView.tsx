import React, { useState } from 'react';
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
    year: 'numeric' 
  });

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  const isToday = (date: Date) => {
    return date.toDateString() === today.toDateString();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg border border-slate-600/50 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-slate-300" />
          </button>
          <h2 className="text-2xl font-bold text-white">Monthly Lunar Calendar</h2>
        </div>
      </div>

      <div className="bg-slate-800/20 backdrop-blur-xl rounded-2xl border border-slate-700/30 p-6">
        {/* Calendar Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={previousMonth}
            className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-slate-300" />
          </button>
          
          <h3 className="text-xl font-semibold text-white">{monthName}</h3>
          
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-slate-300" />
          </button>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-2 mb-4">
          {weekdays.map(day => (
            <div key={day} className="text-center text-sm font-medium text-slate-400 py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {calendar.map((day, index) => (
            <div
              key={index}
              className={`aspect-square p-2 rounded-lg border transition-all duration-200 ${
                day ? (
                  isToday(day.date) 
                    ? 'bg-purple-600/30 border-purple-400/50' 
                    : 'bg-slate-800/30 border-slate-600/30 hover:bg-slate-700/40'
                ) : 'border-transparent'
              }`}
            >
              {day && (
                <div className="h-full flex flex-col items-center justify-between">
                  <span className={`text-sm font-medium ${
                    isToday(day.date) ? 'text-purple-200' : 'text-white'
                  }`}>
                    {day.date.getDate()}
                  </span>
                  
                  <div className="flex flex-col items-center space-y-1">
                    <MoonIcon 
                      phase={day.phase} 
                      size="small" 
                      illumination={day.illumination}
                    />
                    <span className="text-xs text-slate-400 capitalize">
                      {day.phase.split(' ')[0]}
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}