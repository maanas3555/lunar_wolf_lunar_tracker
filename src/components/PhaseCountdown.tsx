import { MoonIcon } from './MoonIcon';

interface PhaseCountdownProps {
  currentPhase: string;
  nextPhase: string;
  progress: number;
}

export function PhaseCountdown({ currentPhase, nextPhase, progress }: PhaseCountdownProps) {
  return (
    <div className="glass-card fade-in p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
            {new Date().toLocaleDateString('en-US', { day: 'numeric' })}
          </div>
          <div>
            <div className="text-[10px] text-purple-400 uppercase font-bold tracking-wider">
              {new Date().toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}
            </div>
          </div>
        </div>
        <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          Current Moon Position
        </div>
      </div>

      <div className="relative flex items-center justify-center gap-6 mb-8">
        <MoonIcon phase={currentPhase} size="medium" illumination={progress} />
        <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center animate-pulse-glow"></div>
      </div>

      <div className="text-center mb-8">
        <h2 className="text-5xl md:text-7xl font-light text-white tracking-tighter leading-[0.85]">
          {currentPhase.toUpperCase()}
        </h2>
        <p className="mt-4 text-sm text-slate-500 font-medium uppercase tracking-widest">
          Illumination {progress}%
        </p>
      </div>

      {/* Check Next Position Button */}
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-purple-900/30 to-indigo-900/30 border border-purple-500/30 p-1">
        <button
          className="relative flex w-full items-center justify-center gap-2 rounded-[1.75rem] border border-transparent bg-transparent px-6 py-4 text-left text-sm font-medium text-white transition-colors hover:text-purple-300 focus:outline-none"
        >
          <MoonIcon phase={nextPhase} size="small" illumination={progress} />
          <span className="font-light uppercase tracking-widest">
            check ✦ next position
          </span>
        </button>
      </div>
    </div>
  );
}
