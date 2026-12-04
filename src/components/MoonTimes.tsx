import { Sunrise, Sunset } from 'lucide-react';

interface MoonTimesProps {
  moonrise: string;
  moonset: string;
}

const isPastTime = (timeStr: string) => {
  const now = new Date();
  const [hours, minutes] = timeStr.split(':').map(Number);
  const timeDate = new Date();
  timeDate.setHours(hours, minutes, 0, 0);
  return now > timeDate;
};

export function MoonTimes({ moonrise, moonset }: MoonTimesProps) {
  return (
    <div className="glass-card fade-in p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
      <div className="glass-panel p-5 bg-gradient-to-br from-orange-900/20 to-amber-900/20 border-orange-500/20">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-lg bg-orange-500/10 border border-orange-500/20">
            <Sunrise className="w-5 h-5 text-orange-400" />
          </div>
          <div>
            <div className="text-[10px] text-orange-300 uppercase font-medium tracking-wider">Moonrise</div>
            <div className="text-[10px] text-orange-400/70">when the moon appears</div>
          </div>
        </div>

        <div className="text-3xl font-light text-white mb-1 tracking-tight">{moonrise}</div>
        <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium ${
          isPastTime(moonrise)
            ? 'bg-orange-500/20 text-orange-300 border border-orange-500/40'
            : 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
        }`}>
          {isPastTime(moonrise) ? 'past' : 'upcoming'}
        </div>
      </div>

      <div className="glass-panel p-5 bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border-indigo-500/20">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
            <Sunset className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <div className="text-[10px] text-indigo-300 uppercase font-medium tracking-wider">Moonset</div>
            <div className="text-[10px] text-indigo-400/70">when the moon disappears</div>
          </div>
        </div>

        <div className="text-3xl font-light text-white mb-1 tracking-tight">{moonset}</div>
        <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium ${
          isPastTime(moonset)
            ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
            : 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
        }`}>
          {isPastTime(moonset) ? 'past' : 'upcoming'}
        </div>
      </div>
    </div>
  );
}
