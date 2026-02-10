import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Transaction, TransactionType, TransactionStatus, PaymentMethod, SystemSettings, AdNetwork } from './types';

interface AppContextType {
  user: User | null;
  transactions: Transaction[];
  systemSettings: SystemSettings;
  login: (identifier: string, password?: string) => void;
  logout: () => void;
  addPoints: (points: number, description: string) => void;
  requestWithdrawal: (amountTaka: number, method: PaymentMethod, account: string) => void;
  approveWithdrawal: (txId: string) => void;
  rejectWithdrawal: (txId: string) => void;
  updateSettings: (settings: SystemSettings) => void;
  allUsers: User[]; 
  banUser: (userId: string, ban: boolean) => void;
  resetUserBalance: (userId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  
  const [systemSettings, setSystemSettings] = useState<SystemSettings>({
    activeAdNetwork: 'AdMob',
    adNetworks: [
      { name: 'AdMob', enabled: true, appId: '', rewardedAdUnitId: '', interstitialAdUnitId: '' },
      { name: 'AppLovin', enabled: false, appId: '', rewardedAdUnitId: '', interstitialAdUnitId: '' },
      { name: 'UnityAds', enabled: false, appId: '', rewardedAdUnitId: '', interstitialAdUnitId: '' },
      { name: 'Meta', enabled: false, appId: '', rewardedAdUnitId: '', interstitialAdUnitId: '' },
      { name: 'ironSource', enabled: false, appId: '', rewardedAdUnitId: '', interstitialAdUnitId: '' },
    ],
    spinWinRate: 10,
    scratchWinRate: 5,
    adMinPoints: 5,
    adMaxPoints: 50,
    adWinRate: 30,
    pointsToTakaRate: 100, // 100 points = 1 Taka
    minWithdrawals: {
      [PaymentMethod.BKASH]: 50,
      [PaymentMethod.NAGAD]: 50,
      [PaymentMethod.ROCKET]: 50,
      [PaymentMethod.BANK]: 500,
    },
    tasksEnabled: { quiz: true, spin: true, scratch: true, video: true, offers: true },
    paymentMethodsEnabled: {
      [PaymentMethod.BKASH]: true,
      [PaymentMethod.NAGAD]: true,
      [PaymentMethod.ROCKET]: true,
      [PaymentMethod.BANK]: false,
    },
    primaryColor: '#4F46E5', // Indigo 600
    maintenanceMode: false,
    appVersion: '2.0.0'
  });

  const [allUsers, setAllUsers] = useState<User[]>([]);

  // Apply primary color to CSS variables globally whenever it changes
  useEffect(() => {
    document.documentElement.style.setProperty('--color-primary', systemSettings.primaryColor);
  }, [systemSettings.primaryColor]);

  const updateBalanceFromPoints = (currentPoints: number) => {
    return currentPoints / systemSettings.pointsToTakaRate;
  };

  const login = (identifier: string, password?: string) => {
    // Hidden Strict Admin Check
    if (identifier === '01781113140') {
      if (password !== 'bdsiam69') {
        alert("Invalid credentials.");
        return; // Reject totally if wrong pass for this specific number
      }
    }
    
    const isSpecialAdmin = identifier === '01781113140' && password === 'bdsiam69'; 
    
    // Check if user exists
    let existingUser = allUsers.find(u => u.identifier === identifier);
    
    if (existingUser) {
      if (existingUser.banned) {
        alert("Your account has been banned by the administrator.");
        return;
      }
      // Re-apply admin status just in case
      if (isSpecialAdmin) {
         existingUser.isAdmin = true;
      }
      setUser(existingUser);
      return;
    }

    // Register new user (Starting with 0 points/coins for a real app)
    const nameStr = identifier.includes('@') ? identifier.split('@')[0] : 'User_' + Math.floor(Math.random() * 9999);
    const newUser: User = {
      id: `u_${Math.random().toString(36).substr(2, 9)}`,
      identifier,
      name: isSpecialAdmin ? 'System Admin' : nameStr,
      points: 0, 
      balance: 0,
      referralCode: (isSpecialAdmin ? 'ADMIN' : nameStr.substring(0, 4).toUpperCase()) + Math.floor(Math.random() * 1000),
      isAdmin: isSpecialAdmin,
      joinDate: Date.now(),
      banned: false
    };
    
    setUser(newUser);
    setAllUsers(prev => [...prev, newUser]);
  };

  const logout = () => {
    setUser(null);
  };

  const addPoints = (points: number, description: string) => {
    if (!user || user.banned) return;
    
    const newPoints = user.points + points;
    const newBalance = updateBalanceFromPoints(newPoints);
    
    setUser(prev => prev ? { ...prev, points: newPoints, balance: newBalance } : null);
    
    // Also update allUsers array
    setAllUsers(prev => prev.map(u => u.id === user.id ? { ...u, points: newPoints, balance: newBalance } : u));
    
    setTransactions(prev => [
      {
        id: `tx_${Date.now()}`,
        userId: user.id,
        type: TransactionType.EARN,
        amount: points,
        status: TransactionStatus.APPROVED,
        date: Date.now(),
        description
      },
      ...prev
    ]);
  };

  const requestWithdrawal = (amountTaka: number, method: PaymentMethod, account: string) => {
    if (!user || user.banned) return;
    
    const pointsToDeduct = amountTaka * systemSettings.pointsToTakaRate;
    
    if (user.points < pointsToDeduct) {
      alert("Insufficient points");
      return;
    }

    const newPoints = user.points - pointsToDeduct;
    const newBalance = updateBalanceFromPoints(newPoints);
    
    setUser(prev => prev ? { ...prev, points: newPoints, balance: newBalance } : null);
    setAllUsers(prev => prev.map(u => u.id === user.id ? { ...u, points: newPoints, balance: newBalance } : u));
    
    setTransactions(prev => [
      {
        id: `tx_${Date.now()}`,
        userId: user.id,
        type: TransactionType.WITHDRAW,
        amount: amountTaka,
        method,
        accountNumber: account,
        status: TransactionStatus.PENDING,
        date: Date.now(),
        description: `Withdraw to ${method}`
      },
      ...prev
    ]);
  };

  const approveWithdrawal = (txId: string) => {
    setTransactions(prev => prev.map(tx => 
      tx.id === txId ? { ...tx, status: TransactionStatus.APPROVED } : tx
    ));
  };

  const rejectWithdrawal = (txId: string) => {
    const tx = transactions.find(t => t.id === txId);
    if (tx && tx.status === TransactionStatus.PENDING) {
       const refundedPoints = tx.amount * systemSettings.pointsToTakaRate;
       
       setAllUsers(prev => prev.map(u => {
         if (u.id === tx.userId) {
           const newPts = u.points + refundedPoints;
           return { ...u, points: newPts, balance: updateBalanceFromPoints(newPts) };
         }
         return u;
       }));
       
       if (user && user.id === tx.userId) {
         setUser(prev => prev ? { ...prev, points: prev.points + refundedPoints, balance: updateBalanceFromPoints(prev.points + refundedPoints) } : null);
       }
    }
    
    setTransactions(prev => prev.map(t => 
      t.id === txId ? { ...t, status: TransactionStatus.REJECTED } : t
    ));
  };

  const updateSettings = (newSettings: SystemSettings) => {
    setSystemSettings(newSettings);
    // Recalculate balances if rate changed
    setAllUsers(prev => prev.map(u => ({
       ...u,
       balance: u.points / newSettings.pointsToTakaRate
    })));
    if (user) {
       setUser(prev => prev ? { ...prev, balance: prev.points / newSettings.pointsToTakaRate } : null);
    }
  };

  const banUser = (userId: string, ban: boolean) => {
    setAllUsers(prev => prev.map(u => u.id === userId ? { ...u, banned: ban } : u));
    if (user && user.id === userId && ban) {
      logout();
    }
  };

  const resetUserBalance = (userId: string) => {
    setAllUsers(prev => prev.map(u => u.id === userId ? { ...u, points: 0, balance: 0 } : u));
    if (user && user.id === userId) {
      setUser(prev => prev ? { ...prev, points: 0, balance: 0 } : null);
    }
  };

  return (
    <AppContext.Provider value={{ 
      user, 
      transactions, 
      systemSettings,
      login, 
      logout, 
      addPoints, 
      requestWithdrawal,
      approveWithdrawal,
      rejectWithdrawal,
      updateSettings,
      allUsers,
      banUser,
      resetUserBalance
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
