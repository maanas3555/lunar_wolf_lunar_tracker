import React, { useState, useEffect } from 'react';
import { LunarHeader } from './components/LunarHeader';
import { CurrentPhase } from './components/CurrentPhase';
import { PhaseCountdown } from './components/PhaseCountdown';
import { ZodiacLuck } from './components/ZodiacLuck';
import { ActionButtons } from './components/ActionButtons';
import { MoonTimes } from './components/MoonTimes';
import { ForecastView } from './components/ForecastView';
import { CalendarView } from './components/CalendarView';
import { StarField } from './components/StarField';
import { getCurrentMoonPhase, getNextPhase, getLunarData } from './utils/lunarCalculations';

export type ViewType = 'main' | 'forecast' | 'calendar';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('main');
  const [location, setLocation] = useState({ 
    name: 'India', 
    lat: 20.5937, 
    lng: 78.9629 
  });
  const [lunarData, setLunarData] = useState(getLunarData(new Date(), 20.5937, 78.9629));

  useEffect(() => {
    const interval = setInterval(() => {
      setLunarData(getLunarData(new Date(), location.lat, location.lng));
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [location]);

  // Update lunar data when location changes
  useEffect(() => {
    setLunarData(getLunarData(new Date(), location.lat, location.lng));
  }, [location]);

  const renderView = () => {
    switch (currentView) {
      case 'forecast':
        return <ForecastView onBack={() => setCurrentView('main')} />;
      case 'calendar':
        return <CalendarView onBack={() => setCurrentView('main')} />;
      default:
        return (
          <div className="space-y-8">
            <CurrentPhase 
              phase={lunarData.currentPhase}
              illumination={lunarData.illumination}
            />
            <PhaseCountdown 
              currentPhase={lunarData.currentPhase}
              nextPhase={lunarData.nextPhase}
              timeToNext={lunarData.timeToNextPhase}
              progress={lunarData.phaseProgress}
            />
            <ZodiacLuck />
            <ActionButtons onViewChange={setCurrentView} />
            <MoonTimes 
              location={location}
              moonrise={lunarData.moonrise}
              moonset={lunarData.moonset}
            />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-indigo-950 via-purple-950 to-slate-900">
      <StarField />
      <div className="relative z-10 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <LunarHeader 
            currentView={currentView}
            location={location}
            onLocationChange={setLocation}
          />
          <div className="mt-8">
            {renderView()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;