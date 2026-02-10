import React from 'react';
import { useAppContext } from '../AppContext';

export const ProfileScreen: React.FC = () => {
  const { user, logout, systemSettings } = useAppContext();

  const handleCopy = () => {
    if (user?.referralCode) {
       navigator.clipboard.writeText(user.referralCode);
       alert('Referral code copied!');
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#f8fafc] overflow-y-auto pb-32 relative">
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-primary/10 to-transparent -z-10"></div>
      
      <div className="p-6 pt-12 animate-fade-in-up">
        <h2 className="text-3xl font-poppins font-bold text-gray-900 mb-8">My Profile</h2>

        <div className="glass-card rounded-3xl premium-shadow p-8 flex flex-col items-center mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
          
          <div className="w-24 h-24 bg-gradient-to-tr from-primary to-purple-500 rounded-full p-1 shadow-[0_10px_25px_rgba(79,70,229,0.3)] mb-5">
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-4xl font-poppins font-bold text-primary">
              {user?.name.charAt(0).toUpperCase()}
            </div>
          </div>
          <h3 className="text-2xl font-poppins font-bold text-gray-900">{user?.name}</h3>
          <p className="text-gray-500 font-medium mb-6 bg-gray-100 px-4 py-1.5 rounded-full mt-2 tracking-wide">{user?.identifier}</p>
          
          <div className="w-full border-t border-gray-200/60 pt-6 flex justify-around text-center mt-2">
             <div className="flex flex-col items-center">
               <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center mb-2">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
               </div>
               <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Joined</p>
               <p className="font-bold text-gray-800">{new Date(user?.joinDate || Date.now()).toLocaleDateString()}</p>
             </div>
             <div className="w-px h-16 bg-gray-200/60"></div>
             <div className="flex flex-col items-center">
               <div className="w-10 h-10 rounded-full bg-green-50 text-green-500 flex items-center justify-center mb-2">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
               </div>
               <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Status</p>
               <p className="font-bold text-green-600">Verified</p>
             </div>
          </div>
        </div>

        {/* Premium Referral Banner */}
        <div className="bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 rounded-3xl premium-shadow p-8 text-white mb-8 relative overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="absolute -right-10 -top-10 text-9xl opacity-10 blur-sm">🎁</div>
          
          <div className="relative z-10">
            <h3 className="font-poppins font-black text-2xl mb-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">Invite & Earn ৳50!</h3>
            <p className="text-indigo-200 font-medium mb-6 leading-relaxed">Share your code with friends. Earn massive rewards when they make their first withdrawal.</p>
            
            <div className="bg-black/30 p-2 rounded-2xl flex items-center justify-between border border-white/10 backdrop-blur-md shadow-inner">
              <span className="font-mono font-bold text-lg ml-4 tracking-widest text-yellow-400">{user?.referralCode}</span>
              <button 
                onClick={handleCopy}
                className="bg-white text-gray-900 text-sm font-bold py-3 px-6 rounded-xl shadow-[0_4px_15px_rgba(255,255,255,0.2)] hover:scale-105 transition-transform"
              >
                COPY
              </button>
            </div>
          </div>
        </div>

        {/* Settings List */}
        <div className="glass-card rounded-3xl premium-shadow overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {[
            { icon: '📜', label: 'Terms & Conditions' },
            { icon: '🔒', label: 'Privacy Policy' },
            { icon: '🎧', label: 'Help & Support' },
          ].map((item, i) => (
            <div key={i} className="flex items-center p-5 border-b border-gray-100 cursor-pointer hover:bg-gray-50/50 transition-colors group">
              <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-xl mr-4 group-hover:bg-primary/10 group-hover:scale-110 transition-all">
                {item.icon}
              </div>
              <span className="flex-1 font-bold text-gray-700 group-hover:text-gray-900">{item.label}</span>
              <span className="text-gray-400 group-hover:text-primary transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
              </span>
            </div>
          ))}
          <button 
            onClick={logout}
            className="w-full flex items-center p-5 hover:bg-red-50/50 transition-colors group"
          >
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-xl mr-4 group-hover:scale-110 transition-transform">
              🚪
            </div>
            <span className="flex-1 font-bold text-red-600 text-left">Log Out</span>
          </button>
        </div>
        
        <p className="text-center text-xs text-gray-400 font-bold mt-8 tracking-widest uppercase">Version {systemSettings.appVersion}</p>
      </div>
    </div>
  );
};