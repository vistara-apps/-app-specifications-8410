import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Sidebar } from './components/Layout/Sidebar';
import { Header } from './components/Layout/Header';
import { PortfolioSummary } from './components/Portfolio/PortfolioSummary';
import { TokenGrid } from './components/Portfolio/TokenGrid';
import { AlertsPanel } from './components/Premium/AlertsPanel';
import { AddWalletDialog } from './components/Wallet/AddWalletDialog';
import { PremiumDialog } from './components/Premium/PremiumDialog';

function AppContent() {
  const [showAddWallet, setShowAddWallet] = useState(false);
  const [showPremium, setShowPremium] = useState(false);

  return (
    <div className="flex h-screen bg-bg">
      <Sidebar onAddWallet={() => setShowAddWallet(true)} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onUnlockPremium={() => setShowPremium(true)} />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <PortfolioSummary />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-text mb-2">Your Holdings</h2>
                  <p className="text-textMuted">Track your token performance across all wallets</p>
                </div>
                <TokenGrid />
              </div>
              
              <div className="space-y-6">
                <AlertsPanel />
                
                {/* Quick Stats */}
                <div className="bg-surface border border-border rounded-lg p-4">
                  <h3 className="font-semibold text-text mb-3">Quick Stats</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-textMuted">Total Transactions</span>
                      <span className="text-text">245</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-textMuted">Chains Tracked</span>
                      <span className="text-text">2</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-textMuted">Last Sync</span>
                      <span className="text-text">Just now</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <AddWalletDialog
        open={showAddWallet}
        onClose={() => setShowAddWallet(false)}
      />

      <PremiumDialog
        open={showPremium}
        onClose={() => setShowPremium(false)}
      />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;