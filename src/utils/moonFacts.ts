interface MoonPhaseFact {
  title: string;
  description: string;
  significance?: string;
}

const moonPhaseFacts: Record<string, MoonPhaseFact> = {
  'New Moon': {
    title: 'The Dark Moon',
    description: 'During a new moon, the moon is positioned between Earth and the Sun, making it invisible from Earth. This phase represents new beginnings and is perfect for setting intentions.',
    significance: 'Ancient cultures saw this as a time of renewal and fresh starts. It\'s considered the ideal moment for planting seeds, both literally and metaphorically.'
  },
  'Waxing Crescent': {
    title: 'The Growing Light',
    description: 'A thin sliver of the moon becomes visible as it begins its journey toward fullness. This phase symbolizes growth, intention, and hope.',
    significance: 'Farmers traditionally used this phase to plant crops that grow above ground. It\'s a time of building momentum and taking initial action on new projects.'
  },
  'First Quarter': {
    title: 'The Half Moon',
    description: 'Exactly half of the moon is illuminated, creating a perfect half-circle in the sky. This phase represents decision-making and overcoming challenges.',
    significance: 'This phase is associated with strength and determination. It\'s considered an optimal time for making important decisions and pushing through obstacles.'
  },
  'Waxing Gibbous': {
    title: 'The Approaching Fullness',
    description: 'More than half but not yet fully illuminated, the moon continues growing toward completeness. This phase embodies refinement and patience.',
    significance: 'A time for fine-tuning, editing, and perfecting. Ancient astronomers noted this phase for its intense gravitational pull, affecting both tides and human emotions.'
  },
  'Full Moon': {
    title: 'The Illuminated Orb',
    description: 'The moon appears as a complete, brilliant circle, fully illuminated by the Sun. This phase represents culmination, clarity, and peak energy.',
    significance: 'The most celebrated lunar phase across cultures, associated with heightened intuition, harvest time, and powerful manifestation energy.'
  },
  'Waning Gibbous': {
    title: 'The Giving Moon',
    description: 'After fullness, the moon begins to release its light, symbolizing gratitude, sharing, and giving back. This phase encourages reflection on achievements.',
    significance: 'Known as the "Teacher Moon," this phase is perfect for sharing knowledge, expressing gratitude, and preparing for the next cycle of growth.'
  },
  'Last Quarter': {
    title: 'The Releasing Moon',
    description: 'Half illuminated but decreasing, this phase represents letting go, forgiveness, and breaking bad habits. It\'s a time of conscious release.',
    significance: 'Traditionally used for banishing rituals and releasing what no longer serves. It encourages clearing mental and physical clutter.'
  },
  'Waning Crescent': {
    title: 'The Surrendering Moon',
    description: 'A thin crescent appears before the moon disappears entirely, symbolizing surrender, rest, and preparation for renewal.',
    significance: 'The final phase before rebirth, encouraging rest, reflection, and spiritual preparation. Ancient traditions used this time for meditation and inner work.'
  }
};

export function getMoonPhaseFact(phase: string): MoonPhaseFact {
  return moonPhaseFacts[phase] || {
    title: 'Mysterious Moon',
    description: 'The moon continues its eternal dance through the cosmos, influencing tides, emotions, and the rhythm of life on Earth.',
    significance: 'Every lunar phase offers unique energy and opportunities for growth and reflection.'
  };
}