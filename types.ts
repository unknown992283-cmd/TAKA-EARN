export enum TransactionType {
  EARN = 'EARN',
  WITHDRAW = 'WITHDRAW'
}

export enum PaymentMethod {
  BKASH = 'bKash',
  NAGAD = 'Nagad',
  ROCKET = 'Rocket',
  BANK = 'Bank Transfer'
}

export enum TransactionStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export interface Transaction {
  id: string;
  userId: string;
  type: TransactionType;
  amount: number; // in Taka or Points depending on type
  method?: PaymentMethod;
  status: TransactionStatus;
  date: number;
  description: string;
  accountNumber?: string;
}

export interface User {
  id: string;
  identifier: string; // Email or Phone
  name: string;
  points: number;
  balance: number; // in Taka
  referralCode: string;
  isAdmin: boolean;
  joinDate: number;
  banned: boolean;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface AdNetwork {
  name: string;
  enabled: boolean;
  appId: string;
  rewardedAdUnitId: string;
  interstitialAdUnitId: string;
}

export interface SystemSettings {
  // Ad Networks & Rewards
  activeAdNetwork: string;
  adNetworks: AdNetwork[];
  spinWinRate: number; // 0-100
  scratchWinRate: number; // 0-100
  adMinPoints: number;
  adMaxPoints: number;
  adWinRate: number; // 0-100
  
  // Wallet & Logic
  pointsToTakaRate: number; // e.g., 100 -> 100 points = 1 Taka
  minWithdrawals: Record<PaymentMethod, number>;
  
  // Features / Tasks
  tasksEnabled: {
    quiz: boolean;
    spin: boolean;
    scratch: boolean;
    video: boolean;
    offers: boolean;
  };
  
  paymentMethodsEnabled: {
    [PaymentMethod.BKASH]: boolean;
    [PaymentMethod.NAGAD]: boolean;
    [PaymentMethod.ROCKET]: boolean;
    [PaymentMethod.BANK]: boolean;
  };
  
  // UI & System
  primaryColor: string;
  maintenanceMode: boolean;
  appVersion: string;
}
