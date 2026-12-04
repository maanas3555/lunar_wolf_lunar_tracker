export interface ZodiacSign {
  name: string;
  symbol: string;
  element: string;
  dates: string;
}

export interface LuckCategory {
  category: string;
  rating: number;
  message: string;
}

export interface ZodiacLuck {
  sign: string;
  dailyInsight: string;
  categories: LuckCategory[];
  luckyElements: {
    color: string;
    number: number;
    stone: string;
    element: string;
  };
}

export const zodiacSigns: ZodiacSign[] = [
  { name: 'Aries', symbol: '♈', element: 'Fire', dates: 'Mar 21 - Apr 19' },
  { name: 'Taurus', symbol: '♉', element: 'Earth', dates: 'Apr 20 - May 20' },
  { name: 'Gemini', symbol: '♊', element: 'Air', dates: 'May 21 - Jun 20' },
  { name: 'Cancer', symbol: '♋', element: 'Water', dates: 'Jun 21 - Jul 22' },
  { name: 'Leo', symbol: '♌', element: 'Fire', dates: 'Jul 23 - Aug 22' },
  { name: 'Virgo', symbol: '♍', element: 'Earth', dates: 'Aug 23 - Sep 22' },
  { name: 'Libra', symbol: '♎', element: 'Air', dates: 'Sep 23 - Oct 22' },
  { name: 'Scorpio', symbol: '♏', element: 'Water', dates: 'Oct 23 - Nov 21' },
  { name: 'Sagittarius', symbol: '♐', element: 'Fire', dates: 'Nov 22 - Dec 21' },
  { name: 'Capricorn', symbol: '♑', element: 'Earth', dates: 'Dec 22 - Jan 19' },
  { name: 'Aquarius', symbol: '♒', element: 'Air', dates: 'Jan 20 - Feb 18' },
  { name: 'Pisces', symbol: '♓', element: 'Water', dates: 'Feb 19 - Mar 20' }
];

const lunarInfluences = {
  'New Moon': {
    modifier: 0.2,
    message: 'New beginnings await you under the dark moon\'s influence.'
  },
  'Waxing Crescent': {
    modifier: 0.4,
    message: 'Growing lunar energy supports your expanding opportunities.'
  },
  'First Quarter': {
    modifier: 0.6,
    message: 'The half moon brings balance and decisive moments.'
  },
  'Waxing Gibbous': {
    modifier: 0.8,
    message: 'Approaching full moon amplifies your natural abilities.'
  },
  'Full Moon': {
    modifier: 1.0,
    message: 'Peak lunar energy illuminates all aspects of your life.'
  },
  'Waning Gibbous': {
    modifier: 0.8,
    message: 'The generous moon encourages sharing your success.'
  },
  'Last Quarter': {
    modifier: 0.6,
    message: 'Release and renewal energy flows through your sign.'
  },
  'Waning Crescent': {
    modifier: 0.4,
    message: 'Quiet lunar energy calls for reflection and rest.'
  }
};

