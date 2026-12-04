import { Eye, Calendar } from 'lucide-react';

interface ActionButtonsProps {
  onViewChange: (view: 'forecast' | 'calendar') => void;
}

export function ActionButtons({ onViewChange }: ActionButtonsProps) {
  return (
    <div className="glass-card fade-in p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => onViewChange('forecast')}
          className="group relative rounded-[2rem] p-6 overflow-hidden bg-gradient-to-br from-purple-900/30 to-indigo-900/30 border border-purple-500/30 hover:border-purple-500/60 transition-all duration-300"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          <div className="relative z-10 flex items-center justify-center gap-2">
            <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Eye className="w-5 h-5 text-purple-400" />
            </div>
            <span className="font-light text-purple-100 group-hover:text-white transition-colors uppercase tracking-widest text-sm">
              7-day forecast
            </span>
          </div>
        </button>

        <button
          onClick={() => onViewChange('calendar')}
          className="group relative rounded-[2rem] p-6 overflow-hidden bg-gradient-to-br from-emerald-900/30 to-teal-900/30 border border-emerald-500/30 hover:border-emerald-500/60 transition-all duration-300"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          <div className="relative z-10 flex items-center justify-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Calendar className="w-5 h-5 text-emerald-400" />
            </div>
            <span className="font-light text-emerald-100 group-hover:text-white transition-colors uppercase tracking-widest text-sm">
              monthly calendar
            </span>
          </div>
        </button>
      </div>
    </div>
  );
}
