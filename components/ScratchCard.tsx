import React, { useState } from 'react';
import { useAppContext } from '../AppContext';

export const ScratchCard: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { addPoints, systemSettings } = useAppContext();
  const [isScratching, setIsScratching] = useState(false);
  const [scratched, setScratched] = useState(false);
  const [pointsWon, setPointsWon] = useState(0);

  const handleScratch = () => {
    if (scratched || isScratching) return;
    setIsScratching(true);

    setTimeout(() => {
      // Determine win based on admin settings
      const isWin = (Math.random() * 100) < systemSettings.scratchWinRate;
      let won = 0;
      if (isWin) {
         won = Math.floor(Math.random() * 41) + 10; // Win between 10-50 pts randomly if won
         addPoints(won, 'Scratch Card Reward');
      }
      
      setPointsWon(won);
      setIsScratching(false);
      setScratched(true);
    }, 1500); // simulate scratching time
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-sm p-6 flex flex-col items-center relative shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl">
          ✕
        </button>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Scratch & Win</h2>

        <div 
          onClick={handleScratch}
          className={`w-64 h-40 rounded-xl flex items-center justify-center cursor-pointer transition-all duration-500 relative overflow-hidden shadow-inner ${
            scratched ? 'bg-gray-100' : 'bg-gradient-to-br from-gray-300 to-gray-400'
          }`}
        >
           {/* Scratch Overlay Layer */}
           {!scratched && (
             <div className="absolute inset-0 bg-gray-400 opacity-90 flex items-center justify-center pointer-events-none">
                <span className="text-gray-100 font-bold text-lg drop-shadow">Click to Scratch</span>
             </div>
           )}

           {isScratching && (
             <div className="absolute inset-0 bg-gray-300 flex items-center justify-center z-10 animate-pulse">
                <span className="text-gray-500 font-medium">Scratching...</span>
             </div>
           )}

           {/* Result Layer */}
           {scratched && (
             <div className="text-center animate-fade-in z-0">
               {pointsWon > 0 ? (
                 <>
                   <div className="text-4xl mb-2">🎉</div>
                   <div className="text-2xl font-bold text-green-600">+{pointsWon} Points</div>
                 </>
               ) : (
                 <>
                   <div className="text-4xl mb-2">😢</div>
                   <div className="text-xl font-bold text-gray-500">Better luck next time!</div>
                 </>
               )}
             </div>
           )}
        </div>

        {scratched && (
          <button 
            onClick={onClose}
            className="w-full mt-8 py-3 rounded-xl font-bold text-white bg-primary hover:bg-indigo-700 shadow-md"
          >
            Collect & Close
          </button>
        )}
      </div>
    </div>
  );
};