const zodiacLuckData: Record<string, Omit<ZodiacLuck, 'sign' | 'dailyInsight'>> = {
  'Aries': {
    categories: [
      { category: 'Love', rating: 4, message: 'Passionate encounters and bold romantic moves are favored' },
      { category: 'Career', rating: 5, message: 'Leadership opportunities and new projects await your initiative' },
      { category: 'Money', rating: 3, message: 'Impulsive spending should be tempered with wise planning' },
      { category: 'Health', rating: 4, message: 'High energy levels support active pursuits and exercise' },
      { category: 'Social', rating: 4, message: 'Your natural charisma draws others to your dynamic presence' }
    ],
    luckyElements: {
      color: 'Crimson Red',
      number: 9,
      stone: 'Ruby',
      element: 'Fire'
    }
  },
  'Taurus': {
    categories: [
      { category: 'Love', rating: 5, message: 'Stable relationships deepen, and sensual pleasures are heightened' },
      { category: 'Career', rating: 4, message: 'Steady progress and financial growth through persistent effort' },
      { category: 'Money', rating: 5, message: 'Excellent day for investments and building long-term wealth' },
      { category: 'Health', rating: 3, message: 'Focus on comfort foods but maintain balance with gentle exercise' },
      { category: 'Social', rating: 3, message: 'Prefer intimate gatherings over large social events today' }
    ],
    luckyElements: {
      color: 'Emerald Green',
      number: 6,
      stone: 'Emerald',
      element: 'Earth'
    }
  },
  'Gemini': {
    categories: [
      { category: 'Love', rating: 4, message: 'Communication and mental connection strengthen romantic bonds' },
      { category: 'Career', rating: 4, message: 'Networking and collaborative projects bring unexpected opportunities' },
      { category: 'Money', rating: 2, message: 'Avoid impulsive purchases; focus on gathering financial information' },
      { category: 'Health', rating: 3, message: 'Mental stimulation is important, but don\'t neglect physical rest' },
      { category: 'Social', rating: 5, message: 'Your wit and charm make you the center of attention' }
    ],
    luckyElements: {
      color: 'Bright Yellow',
      number: 3,
      stone: 'Agate',
      element: 'Air'
    }
  },
  'Cancer': {
    categories: [
      { category: 'Love', rating: 5, message: 'Deep emotional connections and family bonds are strengthened' },
      { category: 'Career', rating: 3, message: 'Trust your intuition in professional decisions today' },
      { category: 'Money', rating: 4, message: 'Home-related investments and savings plans show promise' },
      { category: 'Health', rating: 4, message: 'Pay attention to emotional well-being and digestive health' },
      { category: 'Social', rating: 3, message: 'Prefer the comfort of close friends and family gatherings' }
    ],
    luckyElements: {
      color: 'Silver Moon',
      number: 2,
      stone: 'Moonstone',
      element: 'Water'
    }
  },
  'Leo': {
    categories: [
      { category: 'Love', rating: 5, message: 'Romance takes center stage with grand gestures and passion' },
      { category: 'Career', rating: 4, message: 'Creative projects and leadership roles bring recognition' },
      { category: 'Money', rating: 3, message: 'Generous spending on loved ones is rewarding but watch the budget' },
      { category: 'Health', rating: 5, message: 'Vitality and confidence boost your overall well-being' },
      { category: 'Social', rating: 5, message: 'You\'re the natural leader and entertainer in any group' }
    ],
    luckyElements: {
      color: 'Golden Orange',
      number: 1,
      stone: 'Sunstone',
      element: 'Fire'
    }
  },
  'Virgo': {
    categories: [
      { category: 'Love', rating: 3, message: 'Practical expressions of love and attention to detail matter most' },
      { category: 'Career', rating: 5, message: 'Organization and analytical skills lead to professional success' },
      { category: 'Money', rating: 4, message: 'Careful budgeting and practical investments show excellent returns' },
      { category: 'Health', rating: 4, message: 'Focus on nutrition, routine, and preventive health measures' },
      { category: 'Social', rating: 2, message: 'Prefer meaningful one-on-one conversations over large groups' }
    ],
    luckyElements: {
      color: 'Sage Green',
      number: 6,
      stone: 'Sapphire',
      element: 'Earth'
    }
  },
  'Libra': {
    categories: [
      { category: 'Love', rating: 5, message: 'Harmony and romance are beautifully balanced in relationships' },
      { category: 'Career', rating: 3, message: 'Diplomatic skills and aesthetic sense open new professional doors' },
      { category: 'Money', rating: 3, message: 'Balance between earning and spending creates financial harmony' },
      { category: 'Health', rating: 4, message: 'Focus on balance - moderate exercise and stress management' },
      { category: 'Social', rating: 5, message: 'Natural peacemaker who brings harmony to social situations' }
    ],
    luckyElements: {
      color: 'Soft Pink',
      number: 7,
      stone: 'Rose Quartz',
      element: 'Air'
    }
  },
  'Scorpio': {
    categories: [
      { category: 'Love', rating: 5, message: 'Intense, transformative connections and magnetic attraction' },
      { category: 'Career', rating: 4, message: 'Research, investigation, and deep work yield powerful results' },
      { category: 'Money', rating: 4, message: 'Hidden financial opportunities and joint resources are favorable' },
      { category: 'Health', rating: 3, message: 'Focus on detox, regeneration, and releasing emotional toxins' },
      { category: 'Social', rating: 3, message: 'Deep, meaningful connections preferred over superficial interactions' }
    ],
    luckyElements: {
      color: 'Deep Crimson',
      number: 8,
      stone: 'Obsidian',
      element: 'Water'
    }
  },
  'Sagittarius': {
    categories: [
      { category: 'Love', rating: 4, message: 'Adventure and freedom in love; long-distance romance is favored' },
      { category: 'Career', rating: 4, message: 'Teaching, travel, and international opportunities are highlighted' },
      { category: 'Money', rating: 2, message: 'Avoid overspending on travel or educational pursuits' },
      { category: 'Health', rating: 5, message: 'Outdoor activities and sports boost both mood and fitness' },
      { category: 'Social', rating: 4, message: 'Philosophical discussions and cultural exchanges inspire you' }
    ],
    luckyElements: {
      color: 'Royal Purple',
      number: 9,
      stone: 'Turquoise',
      element: 'Fire'
    }
  },
  'Capricorn': {
    categories: [
      { category: 'Love', rating: 3, message: 'Commitment and traditional values strengthen romantic foundations' },
      { category: 'Career', rating: 5, message: 'Authority, responsibility, and long-term planning bring success' },
      { category: 'Money', rating: 5, message: 'Excellent day for investments, savings, and financial planning' },
      { category: 'Health', rating: 3, message: 'Focus on bone health, structure, and maintaining discipline' },
      { category: 'Social', rating: 2, message: 'Professional networking more beneficial than casual socializing' }
    ],
    luckyElements: {
      color: 'Charcoal Gray',
      number: 10,
      stone: 'Garnet',
      element: 'Earth'
    }
  },
  'Aquarius': {
    categories: [
      { category: 'Love', rating: 3, message: 'Unconventional relationships and intellectual connections are favored' },
      { category: 'Career', rating: 4, message: 'Innovation, technology, and humanitarian causes bring opportunities' },
      { category: 'Money', rating: 3, message: 'Unusual income sources and group investments show potential' },
      { category: 'Health', rating: 4, message: 'Alternative healing methods and mental health focus are beneficial' },
      { category: 'Social', rating: 5, message: 'Group activities and community involvement energize you' }
    ],
    luckyElements: {
      color: 'Electric Blue',
      number: 11,
      stone: 'Amethyst',
      element: 'Air'
    }
  },
  'Pisces': {
    categories: [
      { category: 'Love', rating: 5, message: 'Dreamy, spiritual connections and unconditional love flow freely' },
      { category: 'Career', rating: 3, message: 'Creative and healing professions are especially favored today' },
      { category: 'Money', rating: 2, message: 'Avoid financial decisions when emotions run high' },
      { category: 'Health', rating: 4, message: 'Water therapy, meditation, and emotional healing are beneficial' },
      { category: 'Social', rating: 4, message: 'Compassionate nature draws others seeking comfort and understanding' }
    ],
    luckyElements: {
      color: 'Sea Green',
      number: 12,
      stone: 'Aquamarine',
      element: 'Water'
    }
  }
};

export function getZodiacLuck(sign: string): ZodiacLuck {
  const baseData = zodiacLuckData[sign];
  if (!baseData) {
    return {
      sign,
      dailyInsight: 'The stars offer guidance for those who seek their wisdom.',
      categories: [],
      luckyElements: { color: 'Silver', number: 7, stone: 'Quartz', element: 'Universal' }
    };
  }

  // Get current moon phase for lunar influence
  const moonPhases = ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous', 'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'];
  const currentPhase = moonPhases[Math.floor(Math.random() * moonPhases.length)];
  const lunarInfluence = lunarInfluences[currentPhase as keyof typeof lunarInfluences];

  const dailyInsight = `${lunarInfluence.message} The cosmic energies align beautifully with your ${sign} nature, bringing opportunities for growth and transformation.`;

  // Apply lunar modifier to ratings
  const modifiedCategories = baseData.categories.map(category => ({
    ...category,
    rating: Math.min(5, Math.max(1, Math.round(category.rating * (0.7 + lunarInfluence.modifier * 0.6))))
  }));

  return {
    sign,
    dailyInsight,
    categories: modifiedCategories,
    luckyElements: baseData.luckyElements
  };
}