// Accurate lunar calculation utilities using astronomical formulas
export interface LunarData {
  currentPhase: string;
  nextPhase: string;
  illumination: number;
  phaseProgress: number;
  timeToNextPhase: string;
  moonrise: string;
  moonset: string;
  age: number; // Moon age in days
}

export interface ForecastDay {
  date: string;
  fullDate: Date;
  phase: string;
  illumination: number;
  age: number;
}

export interface CalendarDay {
  date: Date;
  phase: string;
  illumination: number;
  age: number;
}

// Lunar cycle length in days
const LUNAR_CYCLE = 29.530588853;

// Known new moon reference point (January 6, 2000, 18:14 UTC)
const REFERENCE_NEW_MOON = new Date('2000-01-06T18:14:00.000Z');

/**
 * Calculate the number of days since the reference new moon
 */
function daysSinceReferenceNewMoon(date: Date): number {
  const timeDiff = date.getTime() - REFERENCE_NEW_MOON.getTime();
  return timeDiff / (1000 * 60 * 60 * 24);
}

/**
 * Calculate the current lunar age (days since last new moon)
 */
function calculateLunarAge(date: Date): number {
  const daysSinceRef = daysSinceReferenceNewMoon(date);
  return daysSinceRef % LUNAR_CYCLE;
}

/**
 * Calculate moon illumination percentage based on lunar age
 */
function calculateIllumination(lunarAge: number): number {
  // Illumination follows a cosine curve
  const phase = (lunarAge / LUNAR_CYCLE) * 2 * Math.PI;
  const illumination = (1 - Math.cos(phase)) / 2;
  return Math.round(illumination * 100);
}

/**
 * Determine moon phase name based on lunar age
 */
function getMoonPhaseName(lunarAge: number): string {
  const phaseAngle = (lunarAge / LUNAR_CYCLE) * 360;
  
  if (phaseAngle < 1 || phaseAngle > 359) {
    return 'New Moon';
  } else if (phaseAngle < 89) {
    return 'Waxing Crescent';
  } else if (phaseAngle < 91) {
    return 'First Quarter';
  } else if (phaseAngle < 179) {
    return 'Waxing Gibbous';
  } else if (phaseAngle < 181) {
    return 'Full Moon';
  } else if (phaseAngle < 269) {
    return 'Waning Gibbous';
  } else if (phaseAngle < 271) {
    return 'Last Quarter';
  } else {
    return 'Waning Crescent';
  }
}

/**
 * Get the next moon phase and time until it occurs
 */
function getNextPhaseInfo(lunarAge: number): { phase: string; daysUntil: number } {
  const phaseAngle = (lunarAge / LUNAR_CYCLE) * 360;
  
  let nextPhaseAngle: number;
  let nextPhaseName: string;
  
  if (phaseAngle < 90) {
    nextPhaseAngle = 90;
    nextPhaseName = 'First Quarter';
  } else if (phaseAngle < 180) {
    nextPhaseAngle = 180;
    nextPhaseName = 'Full Moon';
  } else if (phaseAngle < 270) {
    nextPhaseAngle = 270;
    nextPhaseName = 'Last Quarter';
  } else {
    nextPhaseAngle = 360;
    nextPhaseName = 'New Moon';
  }
  
  const angleUntilNext = nextPhaseAngle - phaseAngle;
  const daysUntilNext = (angleUntilNext / 360) * LUNAR_CYCLE;
  
  return {
    phase: nextPhaseName,
    daysUntil: daysUntilNext
  };
}

/**
 * Format time until next phase
 */
function formatTimeUntilNext(days: number): string {
  const totalHours = days * 24;
  const wholeDays = Math.floor(days);
  const hours = Math.floor(totalHours % 24);
  const minutes = Math.floor((totalHours % 1) * 60);
  
  if (wholeDays > 0) {
    return `${wholeDays}d ${hours}h ${minutes}m`;
  } else if (hours > 0) {
    return `${hours}h ${minutes}m`;
  } else {
    return `${minutes}m`;
  }
}

/**
 * Calculate moon rise and set times (simplified calculation)
 */
