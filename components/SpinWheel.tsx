import React, { useState } from 'react';
import { useAppContext } from '../AppContext';

export const SpinWheel: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { addPoints, systemSettings } = useAppContext();
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const [rotation, setRotation] = useState(0);

  const segments = [10, 50, 0, 100, 20, 5];
  const sliceAngle = 360 / segments.length;

  const spin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setResult(null);

    // Use admin configured win rate
    const isWin = (Math.random() * 100) < systemSettings.spinWinRate;
    
    let prizeIndex;
    if (isWin) {
      // Pick a random index that is NOT 0
      const winningIndices = [0, 1, 3, 4, 5];
      prizeIndex = winningIndices[Math.floor(Math.random() * winningIndices.length)];
    } else {
      // Force pick 0
      prizeIndex = 2; // Index of '0' in segments array
    }

    const prize = segments[prizeIndex];

    // Calculate rotation to land on the prize
    const extraSpins = 5 * 360;
    const targetAngle = extraSpins + (360 - (prizeIndex * sliceAngle)) - (sliceAngle / 2);

    setRotation(targetAngle);

    setTimeout(() => {
      setIsSpinning(false);
      setResult(prize);
      if (prize > 0) {
        addPoints(prize, `Spin Wheel Prize`);
      }
    }, 4000); // 4 seconds animation
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-sm p-6 flex flex-col items-center relative shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl">
          ✕
        </button>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Spin & Win</h2>

        <div className="relative w-64 h-64 mb-8">
          {/* Arrow */}
          <div className="absolute top-0 left-1/2 -ml-3 -mt-4 w-0 h-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-red-500 z-10" />

          {/* Wheel */}
          <div 
            className="w-full h-full rounded-full border-4 border-indigo-600 overflow-hidden relative shadow-inner"
            style={{ 
              transform: `rotate(${rotation}deg)`, 
              transition: isSpinning ? 'transform 4s cubic-bezier(0.175, 0.885, 0.32, 1.275)' : 'none'
            }}
          >
             {/* Better visual with conic gradient */}
             <div 
               className="absolute inset-0" 
               style={{
                 background: `conic-gradient(
                   #4F46E5 0deg 60deg, #818CF8 60deg 120deg, 
                   #4F46E5 120deg 180deg, #818CF8 180deg 240deg, 
                   #4F46E5 240deg 300deg, #818CF8 300deg 360deg
                 )`
               }}
             />

             {/* Values on wheel */}
             {segments.map((val, i) => {
               const angle = i * sliceAngle + (sliceAngle / 2);
               return (
                 <div 
                   key={i} 
                   className="absolute w-full h-full text-white font-bold text-xl flex justify-center pt-4 drop-shadow-md"
                   style={{ transform: `rotate(${angle}deg)` }}
                 >
                   {val}
                 </div>
               );
             })}
             
             {/* Center dot */}
             <div className="absolute top-1/2 left-1/2 w-8 h-8 -ml-4 -mt-4 bg-white rounded-full border-4 border-indigo-200 z-20 shadow-md"/>
          </div>
        </div>

        {result !== null && (
          <div className="mb-4 animate-bounce">
            {result > 0 ? (
              <span className="text-xl font-bold text-green-600">You won {result} Points!</span>
            ) : (
              <span className="text-xl font-bold text-gray-500">Oops, try again!</span>
            )}
          </div>
        )}

        <button 
          onClick={spin}
          disabled={isSpinning}
          className={`w-full py-3 rounded-xl font-bold text-white shadow-md transition-all ${
            isSpinning ? 'bg-gray-400' : 'bg-primary hover:bg-indigo-700 active:scale-95'
          }`}
        >
          {isSpinning ? 'SPINNING...' : 'SPIN NOW'}
        </button>
      </div>
    </div>
  );
};
