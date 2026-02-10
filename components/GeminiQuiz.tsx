import React, { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '../AppContext';
import { fetchDailyQuiz } from '../services/geminiService';
import { QuizQuestion } from '../types';

export const GeminiQuiz: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { addPoints } = useAppContext();
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const loadQuiz = async () => {
      setLoading(true);
      const data = await fetchDailyQuiz();
      if (isMounted) {
        setQuestions(data);
        setLoading(false);
      }
    };
    loadQuiz();
    return () => { isMounted = false; };
  }, []);

  const handleAnswer = (index: number) => {
    let newScore = score;
    if (index === questions[currentQ].correctIndex) {
      newScore += 1;
      setScore(newScore);
    }
    
    if (currentQ < questions.length - 1) {
      setCurrentQ(prev => prev + 1);
    } else {
      setFinished(true);
      // Award points (e.g., 50 per correct answer)
      if (newScore > 0) {
        addPoints(newScore * 50, `AI Quiz Reward (${newScore}/${questions.length})`);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex flex-col z-[100] backdrop-blur-sm p-4 justify-center items-center">
       <div className="bg-white rounded-2xl w-full max-w-md p-6 relative shadow-2xl">
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">✕</button>
          
          <div className="flex items-center mb-6">
            <span className="text-2xl mr-2">🤖</span>
            <h2 className="text-xl font-bold text-gray-800">AI Daily Quiz</h2>
          </div>

          {loading ? (
             <div className="flex flex-col items-center py-10">
               <div className="w-10 h-10 border-4 border-indigo-200 border-t-primary rounded-full animate-spin mb-4"></div>
               <p className="text-gray-500 font-medium text-sm">Gemini is generating questions...</p>
             </div>
          ) : finished ? (
             <div className="text-center py-6">
               <div className="text-5xl mb-4">{score === questions.length ? '🎉' : '👍'}</div>
               <h3 className="text-2xl font-bold text-gray-800 mb-2">Quiz Completed!</h3>
               <p className="text-gray-600 mb-6">You got {score} out of {questions.length} correct.</p>
               {score > 0 && (
                 <div className="bg-green-100 text-green-800 p-3 rounded-lg font-bold mb-6 inline-block">
                   Earned +{score * 50} Points
                 </div>
               )}
               <button 
                 onClick={onClose}
                 className="w-full bg-primary text-white font-bold py-3 rounded-xl shadow-md"
               >
                 Go Back
               </button>
             </div>
          ) : questions.length > 0 ? (
             <div>
                <div className="mb-4 flex justify-between text-sm text-gray-500 font-medium">
                  <span>Question {currentQ + 1} of {questions.length}</span>
                  <span>Score: {score}</span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-800 mb-6 leading-tight">
                  {questions[currentQ].question}
                </h3>

                <div className="space-y-3">
                  {questions[currentQ].options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleAnswer(i)}
                      className="w-full text-left p-4 rounded-xl border border-gray-200 hover:border-primary hover:bg-indigo-50 transition-colors"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
             </div>
          ) : null}
       </div>
    </div>
  );
};
