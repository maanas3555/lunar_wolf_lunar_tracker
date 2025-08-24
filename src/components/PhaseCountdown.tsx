import React from 'react';
import { Clock } from 'lucide-react';
import { MoonIcon } from './MoonIcon';

interface PhaseCountdownProps {
  currentPhase: string;
  nextPhase: string;
  timeToNext: string;
  progress: number;
}

export function PhaseCountdown({ currentPhase, nextPhase, timeToNext, progress }: PhaseCountdownProps) {
  return (
    <div className="bg-slate-800/20 backdrop-blur-xl rounded-2xl border border-slate-700/30 p-6">
      <div className="flex items-center space-x-3 mb-6">
        <Clock className="w-5 h-5 text-indigo-400" />
        <h3 className="text-xl font-semibold text-white">Next Phase Countdown</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        {/* Current Phase */}
        <div className="text-center space-y-3">
          <MoonIcon phase={currentPhase} size="medium" illumination={progress} />
          <div>
            <div className="text-sm text-slate-400">Current</div>
            <div className="font-medium text-white">{currentPhase}</div>
          </div>
        </div>

        {/* Countdown */}
        <div className="text-center space-y-3">
          <div className="flex items-center justify-center">
            <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent"></div>
            <div className="mx-3 text-purple-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent"></div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-white">{timeToNext}</div>
            <div className="text-sm text-slate-400">remaining</div>
          </div>
        </div>

        {/* Next Phase */}
        <div className="text-center space-y-3">
          <MoonIcon phase={nextPhase} size="medium" illumination={0} />
          <div>
            <div className="text-sm text-slate-400">Next</div>
            <div className="font-medium text-white">{nextPhase}</div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-6 space-y-2">
        <div className="flex justify-between text-sm text-slate-400">
          <span>Phase Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 rounded-full transition-all duration-1000 ease-out relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
}