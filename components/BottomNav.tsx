import React from 'react';
import { HomeIcon, EarnIcon, WalletIcon, UserIcon, AdminIcon } from './Icons';
import { useAppContext } from '../AppContext';

interface BottomNavProps {
  currentTab: string;
  setTab: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, setTab }) => {
  const { user } = useAppContext();

  const navItems = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'earn', label: 'Earn', icon: EarnIcon },
    { id: 'wallet', label: 'Wallet', icon: WalletIcon },
    { id: 'profile', label: 'Profile', icon: UserIcon },
  ];

  if (user?.isAdmin) {
    navItems.push({ id: 'admin', label: 'Admin', icon: AdminIcon });
  }

  return (
    <div className="absolute bottom-6 left-6 right-6 z-50 animate-fade-in-up">
      <div className="glass-card rounded-2xl premium-shadow flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`relative flex flex-col items-center justify-center w-full h-full transition-all duration-300 ${
                isActive ? 'text-primary' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {isActive && (
                <div className="absolute -top-1 w-8 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(79,70,229,0.5)]"></div>
              )}
              <Icon className={`w-6 h-6 mb-1 ${isActive ? 'scale-110 drop-shadow-md' : ''} transition-all duration-300`} />
              <span className={`text-[10px] ${isActive ? 'font-bold' : 'font-medium'}`}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
