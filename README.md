# Lunar Wolf Tracker

A modern, responsive lunar phase tracker built with React, TypeScript, Vite, and Tailwind CSS. Explore the current moon phase, track upcoming phases, view a 7-day forecast, browse a monthly lunar calendar, and check zodiac-based lunar luck — all from a dark, celestial-themed interface inspired by the wolf and moon aesthetic.

## Features

### Hero Section
- Wolf head silhouette logo within a circular frame
- "FIND ✦ THE PERFECT MOMENT" hero typography
- Current date display
- "STAR NOW" button to explore the tracker

### Current Phase
Displays the moon's current phase (New Moon, Waxing Crescent, First Quarter, Waxing Gibbous, Full Moon, Waning Gibbous, Last Quarter, Waning Crescent) with an accurate SVG-rendered moon icon that correctly shows waxing phases illuminated on the right and waning phases illuminated on the left. Includes illumination percentage, a progress bar through the current phase, time remaining until the next phase, and a moon phase fact with cultural significance.

### Phase Countdown
Shows a countdown to the next moon phase with current and next phase moon icons side by side, plus a phase progress bar and a "CHECK NEXT POSITION" button. Clicking the button reveals the time until the next phase and detailed next-phase information.

### Lunar Zodiac Luck
Select any of the 12 zodiac signs to view today's lunar influence, daily insight, category-based luck ratings (Love, Career, Money, Health, Social), and lucky elements (color, number, stone, element). Ratings are adjusted by the current moon phase modifier.

### Moon Times
View approximate moonrise and moonset times for the selected location, with "Upcoming" / "Past" status indicators based on the current time.

### 7-Day Forecast
A grid view showing the moon phase, date, weekday, and illumination percentage for the next 7 days, each with its own moon icon.

### Monthly Calendar
A full monthly calendar grid with moon phase icons and phase labels for each day. Navigate between months with previous/next arrows, and the current day is highlighted.

### Location
Displays the current tracking location (default: India) with latitude/longitude coordinates, and a refresh button to update the data.

### Star Field Background
An animated canvas star field with twinkling stars set behind a dark purple-to-blue celestial gradient background with animated glow curves and sparkles.

## Tech Stack

- **React 18** with TypeScript
- **Vite** (build tool and dev server)
- **Tailwind CSS** (styling)
- **lucide-react** (icons)
- **gh-pages** (deployment)

## Getting Started

### Prerequisites
Node.js (v18+) and npm.

### Install dependencies
```bash
npm install
```

### Run development server
```bash
npm run dev
```
The app will be available at `http://localhost:5173`.

### Build for production
```bash
npm run build
```
Output is written to the `dist/` directory.

### Preview production build
```bash
npm run preview
```

### Lint
```bash
npm run lint
```

## Project Structure

```
src/
  main.tsx              # React entry point
  App.tsx               # Main app shell, view routing, lunar data state
  index.css             # Tailwind directives + animation utilities
  vite-env.d.ts         # Vite type declarations
  components/
    LunarHeader.tsx     # Wolf logo hero, date, STAR NOW button, location
    CurrentPhase.tsx    # Current moon phase + fact
    PhaseCountdown.tsx  # Countdown to next phase + CHECK NEXT POSITION
    ZodiacLuck.tsx      # Zodiac sign luck selector
    ActionButtons.tsx   # Forecast / Calendar navigation
    MoonTimes.tsx       # Moonrise / moonset times
    ForecastView.tsx    # 7-day lunar forecast
    CalendarView.tsx    # Monthly lunar calendar
    StarField.tsx       # Animated star field canvas
    MoonIcon.tsx        # SVG moon phase icon (waxing/waning aware)
  utils/
    lunarCalculations.ts # Lunar phase, illumination, times, forecast, calendar math
    moonFacts.ts        # Moon phase descriptions and significance
    zodiacLuck.ts       # Zodiac sign data and luck ratings
```

## License

MIT