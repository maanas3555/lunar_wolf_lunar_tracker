import { MoonIcon } from './MoonIcon';
import { getMoonPhaseFact } from '../utils/moonFacts';

interface CurrentPhaseProps {
  phase: string;
  illumination: number;
}

export function CurrentPhase({ phase, illumination }: CurrentPhaseProps) {
  const fact = getMoonPhaseFact(phase);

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
        <div className="h-8 w-px bg-slate-800/50 self-stretch"></div>
        <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          Current Moon Position
        </div>
      </div>

      <div className="relative flex items-center justify-center gap-6 mb-8">
        <MoonIcon phase={phase} size="large" illumination={illumination} />
        <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center animate-pulse-glow"></div>
      </div>

      <div className="text-center mb-8">
        <h2 className="text-5xl md:text-7xl font-light text-white tracking-tighter leading-[0.85]">
          {phase.toUpperCase()}
        </h2>
        <p className="mt-4 text-sm text-slate-500 font-medium uppercase tracking-widest">
          Illumination {illumination}%
        </p>
      </div>

      <div className="glass-panel p-5">
        <div className="flex items-start gap-3">
          <div className="w-2 h-2 rounded-full bg-purple-400 mt-2 flex-shrink-0"></div>
          <div className="text-left">
            <h3 className="font-semibold text-purple-300 mb-2 text-sm">{fact.title}</h3>
            <p className="text-slate-400 text-xs leading-relaxed">{fact.description}</p>
            {fact.significance && (
              <div className="mt-4 p-3 bg-purple-900/20 rounded-lg border border-l-2 border-purple-500/50">
                <p className="text-indigo-200 text-xs font-medium">{fact.significance}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
