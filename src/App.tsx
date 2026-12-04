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
      <PhaseCountdown currentPhase={lunarData.currentPhase} nextPhase={lunarData.nextPhase} progress={lunarData.phaseProgress} />
      <MoonTimes moonrise={lunarData.moonrise} moonset={lunarData.moonset} />
      <ZodiacLuck />
      <ActionButtons onViewChange={setCurrentView} />
    </div>
  );

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#050508]">
      <StarField />
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-purple-600/20 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] bg-indigo-600/15 blur-[140px] rounded-full animate-[orbit_20s_linear_infinite]"></div>
        <div className="absolute top-1/2 right-1/6 w-[400px] h-[400px] bg-pink-600/10 blur-[90px] rounded-full"></div>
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
