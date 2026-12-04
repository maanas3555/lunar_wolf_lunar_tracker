import { useState } from 'react';
import { Star, Sparkles, Heart, DollarSign, Briefcase, Users } from 'lucide-react';
import { getZodiacLuck, zodiacSigns } from '../utils/zodiacLuck';

export function ZodiacLuck() {
  const [selectedSign, setSelectedSign] = useState<string>('');
  const [showLuck, setShowLuck] = useState(false);

  const handleSignSelect = (sign: string) => {
    setSelectedSign(sign);
    setShowLuck(true);
  };

  const luck = selectedSign ? getZodiacLuck(selectedSign) : null;

  const getLuckIcon = (category: string) => {
    switch (category) {
      case 'Love': return <Heart className="w-4 h-4 text-pink-400" />;
      case 'Career': return <Briefcase className="w-4 h-4 text-blue-400" />;
      case 'Money': return <DollarSign className="w-4 h-4 text-emerald-400" />;
      case 'Health': return <Sparkles className="w-4 h-4 text-purple-400" />;
      case 'Social': return <Users className="w-4 h-4 text-orange-400" />;
      default: return <Star className="w-4 h-4 text-yellow-400" />;
    }
  };

  const getStarRating = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-3 h-3 ${i < rating ? 'text-yellow-400 fill-current' : 'text-slate-700'}`} />
    ));
  };

  return (
    <div className="glass-card fade-in p-6">
      {!showLuck ? (
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="text-xs font-light text-purple-300 uppercase tracking-widest">MOON</div>
            <span className="w-px h-3 bg-purple-400 mx-1"></span>
            <span className="text-xs font-light text-white uppercase tracking-widest">CALENDAR</span>
          </div>
          <p className="text-sm text-slate-500 font-medium">
            Discover how today's lunar energy influences your zodiac fortune
          </p>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {zodiacSigns.map((sign) => (
              <button
                key={sign.name}
                onClick={() => handleSignSelect(sign.name)}
                className="glass-panel p-3 text-center hover:border-purple-500/60 hover:bg-slate-800/60 transition-all duration-300 group"
              >
                <div className="text-2xl mb-1 group-hover:scale-110 transition-transform duration-300">
                  {sign.symbol}
                </div>
                <div className="text-[10px] text-slate-400 group-hover:text-white transition-colors font-medium uppercase tracking-wider">
                  {sign.name}
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{zodiacSigns.find(s => s.name === selectedSign)?.symbol}</span>
              <div>
                <h4 className="font-light text-white text-xl tracking-tight uppercase">{selectedSign}</h4>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">Today's Lunar Influence</p>
              </div>
            </div>
            <button
              onClick={() => setShowLuck(false)}
              className="p-2 rounded-lg hover:bg-slate-800/60 transition-colors"
            >
              <Star className="w-4 h-4 text-slate-500 hover:text-white transition-colors" />
            </button>
          </div>

          {luck && (
            <>
              <div className="glass-panel p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="text-xs font-light text-purple-300 uppercase tracking-widest">MOON</div>
                  <span className="w-px h-2 bg-purple-400 mx-1"></span>
                  <span className="text-xs font-light text-white uppercase tracking-widest">INSIGHT</span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">{luck.dailyInsight}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {luck.categories.map((category, index) => (
                  <div key={index} className="glass-panel p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {getLuckIcon(category.category)}
                        <span className="font-medium text-white text-xs">{category.category}</span>
                      </div>
                      <div className="flex gap-1">
                        {getStarRating(category.rating)}
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-relaxed">{category.message}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-purple-900/30 to-indigo-900/30 rounded-xl p-4 border border-purple-500/30">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-4 h-4 text-yellow-400" />
                  <span className="font-medium text-white text-xs uppercase tracking-wider">lucky elements</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <div>
                    <span className="text-slate-500">color: </span>
                    <span className="text-white font-medium">{luck.luckyElements.color}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">number: </span>
                    <span className="text-white font-medium">{luck.luckyElements.number}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">stone: </span>
                    <span className="text-white font-medium">{luck.luckyElements.stone}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">element: </span>
                    <span className="text-white font-medium">{luck.luckyElements.element}</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
