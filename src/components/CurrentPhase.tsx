import React from 'react';
import { MoonIcon } from './MoonIcon';
import { getMoonPhaseFact } from '../utils/moonFacts';

interface CurrentPhaseProps {
  phase: string;
  illumination: number;
}

export function CurrentPhase({ phase, illumination }: CurrentPhaseProps) {
  const fact = getMoonPhaseFact(phase);

  return (
    <div className="bg-slate-800/20 backdrop-blur-xl rounded-3xl border border-slate-700/30 p-8 relative overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-indigo-500/5 pointer-events-none"></div>
      
      <div className="relative z-10">
        <div className="text-center space-y-6">
          {/* Enhanced Moon Visualization */}
          <div className="flex justify-center">
            <div className="relative">
              <MoonIcon phase={phase} size="large" illumination={illumination} />
              {/* Subtle glow effect */}
              <div className="absolute inset-0 rounded-full bg-white/10 blur-2xl scale-150 opacity-30"></div>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">{phase}</h2>
            <div className="flex items-center justify-center space-x-4 text-slate-400">
              <span className="text-sm">Illumination</span>
              <div className="flex-1 max-w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-400 to-indigo-400 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${illumination}%` }}
                ></div>
              </div>
              <span className="text-sm font-medium text-white">{illumination}%</span>
            </div>
          </div>

          {/* Moon Phase Fact */}
          <div className="bg-slate-900/40 rounded-2xl p-6 border border-slate-600/30">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
              <div className="text-left">
                <h3 className="font-semibold text-purple-300 mb-2">{fact.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{fact.description}</p>
                {fact.significance && (
                  <div className="mt-3 p-3 bg-indigo-900/30 rounded-lg border-l-2 border-indigo-400">
                    <p className="text-indigo-200 text-sm font-medium">{fact.significance}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}