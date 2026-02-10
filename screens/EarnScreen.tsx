import React, { useState } from 'react';
import { SpinWheel } from '../components/SpinWheel';
import { GeminiQuiz } from '../components/GeminiQuiz';
import { ScratchCard } from '../components/ScratchCard';
import { useAppContext } from '../AppContext';

export const EarnScreen: React.FC = () => {
  const { addPoints, systemSettings } = useAppContext();
  const [showSpin, setShowSpin] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showScratch, setShowScratch] = useState(false);
  const [adLoading, setAdLoading] = useState(false);

  const handleWatchAd = () => {
    setAdLoading(true);
    setTimeout(() => {
      setAdLoading(false);
      const isWin = (Math.random() * 100) < systemSettings.adWinRate;
      
      if (isWin) {
        const min = systemSettings.adMinPoints;
        const max = systemSettings.adMaxPoints;
        const pts = Math.floor(Math.random() * (max - min + 1)) + min;
        addPoints(pts, `Watched ${systemSettings.activeAdNetwork} Ad`);
        alert(`Thanks for watching! +${pts} points from ${systemSettings.activeAdNetwork}`);
      } else {
        alert('Thanks for watching! Better luck next time (No points won).');
      }
    }, 2000);
  };

  const allCategories = [
    {
      id: 'quiz',
      title: 'AI Trivia Quiz',
      desc: 'Smart questions by Gemini',
      icon: '🧠',
      gradient: 'from-purple-400 to-indigo-500',
      shadow: 'shadow-purple-200',
      action: () => setShowQuiz(true),
      enabled: systemSettings.tasksEnabled.quiz
    },
    {
      id: 'spin',
      title: 'Spin & Win',
      desc: 'Try your luck every hour',
      icon: '🎡',
      gradient: 'from-orange-400 to-red-500',
      shadow: 'shadow-orange-200',
      action: () => setShowSpin(true),
      enabled: systemSettings.tasksEnabled.spin
    },
    {
      id: 'scratch',
      title: 'Scratch Cards',
      desc: 'Scratch & win instantly',
      icon: '🎫',
      gradient: 'from-teal-400 to-emerald-500',
      shadow: 'shadow-teal-200',
      action: () => setShowScratch(true),
      enabled: systemSettings.tasksEnabled.scratch
    },
    {
      id: 'video',
      title: 'Watch Ad Video',
      desc: `Powered by ${systemSettings.activeAdNetwork}`,
      icon: '📺',
      gradient: 'from-blue-400 to-cyan-500',
      shadow: 'shadow-blue-200',
      action: handleWatchAd,
      loading: adLoading,
      enabled: systemSettings.tasksEnabled.video
    }
  ];

  const visibleCategories = allCategories.filter(c => c.enabled);

  return (
    <div className="flex flex-col h-full bg-[#f8fafc] overflow-y-auto pb-32 relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
      
      <div className="p-6 pt-12">
        <h2 className="text-3xl font-poppins font-bold text-gray-900 mb-2 animate-fade-in-up">Earn Points</h2>
        <p className="text-gray-500 font-medium mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>Complete tasks to grow your balance.</p>

        {visibleCategories.length === 0 ? (
          <div className="text-center p-8 glass-card rounded-3xl premium-shadow">
             <span className="text-4xl">📭</span>
             <h3 className="text-lg font-bold mt-4 text-gray-800">No tasks available</h3>
             <p className="text-gray-500 mt-2 text-sm">Please check back later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {visibleCategories.map(cat => (
              <button 
                key={cat.id}
                onClick={cat.action}
                disabled={cat.loading}
                className="glass-card p-5 rounded-3xl premium-shadow flex items-center text-left hover:-translate-y-1 transition-all duration-300 group"
              >
                 <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mr-5 bg-gradient-to-br ${cat.gradient} text-white shadow-lg ${cat.shadow} group-hover:scale-110 transition-transform`}>
                   {cat.icon}
                 </div>
                 <div className="flex-1">
                   <h3 className="font-poppins font-bold text-gray-900 text-lg">{cat.title}</h3>
                   <p className="text-sm text-gray-500 font-medium mt-0.5">{cat.desc}</p>
                 </div>
                 {cat.loading ? (
                    <div className="w-8 h-8 border-3 border-gray-200 border-t-primary rounded-full animate-spin"></div>
                 ) : (
                    <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-primary group-hover:text-white transition-colors shadow-inner">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                 )}
              </button>
            ))}
          </div>
        )}

        {/* Offerwalls Placeholder */}
        {systemSettings.tasksEnabled.offers && (
          <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <h3 className="font-poppins font-bold text-gray-900 mb-4 mt-10">Exclusive Offers</h3>
            <div className="relative overflow-hidden rounded-3xl p-8 premium-shadow bg-gradient-to-br from-indigo-900 via-primaryDark to-purple-900 text-center">
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500/30 rounded-full blur-2xl"></div>
              
              <div className="relative z-10">
                <div className="text-5xl mb-4 animate-float">🎁</div>
                <h4 className="font-poppins font-bold text-white text-2xl mb-2">High Paying Offers</h4>
                <p className="text-indigo-200 font-medium mb-6">Install apps & play games to earn massive rewards instantly.</p>
                <button className="bg-white text-gray-900 font-poppins font-bold py-3 px-8 rounded-xl w-full shadow-[0_5px_15px_rgba(255,255,255,0.3)] hover:scale-105 transition-transform">
                  Explore Offerwalls
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {showSpin && <SpinWheel onClose={() => setShowSpin(false)} />}
      {showScratch && <ScratchCard onClose={() => setShowScratch(false)} />}
      {showQuiz && <GeminiQuiz onClose={() => setShowQuiz(false)} />}
    </div>
  );
};
