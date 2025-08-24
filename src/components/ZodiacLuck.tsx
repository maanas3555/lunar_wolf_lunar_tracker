import React, { useState } from 'react';
import { Star, Sparkles, Heart, DollarSign, Briefcase, Users } from 'lucide-react';
import { getZodiacLuck, zodiacSigns } from '../utils/zodiacLuck';

export function ZodiacLuck() {
  const [selectedSign, setSelectedSign] = useState('');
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
      case 'Money': return <DollarSign className="w-4 h-4 text-green-400" />;
      case 'Health': return <Sparkles className="w-4 h-4 text-purple-400" />;
      case 'Social': return <Users className="w-4 h-4 text-orange-400" />;
      default: return <Star className="w-4 h-4 text-yellow-400" />;
    }
  };

  const getStarRating = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`w-3 h-3 ${i < rating ? 'text-yellow-400 fill-current' : 'text-slate-600'}`} 
      />
    ));
  };

  return (
    <div className="bg-slate-800/20 backdrop-blur-xl rounded-2xl border border-slate-700/30 p-6">
      <div className="flex items-center space-x-3 mb-6">
        <Sparkles className="w-5 h-5 text-purple-400" />
        <h3 className="text-xl font-semibold text-white">Lunar Zodiac Luck</h3>
      </div>

      {!showLuck ? (
        <div>
          <p className="text-slate-300 mb-6 text-center">
            Discover how today's lunar energy influences your zodiac fortune
          </p>
          
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {zodiacSigns.map((sign) => (
              <button
                key={sign.name}
                onClick={() => handleSignSelect(sign.name)}
                className="group p-3 bg-slate-900/40 hover:bg-slate-800/60 rounded-xl border border-slate-600/30 hover:border-purple-500/50 transition-all duration-300 text-center"
              >
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {sign.symbol}
                </div>
                <div className="text-xs text-slate-400 group-hover:text-white transition-colors">
                  {sign.name}
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-3xl">{zodiacSigns.find(s => s.name === selectedSign)?.symbol}</span>
              <div>
                <h4 className="text-lg font-semibold text-white">{selectedSign}</h4>
                <p className="text-sm text-slate-400">Today's Lunar Influence</p>
              </div>
            </div>
            <button
              onClick={() => setShowLuck(false)}
              className="px-4 py-2 bg-purple-600/20 hover:bg-purple-600/30 rounded-lg border border-purple-500/30 text-sm text-purple-300 transition-colors"
            >
              Change Sign
            </button>
          </div>

          {luck && (
            <>
              <div className="bg-slate-900/40 rounded-xl p-4 border border-slate-600/30">
                <h5 className="font-medium text-white mb-2">Daily Insight</h5>
                <p className="text-slate-300 text-sm leading-relaxed">{luck.dailyInsight}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {luck.categories.map((category, index) => (
                  <div key={index} className="bg-slate-900/40 rounded-xl p-4 border border-slate-600/30">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        {getLuckIcon(category.category)}
                        <span className="font-medium text-white text-sm">{category.category}</span>
                      </div>
                      <div className="flex space-x-1">
                        {getStarRating(category.rating)}
                      </div>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">{category.message}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-purple-900/30 to-indigo-900/30 rounded-xl p-4 border border-purple-500/30">
                <div className="flex items-center space-x-2 mb-2">
                  <Star className="w-4 h-4 text-yellow-400" />
                  <span className="font-medium text-white text-sm">Lucky Elements</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-400">Color: </span>
                    <span className="text-white font-medium">{luck.luckyElements.color}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Number: </span>
                    <span className="text-white font-medium">{luck.luckyElements.number}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Stone: </span>
                    <span className="text-white font-medium">{luck.luckyElements.stone}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Element: </span>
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