function calculateMoonTimes(date: Date, latitude: number, longitude: number): { moonrise: string; moonset: string } {
  // Simplified calculation - in a real app, you'd use more complex astronomical algorithms
  const lunarAge = calculateLunarAge(date);
  const phaseOffset = (lunarAge / LUNAR_CYCLE) * 24; // Hours offset from sun
  
  // Base times (approximate)
  const baseMoonrise = 6 + phaseOffset;
  const baseMoonset = 18 + phaseOffset;
  
  // Adjust for location (simplified)
  const latitudeAdjustment = (latitude - 40) * 0.1; // Rough adjustment
  
  const moonriseHour = (baseMoonrise + latitudeAdjustment) % 24;
  const moonsetHour = (baseMoonset + latitudeAdjustment) % 24;
  
  const formatTime = (hour: number): string => {
    const h = Math.floor(hour);
    const m = Math.floor((hour % 1) * 60);
    const period = h >= 12 ? 'PM' : 'AM';
    const displayHour = h === 0 ? 12 : h > 12 ? h - 12 : h;
    return `${displayHour}:${m.toString().padStart(2, '0')} ${period}`;
  };
  
  return {
    moonrise: formatTime(moonriseHour),
    moonset: formatTime(moonsetHour)
  };
}

export function getCurrentMoonPhase(): string {
  const now = new Date();
  const lunarAge = calculateLunarAge(now);
  return getMoonPhaseName(lunarAge);
}

export function getNextPhase(): string {
  const now = new Date();
  const lunarAge = calculateLunarAge(now);
  const nextPhaseInfo = getNextPhaseInfo(lunarAge);
  return nextPhaseInfo.phase;
}

export function getLunarData(date: Date, latitude: number = 20.5937, longitude: number = 78.9629): LunarData {
  const lunarAge = calculateLunarAge(date);
  const illumination = calculateIllumination(lunarAge);
  const currentPhase = getMoonPhaseName(lunarAge);
  const nextPhaseInfo = getNextPhaseInfo(lunarAge);
  const moonTimes = calculateMoonTimes(date, latitude, longitude);
  
  // Calculate phase progress (0-100% through current phase)
  const phaseAngle = (lunarAge / LUNAR_CYCLE) * 360;
  let phaseProgress: number;
  
  if (phaseAngle < 90) {
    phaseProgress = (phaseAngle / 90) * 100;
  } else if (phaseAngle < 180) {
    phaseProgress = ((phaseAngle - 90) / 90) * 100;
  } else if (phaseAngle < 270) {
    phaseProgress = ((phaseAngle - 180) / 90) * 100;
  } else {
    phaseProgress = ((phaseAngle - 270) / 90) * 100;
  }
  
  return {
    currentPhase,
    nextPhase: nextPhaseInfo.phase,
    illumination,
    phaseProgress: Math.round(phaseProgress),
    timeToNextPhase: formatTimeUntilNext(nextPhaseInfo.daysUntil),
    moonrise: moonTimes.moonrise,
    moonset: moonTimes.moonset,
    age: lunarAge
  };
}

export function get7DayForecast(): ForecastDay[] {
  const forecast: ForecastDay[] = [];
  const today = new Date();
  
  for (let i = 1; i <= 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    
    const lunarAge = calculateLunarAge(date);
    const illumination = calculateIllumination(lunarAge);
    const phase = getMoonPhaseName(lunarAge);
    
    forecast.push({
      date: date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      }),
      fullDate: date,
      phase,
      illumination,
      age: lunarAge
    });
  }
  
  return forecast;
}

export function getMonthlyCalendar(date: Date): (CalendarDay | null)[] {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startDate = new Date(firstDay);
  startDate.setDate(startDate.getDate() - firstDay.getDay());
  
  const calendar: (CalendarDay | null)[] = [];
  const currentDate = new Date(startDate);
  
  for (let i = 0; i < 42; i++) {
    if (currentDate.getMonth() === month) {
      const lunarAge = calculateLunarAge(currentDate);
      const illumination = calculateIllumination(lunarAge);
      const phase = getMoonPhaseName(lunarAge);
      
      calendar.push({
        date: new Date(currentDate),
        phase,
        illumination,
        age: lunarAge
      });
    } else {
      calendar.push(null);
    }
    
    currentDate.setDate(currentDate.getDate() + 1);
  }
  
  return calendar;
}

/**
 * Get the exact lunar age for today
 */
export function getCurrentLunarAge(): number {
  return calculateLunarAge(new Date());
}

/**
 * Check if today is a special lunar event
 */
export function getTodaysLunarEvent(): string | null {
  const lunarAge = calculateLunarAge(new Date());
  const phaseAngle = (lunarAge / LUNAR_CYCLE) * 360;
  
  if (Math.abs(phaseAngle) < 1 || Math.abs(phaseAngle - 360) < 1) {
    return 'New Moon - Perfect for new beginnings';
  } else if (Math.abs(phaseAngle - 180) < 1) {
    return 'Full Moon - Peak lunar energy';
  } else if (Math.abs(phaseAngle - 90) < 1) {
    return 'First Quarter - Time for action';
  } else if (Math.abs(phaseAngle - 270) < 1) {
    return 'Last Quarter - Time for release';
  }
  
  return null;
}