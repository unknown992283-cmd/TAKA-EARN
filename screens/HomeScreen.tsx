import React from 'react';
import { useAppContext } from '../AppContext';
import { EarnIcon, PlayIcon, CheckIcon } from '../components/Icons';

export const HomeScreen: React.FC<{ setTab: (t: string) => void }> = ({ setTab }) => {
  const { user, addPoints } = useAppContext();

  const handleDailyCheckIn = () => {
    addPoints(50, 'Daily Check-in');
    alert('You received 50 points for daily check-in!');
  };

  return (
    <div className="flex flex-col h-full bg-[#f8fafc] overflow-y-auto pb-32">
      {/* Premium Header/Balance Card */}
      <div className="p-6 pt-12 relative">
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-primary/10 to-transparent -z-10"></div>
        
        <div className="flex justify-between items-center mb-6 animate-fade-in-up">
          <div>
            <p className="text-gray-500 text-sm font-medium">Good day,</p>
            <h2 className="text-2xl font-poppins font-bold text-gray-900">{user?.name}</h2>
          </div>
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-purple-500 p-0.5 shadow-lg">
             <div className="w-full h-full bg-white rounded-full flex items-center justify-center font-bold text-primary">
               {user?.name.charAt(0).toUpperCase()}
             </div>
          </div>
        </div>

        {/* Glossy Credit Card Style Balance */}
        <div className="relative w-full h-48 rounded-3xl p-6 overflow-hidden shadow-[0_20px_40px_-15px_rgba(79,70,229,0.5)] bg-gradient-to-br from-gray-900 via-indigo-900 to-gray-900 text-white animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          {/* Glass reflections */}
          <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent"></div>
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary/30 rounded-full blur-2xl"></div>

          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-indigo-200 text-sm font-medium mb-1">Total Balance</p>
                <div className="flex items-baseline space-x-1">
                  <span className="text-3xl font-poppins font-bold tracking-tight">৳</span>
                  <span className="text-4xl font-poppins font-black tracking-tighter">{user?.balance.toFixed(2)}</span>
                </div>
              </div>
              <div className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center">
                <span className="text-yellow-400 mr-1.5">⭐</span>
                <span className="font-bold text-sm">{user?.points.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex items-center justify-between mt-auto">
              <div className="font-mono tracking-widest text-indigo-200/70 text-sm">
                **** **** **** {(user?.identifier.slice(-4)) || '0000'}
              </div>
              <button 
                onClick={() => setTab('wallet')}
                className="bg-white text-gray-900 px-5 py-2 rounded-xl font-bold text-sm shadow-[0_4px_15px_rgba(255,255,255,0.2)] hover:scale-105 transition-transform"
              >
                Withdraw
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 space-y-6">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <button 
            onClick={handleDailyCheckIn}
            className="glass-card p-5 rounded-2xl premium-shadow flex flex-col items-center justify-center hover:-translate-y-1 transition-transform group"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 text-white rounded-2xl flex items-center justify-center mb-3 shadow-lg shadow-green-200 group-hover:shadow-green-300 transition-shadow">
              <CheckIcon className="w-7 h-7" />
            </div>
            <span className="font-poppins font-bold text-gray-800">Daily Bonus</span>
          </button>

          <button 
            onClick={() => setTab('earn')}
            className="glass-card p-5 rounded-2xl premium-shadow flex flex-col items-center justify-center hover:-translate-y-1 transition-transform group"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-red-500 text-white rounded-2xl flex items-center justify-center mb-3 shadow-lg shadow-orange-200 group-hover:shadow-orange-300 transition-shadow">
              <PlayIcon className="w-7 h-7" />
            </div>
            <span className="font-poppins font-bold text-gray-800">Watch Ads</span>
          </button>
        </div>

        {/* Featured Tasks */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-poppins font-bold text-gray-900 text-lg">Featured Tasks</h3>
            <button onClick={() => setTab('earn')} className="text-primary font-semibold text-sm hover:underline">See All</button>
          </div>
          
          <div className="space-y-3">
            {[
              { id: 1, title: 'Complete your profile', pts: 100, tag: 'New', color: 'from-blue-400 to-indigo-500', shadow: 'shadow-blue-200' },
              { id: 2, title: 'Invite a friend', pts: 500, tag: 'Hot', color: 'from-pink-400 to-rose-500', shadow: 'shadow-pink-200' },
              { id: 3, title: 'Install Featured App', pts: 300, tag: 'Offer', color: 'from-purple-400 to-fuchsia-500', shadow: 'shadow-purple-200' },
            ].map((task) => (
              <div key={task.id} className="glass-card p-4 rounded-2xl premium-shadow flex items-center justify-between hover:bg-white/90 transition-colors cursor-pointer group">
                <div className="flex items-center">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 bg-gradient-to-br ${task.color} text-white shadow-lg ${task.shadow} group-hover:scale-105 transition-transform`}>
                    <EarnIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{task.title}</h4>
                    <span className="text-sm font-semibold text-primary">+{task.pts} Points</span>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-primary group-hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
