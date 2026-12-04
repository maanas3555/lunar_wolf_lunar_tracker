import { useState, useEffect } from 'react';
import { LunarHeader } from './components/LunarHeader';
import { CurrentPhase } from './components/CurrentPhase';
import { PhaseCountdown } from './components/PhaseCountdown';
import { ZodiacLuck } from './components/ZodiacLuck';
import { ActionButtons } from './components/ActionButtons';
import { MoonTimes } from './components/MoonTimes';
import { ForecastView } from './components/ForecastView';
import { CalendarView } from './components/CalendarView';
import { StarField } from './components/StarField';
import { getLunarData } from './utils/lunarCalculations';

export type ViewType = 'main' | 'forecast' | 'calendar';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('main');
  const [location, setLocation] = useState({
    name: 'India',
    lat: 20.5937,
    lng: 78.9629,
  });
  const [lunarData, setLunarData] = useState(getLunarData(new Date(), location.lat));

  useEffect(() => {
    const interval = setInterval(() => {
      setLunarData(getLunarData(new Date(), location.lat));
    }, 60000);

    return () => clearInterval(interval);
  }, [location]);

  useEffect(() => {
    setLunarData(getLunarData(new Date(), location.lat));
  }, [location]);

  const renderMain = () => (
    <div className="space-y-8">
      <CurrentPhase phase={lunarData.currentPhase} illumination={lunarData.illumination} />
      <PhaseCountdown currentPhase={lunarData.currentPhase} nextPhase={lunarData.nextPhase} timeToNext={lunarData.timeToNextPhase} progress={lunarData.phaseProgress} />
      <MoonTimes moonrise={lunarData.moonrise} moonset={lunarData.moonset} />
      <ZodiacLuck />
      <ActionButtons onViewChange={setCurrentView} />
    </div>
  );

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-[#0b0c1a] via-[#120a2e] to-[#0f0c29]">
      <StarField />
      <div className="absolute inset-0 -z-10">
        {/* Glowing curved accent lines matching mockup */}
        <div className="absolute top-1/3 left-1/10 w-full h-full border-t border-purple-500/20 rounded-[50%/10%] rotate-12 animate-[orbit_25s_linear_infinite]"></div>
        <div className="absolute bottom-1/4 right-1/10 w-full h-full border-b border-indigo-500/15 rounded-[60%/15%] rotate-6 animate-[orbit-reverse_35s_linear_infinite]"></div>
        <div className="absolute top-1/5 left-1/5 w-full h-full border-t border-pink-500/10 rounded-[40%/8%] rotate-18 animate-[orbit_20s_linear_infinite]"></div>
        {/* Sparkle dots */}
        <div className="absolute top-20 left-40 w-1 h-1 bg-white rounded-full blur-sm opacity-70 animate-pulse"></div>
        <div className="absolute top-40 right-60 w-[0.5px] h-[0.5px] bg-white rounded-full blur opacity-50 animate-[twinkle_4s_ease-in-out_infinite]"></div>
        <div className="absolute top-60 left-70 w-1 h-1 bg-white rounded-full blur-sm opacity-60 animate-pulse delay-200"></div>
        <div className="absolute bottom-30 left-20 w-[0.5px] h-[0.5px] bg-white rounded-full blur opacity-80 animate-[twinkle_6s_ease-in-out_infinite] delay-400"></div>
        <div className="absolute bottom-10 right-20 w-1 h-1 bg-purple-300/80 rounded-full blur-sm opacity-60"></div>
      </div>
      <div className="relative z-10 min-h-screen flex flex-col">
        <LunarHeader currentView={currentView} location={location} onLocationChange={setLocation} />
        <main className="flex-1 container mx-auto px-4 py-6">
          <div className="space-y-8">
            {currentView === 'main' ? renderMain() : currentView === 'forecast' ? <ForecastView onBack={() => setCurrentView('main')} /> : <CalendarView onBack={() => setCurrentView('main')} />}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
