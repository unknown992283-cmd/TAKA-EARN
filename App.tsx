import React, { useState } from 'react';
import { useAppContext } from './AppContext';
import { BottomNav } from './components/BottomNav';
import { LoginScreen } from './screens/LoginScreen';
import { HomeScreen } from './screens/HomeScreen';
import { EarnScreen } from './screens/EarnScreen';
import { WalletScreen } from './screens/WalletScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { AdminScreen } from './screens/AdminScreen';

const App: React.FC = () => {
  const { user, systemSettings } = useAppContext();
  const [currentTab, setCurrentTab] = useState('home');

  if (!user) {
    return (
      <div className="w-full max-w-md mx-auto h-[100dvh] sm:h-[850px] sm:my-10 bg-slate-50 relative overflow-hidden shadow-2xl sm:rounded-[3rem] border-0 sm:border-[12px] sm:border-gray-900">
        <LoginScreen />
      </div>
    );
  }

  // If system is in maintenance mode and user is not admin
  if (systemSettings.maintenanceMode && !user.isAdmin) {
    return (
      <div className="w-full max-w-md mx-auto h-[100dvh] sm:h-[850px] sm:my-10 bg-slate-50 relative flex flex-col items-center justify-center p-8 text-center shadow-2xl sm:rounded-[3rem] border-0 sm:border-[12px] sm:border-gray-900">
         <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-8 animate-float shadow-inner">
           <span className="text-6xl">🛠️</span>
         </div>
         <h2 className="text-3xl font-poppins font-bold text-gray-900 mb-4">Under Maintenance</h2>
         <p className="text-gray-500 font-medium leading-relaxed">We are currently upgrading our systems to bring you a better experience. Please check back shortly.</p>
      </div>
    );
  }

  // Break out of mobile frame for the premium Admin Panel
  if (user.isAdmin && currentTab === 'admin') {
    return <AdminScreen onExit={() => setCurrentTab('home')} />;
  }

  const renderScreen = () => {
    switch (currentTab) {
      case 'home':
        return <HomeScreen setTab={setCurrentTab} />;
      case 'earn':
        return <EarnScreen />;
      case 'wallet':
        return <WalletScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen setTab={setCurrentTab} />;
    }
  };

  return (
    <div className="w-full max-w-md mx-auto h-[100dvh] bg-[#f8fafc] relative overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.15)] sm:rounded-[3rem] sm:h-[850px] sm:my-10 border-0 sm:border-[12px] sm:border-gray-900">
      {/* iOS style top notch for visual flare on desktop */}
      <div className="hidden sm:block absolute top-0 inset-x-0 h-7 z-[100] flex justify-center pointer-events-none">
         <div className="w-1/3 h-full bg-gray-900 rounded-b-3xl"></div>
      </div>

      {/* Dynamic Content Area */}
      <div className="h-full w-full relative pt-safe">
        {renderScreen()}
      </div>

      {/* Bottom Navigation */}
      <BottomNav currentTab={currentTab} setTab={setCurrentTab} />
    </div>
  );
};

export default App;
