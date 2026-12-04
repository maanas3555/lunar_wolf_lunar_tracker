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
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#120a1a] to-[#0a0a1a]">
      <StarField />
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
