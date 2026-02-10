import React, { useState } from 'react';
import { useAppContext } from '../AppContext';
import { TransactionType, TransactionStatus, PaymentMethod } from '../types';

interface AdminScreenProps {
  onExit: () => void;
}

type TabType = 'dashboard' | 'users' | 'withdrawals' | 'tasks' | 'ads' | 'wallet' | 'settings';

export const AdminScreen: React.FC<AdminScreenProps> = ({ onExit }) => {
  const { 
    transactions, 
    allUsers, 
    systemSettings, 
    approveWithdrawal, 
    rejectWithdrawal, 
    updateSettings,
    banUser,
    resetUserBalance
  } = useAppContext();

  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [settingsForm, setSettingsForm] = useState(systemSettings);

  const withdrawals = transactions.filter(t => t.type === TransactionType.WITHDRAW);
  const pending = withdrawals.filter(t => t.status === TransactionStatus.PENDING);
  const approved = withdrawals.filter(t => t.status === TransactionStatus.APPROVED);
  
  const totalPaid = approved.reduce((acc, curr) => acc + curr.amount, 0);
  
  // Strictly hide the hidden super admin from the user directory
  const displayUsers = allUsers.filter(u => u.identifier !== '01781113140');

  const handleSaveSettings = () => {
    updateSettings(settingsForm);
    alert('System settings updated successfully!');
  };

  const navItems: { id: TabType, label: string, icon: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'users', label: 'User Management', icon: '👥' },
    { id: 'withdrawals', label: 'Withdrawals', icon: '💸' },
    { id: 'tasks', label: 'Tasks & Rewards', icon: '🎁' },
    { id: 'ads', label: 'Ad Networks', icon: '📺' },
    { id: 'wallet', label: 'Wallet Logic', icon: '🏦' },
    { id: 'settings', label: 'System Theme', icon: '⚙️' },
  ];

  return (
    <div className="w-full h-[100dvh] flex bg-[#f8fafc] font-sans fixed inset-0 z-[100] text-gray-800">
      {/* Sidebar */}
      <aside className="w-72 bg-gray-900 text-white flex flex-col h-full shadow-2xl relative z-20">
        <div className="p-8 border-b border-gray-800">
          <h1 className="text-3xl font-poppins font-black tracking-tight text-white flex items-center">
            <span className="text-primary mr-3 bg-white rounded-lg flex items-center justify-center w-10 h-10 shadow-[0_0_15px_rgba(255,255,255,0.2)]">৳</span>
            Admin <span className="text-gray-400 text-sm ml-2 font-normal mt-2 tracking-widest uppercase">Pro</span>
          </h1>
        </div>
        
        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center px-5 py-4 rounded-xl transition-all duration-300 font-bold ${
                activeTab === item.id 
                  ? 'bg-primary text-white shadow-[0_10px_20px_rgba(79,70,229,0.3)]' 
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <span className="mr-4 text-xl">{item.icon}</span>
              {item.label}
              {item.id === 'withdrawals' && pending.length > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs px-2.5 py-1 rounded-full shadow-sm">
                  {pending.length}
                </span>
              )}
            </button>
          ))}
        </nav>
        
        <div className="p-6 border-t border-gray-800">
           <button 
             onClick={onExit}
             className="w-full flex items-center justify-center px-4 py-3 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-xl font-bold transition-all duration-300"
           >
             Close Admin View
           </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-[#f8fafc] p-10 relative z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

        <header className="flex justify-between items-end mb-10 border-b border-gray-200 pb-6 animate-fade-in-up">
           <div>
             <h2 className="text-4xl font-poppins font-bold text-gray-900 tracking-tight capitalize">
               {activeTab.replace('-', ' ')}
             </h2>
             <p className="text-gray-500 font-medium mt-2 text-lg">Manage and monitor the entire reward ecosystem.</p>
           </div>
           
           <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-sm font-bold text-gray-700 uppercase tracking-wider">System Live</span>
           </div>
        </header>

        {/* Tab Contents */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          
          {/* DASHBOARD */}
          {activeTab === 'dashboard' && (
             <div className="space-y-8">
               <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                 <div className="glass-card p-8 rounded-3xl premium-shadow border border-gray-100 hover:-translate-y-1 transition-transform">
                   <p className="text-gray-500 font-bold uppercase tracking-wider text-xs mb-2">Total Users</p>
                   <h3 className="text-4xl font-poppins font-black text-gray-900">{displayUsers.length}</h3>
                 </div>
                 <div className="glass-card p-8 rounded-3xl premium-shadow border border-orange-100 bg-orange-50/30 hover:-translate-y-1 transition-transform">
                   <p className="text-orange-500 font-bold uppercase tracking-wider text-xs mb-2">Pending Cashouts</p>
                   <h3 className="text-4xl font-poppins font-black text-orange-600">{pending.length}</h3>
                 </div>
                 <div className="glass-card p-8 rounded-3xl premium-shadow border border-green-100 bg-green-50/30 hover:-translate-y-1 transition-transform">
                   <p className="text-green-600 font-bold uppercase tracking-wider text-xs mb-2">Total Paid (৳)</p>
                   <h3 className="text-4xl font-poppins font-black text-green-600">{totalPaid.toLocaleString()}</h3>
                 </div>
                 <div className="glass-card p-8 rounded-3xl premium-shadow border border-indigo-100 bg-indigo-50/30 hover:-translate-y-1 transition-transform">
                   <p className="text-indigo-600 font-bold uppercase tracking-wider text-xs mb-2">Active Ad Network</p>
                   <h3 className="text-3xl font-poppins font-black text-primary truncate">{systemSettings.activeAdNetwork}</h3>
                 </div>
               </div>
               
               {/* Mock Analytics Chart */}
               <div className="glass-card p-8 rounded-3xl premium-shadow border border-gray-100">
                 <h3 className="font-poppins font-bold text-xl text-gray-900 mb-8">Revenue Overview (7 Days)</h3>
                 <div className="flex items-end space-x-4 h-64">
                    {[30, 50, 40, 70, 60, 90, 80].map((val, i) => (
                      <div key={i} className="flex-1 bg-gradient-to-t from-primary/80 to-purple-400 rounded-t-xl relative group transition-all duration-500 hover:from-primary hover:to-purple-500 cursor-pointer" style={{ height: `${val}%` }}>
                         <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white font-bold text-sm py-2 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                            ৳{val * 10}
                         </div>
                      </div>
                    ))}
                 </div>
                 <div className="flex justify-between mt-6 text-sm font-bold text-gray-400 uppercase tracking-widest">
                    <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                 </div>
               </div>
             </div>
          )}

          {/* USERS */}
          {activeTab === 'users' && (
            <div className="glass-card rounded-3xl premium-shadow border border-gray-100 overflow-hidden">
               <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-white/50">
                 <h3 className="font-poppins font-bold text-xl text-gray-900">User Directory</h3>
                 <div className="relative">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                   <input type="text" placeholder="Search user..." className="bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3 text-sm font-medium w-72 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all" />
                 </div>
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full text-left border-collapse">
                   <thead>
                     <tr className="bg-gray-50/50 text-gray-500 text-xs uppercase tracking-widest">
                       <th className="p-6 font-bold">User Info</th>
                       <th className="p-6 font-bold">Identifier</th>
                       <th className="p-6 font-bold">Balance (৳ / Pts)</th>
                       <th className="p-6 font-bold">Status</th>
                       <th className="p-6 font-bold text-right">Actions</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100 bg-white/30">
                     {displayUsers.length === 0 ? (
                       <tr><td colSpan={5} className="p-10 text-center font-bold text-gray-400 text-lg">No regular users found.</td></tr>
                     ) : (
                       displayUsers.map(u => (
                         <tr key={u.id} className="hover:bg-white/80 transition-colors">
                           <td className="p-6">
                             <p className="font-bold text-gray-900 text-base">{u.name}</p>
                             <p className="text-xs text-gray-400 font-mono mt-1">{u.id}</p>
                           </td>
                           <td className="p-6 text-sm font-medium text-gray-600 bg-gray-50/50 rounded-lg inline-block mt-4">{u.identifier}</td>
                           <td className="p-6">
                             <p className="text-lg font-poppins font-bold text-gray-900">৳ {u.balance.toFixed(2)}</p>
                             <p className="text-xs font-bold text-primary mt-1">{u.points} pts</p>
                           </td>
                           <td className="p-6">
                             {u.banned ? (
                               <span className="bg-red-100 text-red-700 text-xs px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider">Banned</span>
                             ) : (
                               <span className="bg-green-100 text-green-700 text-xs px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider">Active</span>
                             )}
                           </td>
                           <td className="p-6 text-right space-x-3">
                             <button 
                               onClick={() => resetUserBalance(u.id)}
                               className="text-xs bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors font-bold uppercase tracking-wider"
                             >
                               Zero Bal
                             </button>
                             <button 
                               onClick={() => banUser(u.id, !u.banned)}
                               className={`text-xs px-4 py-2 rounded-lg transition-colors font-bold uppercase tracking-wider shadow-sm ${
                                 u.banned ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-red-500 text-white hover:bg-red-600'
                               }`}
                             >
                               {u.banned ? 'Unban' : 'Ban'}
                             </button>
                           </td>
                         </tr>
                       ))
                     )}
                   </tbody>
                 </table>
               </div>
            </div>
          )}

          {/* WITHDRAWALS */}
          {activeTab === 'withdrawals' && (
            <div className="glass-card rounded-3xl premium-shadow border border-gray-100 overflow-hidden">
               <div className="p-8 border-b border-gray-100 bg-white/50">
                 <h3 className="font-poppins font-bold text-xl text-gray-900">Pending Requests <span className="text-orange-500 ml-2">({pending.length})</span></h3>
               </div>
               {pending.length === 0 ? (
                  <div className="p-20 text-center flex flex-col items-center">
                    <span className="text-6xl mb-4">☕</span>
                    <p className="text-xl font-bold text-gray-400">All caught up! No pending requests.</p>
                  </div>
               ) : (
                 <table className="w-full text-left border-collapse">
                   <thead>
                     <tr className="bg-gray-50/50 text-gray-500 text-xs uppercase tracking-widest">
                       <th className="p-6 font-bold">User</th>
                       <th className="p-6 font-bold">Method</th>
                       <th className="p-6 font-bold">Account Number</th>
                       <th className="p-6 font-bold">Amount</th>
                       <th className="p-6 font-bold">Date</th>
                       <th className="p-6 font-bold text-right">Actions</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100 bg-white/30">
                     {pending.map(tx => {
                       const requestingUser = allUsers.find(u => u.id === tx.userId);
                       return (
                         <tr key={tx.id} className="hover:bg-white/80 transition-colors">
                           <td className="p-6 text-sm font-bold text-gray-900">{requestingUser?.name || 'Unknown'}</td>
                           <td className="p-6 text-sm">
                             <span className="bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider">{tx.method}</span>
                           </td>
                           <td className="p-6 text-sm font-mono font-bold text-gray-600">{tx.accountNumber}</td>
                           <td className="p-6 text-xl font-poppins font-black text-gray-900">৳{tx.amount}</td>
                           <td className="p-6 text-xs font-bold text-gray-400">{new Date(tx.date).toLocaleString()}</td>
                           <td className="p-6 text-right space-x-3">
                             <button 
                               onClick={() => approveWithdrawal(tx.id)}
                               className="bg-green-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-green-600 shadow-[0_4px_10px_rgba(34,197,94,0.3)] hover:-translate-y-0.5 transition-all"
                             >
                               Approve
                             </button>
                             <button 
                               onClick={() => rejectWithdrawal(tx.id)}
                               className="bg-red-50 text-red-600 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-red-100 transition-colors border border-red-200"
                             >
                               Reject
                             </button>
                           </td>
                         </tr>
                       );
                     })}
                   </tbody>
                 </table>
               )}
            </div>
          )}

          {/* TASKS & REWARDS */}
          {activeTab === 'tasks' && (
            <div className="space-y-8">
              <div className="glass-card p-8 rounded-3xl premium-shadow border border-gray-100">
                <h3 className="font-poppins font-bold text-xl text-gray-900 mb-8 border-b border-gray-100 pb-4">Enable/Disable Modules</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.entries(settingsForm.tasksEnabled).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between p-6 bg-gray-50/50 border border-gray-200 rounded-2xl hover:bg-white transition-colors">
                      <div>
                        <p className="font-poppins font-bold text-gray-900 capitalize text-lg">{key} Feature</p>
                        <p className="text-sm font-medium text-gray-500 mt-1">Allow users to earn via {key}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="sr-only peer"
                          checked={value}
                          onChange={(e) => setSettingsForm({
                            ...settingsForm,
                            tasksEnabled: { ...settingsForm.tasksEnabled, [key]: e.target.checked }
                          })}
                        />
                        <div className="w-14 h-8 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary shadow-inner"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card p-8 rounded-3xl premium-shadow border border-gray-100">
                <h3 className="font-poppins font-bold text-xl text-gray-900 mb-8 border-b border-gray-100 pb-4">Win Rates & Reward Scaling</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Spin Win Rate (%)</label>
                    <input 
                      type="number" min="0" max="100"
                      value={settingsForm.spinWinRate}
                      onChange={(e) => setSettingsForm({...settingsForm, spinWinRate: Number(e.target.value)})}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-lg font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Scratch Win Rate (%)</label>
                    <input 
                      type="number" min="0" max="100"
                      value={settingsForm.scratchWinRate}
                      onChange={(e) => setSettingsForm({...settingsForm, scratchWinRate: Number(e.target.value)})}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-lg font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Video Ad Win Rate (%)</label>
                    <input 
                      type="number" min="0" max="100"
                      value={settingsForm.adWinRate}
                      onChange={(e) => setSettingsForm({...settingsForm, adWinRate: Number(e.target.value)})}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-lg font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Ad Points (Min - Max)</label>
                    <div className="flex space-x-3">
                      <input 
                        type="number" 
                        value={settingsForm.adMinPoints}
                        onChange={(e) => setSettingsForm({...settingsForm, adMinPoints: Number(e.target.value)})}
                        className="w-1/2 bg-gray-50 border border-gray-200 rounded-xl p-4 text-lg font-bold text-gray-900 text-center focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all"
                      />
                      <input 
                        type="number" 
                        value={settingsForm.adMaxPoints}
                        onChange={(e) => setSettingsForm({...settingsForm, adMaxPoints: Number(e.target.value)})}
                        className="w-1/2 bg-gray-50 border border-gray-200 rounded-xl p-4 text-lg font-bold text-gray-900 text-center focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button onClick={handleSaveSettings} className="bg-gradient-to-r from-primary to-purple-600 text-white font-poppins font-bold text-lg py-4 px-10 rounded-xl shadow-[0_10px_25px_rgba(79,70,229,0.3)] hover:shadow-[0_10px_30px_rgba(79,70,229,0.5)] hover:-translate-y-1 transition-all">
                  Apply Task Settings
                </button>
              </div>
            </div>
          )}

          {/* AD NETWORKS */}
          {activeTab === 'ads' && (
            <div className="space-y-8">
               <div className="glass-card p-8 rounded-3xl premium-shadow border border-gray-100 flex flex-col md:flex-row md:items-center justify-between">
                 <div>
                   <h3 className="font-poppins font-bold text-xl text-gray-900 mb-2">Active Network Engine</h3>
                   <p className="text-gray-500 font-medium">Select the primary network to serve rewarded videos and interstitials.</p>
                 </div>
                 <div className="mt-6 md:mt-0 w-full md:w-auto">
                   <select 
                      value={settingsForm.activeAdNetwork}
                      onChange={(e) => setSettingsForm({...settingsForm, activeAdNetwork: e.target.value})}
                      className="w-full md:w-64 bg-white border-2 border-gray-200 rounded-xl p-4 text-lg font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm"
                    >
                      {settingsForm.adNetworks.map(net => (
                        <option key={net.name} value={net.name}>{net.name}</option>
                      ))}
                    </select>
                 </div>
               </div>

               <div className="glass-card p-8 rounded-3xl premium-shadow border border-gray-100">
                 <h3 className="font-poppins font-bold text-xl text-gray-900 mb-8 border-b border-gray-100 pb-4">Integration Keys</h3>
                 <div className="space-y-6">
                   {settingsForm.adNetworks.map((net, idx) => (
                     <div key={net.name} className="flex flex-col gap-6 p-8 bg-gray-50/50 border border-gray-200 rounded-2xl hover:bg-white transition-colors relative">
                        <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                          <h4 className="font-poppins font-black text-2xl text-gray-900">{net.name}</h4>
                          <label className="flex items-center space-x-3 cursor-pointer">
                            <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">Enabled</span>
                            <div className="relative inline-flex items-center">
                              <input 
                                type="checkbox" 
                                className="sr-only peer"
                                checked={net.enabled}
                                onChange={(e) => {
                                  const newNets = [...settingsForm.adNetworks];
                                  newNets[idx].enabled = e.target.checked;
                                  setSettingsForm({...settingsForm, adNetworks: newNets});
                                }}
                              />
                              <div className="w-14 h-8 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-green-500 shadow-inner"></div>
                            </div>
                          </label>
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                           <div>
                             <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">App / Game ID</label>
                             <input 
                               type="text" 
                               placeholder="e.g. ca-app-pub-xxx"
                               value={net.appId}
                               onChange={(e) => {
                                 const newNets = [...settingsForm.adNetworks];
                                 newNets[idx].appId = e.target.value;
                                 setSettingsForm({...settingsForm, adNetworks: newNets});
                               }}
                               className="w-full bg-white border border-gray-200 rounded-xl p-4 font-mono text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                             />
                           </div>
                           <div>
                             <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Rewarded Unit ID</label>
                             <input 
                               type="text" 
                               placeholder="Placement ID"
                               value={net.rewardedAdUnitId}
                               onChange={(e) => {
                                 const newNets = [...settingsForm.adNetworks];
                                 newNets[idx].rewardedAdUnitId = e.target.value;
                                 setSettingsForm({...settingsForm, adNetworks: newNets});
                               }}
                               className="w-full bg-white border border-gray-200 rounded-xl p-4 font-mono text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                             />
                           </div>
                           <div>
                             <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Interstitial Unit ID</label>
                             <input 
                               type="text" 
                               placeholder="Placement ID"
                               value={net.interstitialAdUnitId}
                               onChange={(e) => {
                                 const newNets = [...settingsForm.adNetworks];
                                 newNets[idx].interstitialAdUnitId = e.target.value;
                                 setSettingsForm({...settingsForm, adNetworks: newNets});
                               }}
                               className="w-full bg-white border border-gray-200 rounded-xl p-4 font-mono text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                             />
                           </div>
                        </div>
                     </div>
                   ))}
                 </div>
               </div>
               <div className="flex justify-end pt-4">
                <button onClick={handleSaveSettings} className="bg-gradient-to-r from-primary to-purple-600 text-white font-poppins font-bold text-lg py-4 px-10 rounded-xl shadow-[0_10px_25px_rgba(79,70,229,0.3)] hover:shadow-[0_10px_30px_rgba(79,70,229,0.5)] hover:-translate-y-1 transition-all">
                  Apply Ad Network Rules
                </button>
              </div>
            </div>
          )}

          {/* WALLET LOGIC */}
          {activeTab === 'wallet' && (
            <div className="space-y-8">
              <div className="glass-card p-8 rounded-3xl premium-shadow border border-gray-100">
                <h3 className="font-poppins font-bold text-xl text-gray-900 mb-8 border-b border-gray-100 pb-4">Global Conversion Rate</h3>
                <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8 max-w-3xl p-8 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100">
                  <div className="flex-1 w-full">
                    <label className="block text-xs font-bold text-indigo-800 uppercase tracking-wider mb-3">Points required for 1 Taka (৳)</label>
                    <input 
                      type="number" 
                      value={settingsForm.pointsToTakaRate}
                      onChange={(e) => setSettingsForm({...settingsForm, pointsToTakaRate: Number(e.target.value) || 1})}
                      className="w-full bg-white border border-indigo-200 rounded-xl p-5 text-3xl font-poppins font-black text-indigo-900 focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all shadow-inner text-center"
                    />
                  </div>
                  <div className="text-4xl font-black text-indigo-300">=</div>
                  <div className="w-full md:w-auto bg-white border border-indigo-200 rounded-xl p-5 text-center shadow-sm">
                    <span className="block text-xs font-bold text-indigo-800 uppercase tracking-wider mb-2">Real Money</span>
                    <span className="block text-4xl font-poppins font-black text-primary">৳ 1.00</span>
                  </div>
                </div>
              </div>

              <div className="glass-card p-8 rounded-3xl premium-shadow border border-gray-100">
                <h3 className="font-poppins font-bold text-xl text-gray-900 mb-8 border-b border-gray-100 pb-4">Payment Method Configuration</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   {Object.values(PaymentMethod).map(method => (
                     <div key={method} className="flex flex-col p-6 bg-gray-50/50 border border-gray-200 rounded-2xl">
                        <div className="flex justify-between items-center mb-6">
                           <h4 className="font-poppins font-bold text-lg text-gray-900">{method}</h4>
                           <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                              type="checkbox" 
                              className="sr-only peer"
                              checked={settingsForm.paymentMethodsEnabled[method]}
                              onChange={(e) => setSettingsForm({
                                ...settingsForm,
                                paymentMethodsEnabled: { ...settingsForm.paymentMethodsEnabled, [method]: e.target.checked }
                              })}
                            />
                            <div className="w-12 h-7 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5.5 after:w-5.5 after:transition-all peer-checked:bg-green-500 shadow-inner"></div>
                           </label>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Minimum Withdrawal (৳)</label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                              <span className="text-gray-500 font-bold">৳</span>
                            </div>
                            <input 
                              type="number" 
                              value={settingsForm.minWithdrawals[method]}
                              onChange={(e) => setSettingsForm({
                                ...settingsForm, 
                                minWithdrawals: { ...settingsForm.minWithdrawals, [method]: Number(e.target.value) }
                              })}
                              className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-lg font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                            />
                          </div>
                        </div>
                     </div>
                   ))}
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <button onClick={handleSaveSettings} className="bg-gradient-to-r from-primary to-purple-600 text-white font-poppins font-bold text-lg py-4 px-10 rounded-xl shadow-[0_10px_25px_rgba(79,70,229,0.3)] hover:shadow-[0_10px_30px_rgba(79,70,229,0.5)] hover:-translate-y-1 transition-all">
                  Commit Wallet Logic
                </button>
              </div>
            </div>
          )}

          {/* SETTINGS / THEME */}
          {activeTab === 'settings' && (
            <div className="space-y-8">
              <div className="glass-card p-8 rounded-3xl premium-shadow border border-gray-100">
                 <h3 className="font-poppins font-bold text-xl text-gray-900 mb-8 border-b border-gray-100 pb-4">Branding & App UI</h3>
                 <div className="max-w-xl space-y-8">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Primary Accent Color</label>
                      <div className="flex items-center space-x-6">
                         <div className="relative">
                           <input 
                             type="color" 
                             value={settingsForm.primaryColor}
                             onChange={(e) => setSettingsForm({...settingsForm, primaryColor: e.target.value})}
                             className="h-16 w-16 rounded-2xl border-2 border-gray-200 cursor-pointer p-1 shadow-sm"
                           />
                         </div>
                         <input 
                           type="text" 
                           value={settingsForm.primaryColor}
                           onChange={(e) => setSettingsForm({...settingsForm, primaryColor: e.target.value})}
                           className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 uppercase font-mono text-xl font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                         />
                      </div>
                    </div>
                    
                    <div>
                       <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Release Version</label>
                       <input 
                         type="text" 
                         value={settingsForm.appVersion}
                         onChange={(e) => setSettingsForm({...settingsForm, appVersion: e.target.value})}
                         className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 text-lg font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                       />
                    </div>
                 </div>
              </div>

              <div className="p-8 rounded-3xl premium-shadow border border-red-200 bg-gradient-to-br from-red-50 to-white relative overflow-hidden">
                 <div className="absolute -right-10 -bottom-10 opacity-10 text-9xl">⚠️</div>
                 <h3 className="font-poppins font-bold text-2xl text-red-800 mb-4">Danger Zone</h3>
                 <div className="flex flex-col md:flex-row md:items-center justify-between mt-6 bg-white p-6 rounded-2xl border border-red-100 shadow-sm relative z-10">
                    <div>
                      <p className="font-poppins font-bold text-gray-900 text-lg">Maintenance Lockdown</p>
                      <p className="text-sm font-medium text-gray-500 mt-1 max-w-md">Instantly locks out all regular users and displays a maintenance screen. Admin access remains active.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer mt-4 md:mt-0">
                      <input 
                        type="checkbox" 
                        className="sr-only peer"
                        checked={settingsForm.maintenanceMode}
                        onChange={(e) => setSettingsForm({...settingsForm, maintenanceMode: e.target.checked})}
                      />
                      <div className="w-16 h-9 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-7 after:w-7 after:transition-all peer-checked:bg-red-600 shadow-inner"></div>
                    </label>
                 </div>
              </div>

              <div className="flex justify-end pt-4">
                <button onClick={handleSaveSettings} className="bg-gradient-to-r from-primary to-purple-600 text-white font-poppins font-bold text-lg py-4 px-10 rounded-xl shadow-[0_10px_25px_rgba(79,70,229,0.3)] hover:shadow-[0_10px_30px_rgba(79,70,229,0.5)] hover:-translate-y-1 transition-all">
                  Save All System Configs
                </button>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
};
