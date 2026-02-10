import React, { useState } from 'react';
import { useAppContext } from '../AppContext';
import { PaymentMethod, TransactionType } from '../types';

export const WalletScreen: React.FC = () => {
  const { user, transactions, requestWithdrawal, systemSettings } = useAppContext();
  
  const defaultMethod = Object.values(PaymentMethod).find(m => systemSettings.paymentMethodsEnabled[m]) || PaymentMethod.BKASH;
  
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<PaymentMethod>(defaultMethod);
  const [account, setAccount] = useState('');

  const minWithdrawals = systemSettings.minWithdrawals;

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(amount);
    
    if (!amt || amt < minWithdrawals[method]) {
      alert(`Minimum withdrawal for ${method} is ৳${minWithdrawals[method]}`);
      return;
    }
    if (!account || account.length < 11) {
      alert(`Please enter a valid ${method} account number`);
      return;
    }

    requestWithdrawal(amt, method, account);
    setAmount('');
    setAccount('');
    alert('Withdrawal request submitted! It will be reviewed shortly.');
  };

  const txHistory = transactions.filter(t => t.userId === user?.id).slice(0, 10);

  const availableMethods = [
    { m: PaymentMethod.BKASH, label: 'bKash', color: 'from-pink-500 to-rose-600 shadow-pink-200', activeBg: 'bg-pink-50 border-pink-500 text-pink-700', enabled: systemSettings.paymentMethodsEnabled[PaymentMethod.BKASH] },
    { m: PaymentMethod.NAGAD, label: 'Nagad', color: 'from-orange-400 to-red-500 shadow-orange-200', activeBg: 'bg-orange-50 border-orange-500 text-orange-700', enabled: systemSettings.paymentMethodsEnabled[PaymentMethod.NAGAD] },
    { m: PaymentMethod.ROCKET, label: 'Rocket', color: 'from-purple-500 to-fuchsia-600 shadow-purple-200', activeBg: 'bg-purple-50 border-purple-500 text-purple-700', enabled: systemSettings.paymentMethodsEnabled[PaymentMethod.ROCKET] },
    { m: PaymentMethod.BANK, label: 'Bank', color: 'from-blue-500 to-indigo-600 shadow-blue-200', activeBg: 'bg-blue-50 border-blue-500 text-blue-700', enabled: systemSettings.paymentMethodsEnabled[PaymentMethod.BANK] }
  ].filter(x => x.enabled);

  return (
    <div className="flex flex-col h-full bg-[#f8fafc] overflow-y-auto pb-32">
      
      {/* Glossy Header Area */}
      <div className="bg-gradient-to-b from-primary to-primaryDark px-6 pt-12 pb-20 rounded-b-[40px] relative overflow-hidden shadow-xl">
        <div className="absolute top-[-20%] left-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 text-center animate-fade-in-up">
          <p className="text-indigo-200 text-sm font-semibold tracking-wide uppercase mb-2">Available Balance</p>
          <div className="flex items-center justify-center">
            <span className="text-3xl text-white/80 font-bold mr-1">৳</span>
            <h2 className="text-5xl font-poppins font-black text-white tracking-tight">{user?.balance.toFixed(2)}</h2>
          </div>
          <div className="mt-4 inline-flex items-center bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 shadow-inner">
            <span className="text-yellow-400 mr-2 text-lg">⭐</span>
            <span className="text-white font-bold tracking-wide">{user?.points.toLocaleString()} Points</span>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-10 relative z-20">
        <div className="glass-card rounded-3xl premium-shadow p-6 bg-white animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <h3 className="font-poppins font-bold text-gray-900 mb-6 flex items-center">
             <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center mr-2">💸</span>
             Request Withdrawal
          </h3>
          
          {availableMethods.length === 0 ? (
             <div className="p-4 bg-red-50 text-red-600 rounded-xl text-center font-bold">Withdrawals Disabled</div>
          ) : (
            <form onSubmit={handleWithdraw} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Select Method</label>
                <div className="grid grid-cols-3 gap-3">
                  {availableMethods.map(opt => (
                    <button
                      key={opt.m}
                      type="button"
                      onClick={() => setMethod(opt.m)}
                      className={`py-3 rounded-xl border-2 font-bold text-sm transition-all duration-300 ${
                        method === opt.m 
                          ? opt.activeBg 
                          : 'bg-white border-gray-100 text-gray-500 hover:border-gray-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Account Number</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="text-gray-400 font-bold">#</span>
                  </div>
                  <input
                    type="tel"
                    value={account}
                    onChange={e => setAccount(e.target.value.replace(/\D/g, ''))}
                    placeholder={`Enter ${method} Number`}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-3.5 text-gray-900 font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Amount (Taka)</label>
                <div className="relative flex items-center">
                   <div className="absolute left-0 top-0 bottom-0 bg-gray-100 border border-gray-200 border-r-0 rounded-l-xl px-4 flex items-center justify-center">
                     <span className="text-gray-600 font-bold">৳</span>
                   </div>
                   <input
                    type="number"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    placeholder={`Min. ${minWithdrawals[method] || 0}`}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-16 pr-4 py-3.5 text-gray-900 font-bold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-purple-600 text-white font-poppins font-bold text-lg py-4 rounded-xl shadow-[0_8px_20px_rgba(79,70,229,0.3)] hover:shadow-[0_8px_25px_rgba(79,70,229,0.4)] hover:-translate-y-0.5 transition-all duration-300"
              >
                Withdraw Now
              </button>
              <p className="text-xs text-center text-gray-400 font-medium">
                <span className="text-primary font-bold">{systemSettings.pointsToTakaRate} Points</span> = 1 Taka. Processed within 24h.
              </p>
            </form>
          )}
        </div>
      </div>

      {/* Transaction History */}
      <div className="px-6 mt-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <h3 className="font-poppins font-bold text-gray-900 mb-4">Recent History</h3>
        <div className="space-y-4">
          {txHistory.length === 0 ? (
            <div className="glass-card p-6 rounded-2xl text-center text-gray-500 font-medium border border-dashed border-gray-300">
               No transactions yet. Start earning!
            </div>
          ) : (
            txHistory.map(tx => (
              <div key={tx.id} className="glass-card p-4 rounded-2xl premium-shadow flex justify-between items-center hover:bg-white/90 transition-colors">
                <div className="flex items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 shadow-sm ${
                    tx.type === TransactionType.EARN ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-red-50 text-red-600 border border-red-100'
                  }`}>
                    {tx.type === TransactionType.EARN ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{tx.description}</p>
                    <p className="text-xs text-gray-500 font-medium mt-0.5">{new Date(tx.date).toLocaleDateString()} • {new Date(tx.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                  </div>
                </div>
                <div className="text-right flex flex-col items-end">
                  <p className={`font-poppins font-bold text-lg ${
                    tx.type === TransactionType.EARN ? 'text-green-600' : 'text-gray-900'
                  }`}>
                    {tx.type === TransactionType.EARN ? '+' : '-'}{tx.amount} {tx.type === TransactionType.EARN ? 'pts' : '৳'}
                  </p>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md mt-1 shadow-sm uppercase tracking-wider ${
                    tx.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                    tx.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {tx.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
