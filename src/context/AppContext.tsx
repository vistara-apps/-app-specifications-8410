import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { TokenHolding, Wallet, Transaction, PortfolioSummary, Alert } from '../types';
import { mockTokenHoldings, mockTransactions, mockWallets } from '../data/mockData';

interface AppContextType {
  wallets: Wallet[];
  tokenHoldings: TokenHolding[];
  transactions: Transaction[];
  portfolioSummary: PortfolioSummary;
  alerts: Alert[];
  selectedWallet: string | null;
  premiumUnlocked: boolean;
  isLoading: boolean;
  addWallet: (address: string, chain: string) => Promise<void>;
  removeWallet: (address: string) => void;
  selectWallet: (address: string | null) => void;
  unlockPremium: () => Promise<void>;
  refreshData: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [wallets, setWallets] = useState<Wallet[]>(mockWallets);
  const [tokenHoldings, setTokenHoldings] = useState<TokenHolding[]>(mockTokenHoldings);
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null);
  const [premiumUnlocked, setPremiumUnlocked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [portfolioSummary, setPortfolioSummary] = useState<PortfolioSummary>({
    totalValue: 0,
    totalInvested: 0,
    totalPnL: 0,
    pnlPercentage: 0,
  });

  useEffect(() => {
    calculatePortfolioSummary();
  }, [tokenHoldings, selectedWallet]);

  const calculatePortfolioSummary = () => {
    const relevantHoldings = selectedWallet 
      ? tokenHoldings.filter(h => h.walletId === selectedWallet)
      : tokenHoldings;

    const totalValue = relevantHoldings.reduce((sum, h) => sum + h.currentValueUSD, 0);
    const totalInvested = relevantHoldings.reduce((sum, h) => sum + h.totalInvestedUSD, 0);
    const totalPnL = totalValue - totalInvested;
    const pnlPercentage = totalInvested > 0 ? (totalPnL / totalInvested) * 100 : 0;

    const sortedByPnL = [...relevantHoldings].sort((a, b) => b.totalPnL - a.totalPnL);
    const topGainer = sortedByPnL.find(h => h.totalPnL > 0);
    const topLoser = sortedByPnL.reverse().find(h => h.totalPnL < 0);

    setPortfolioSummary({
      totalValue,
      totalInvested,
      totalPnL,
      pnlPercentage,
      topGainer,
      topLoser,
    });
  };

  const addWallet = async (address: string, chain: string) => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newWallet: Wallet = {
      address,
      chain: chain as any,
      lastSynced: new Date(),
      transactionCount: Math.floor(Math.random() * 100) + 10,
      userId: 'user-1',
    };
    
    setWallets(prev => [...prev, newWallet]);
    
    // Add some mock holdings for the new wallet
    const newHoldings: TokenHolding[] = [
      {
        walletId: address,
        tokenSymbol: 'ETH',
        tokenAddress: '0x...',
        currentBalance: Math.random() * 10,
        totalInvestedUSD: Math.random() * 5000 + 1000,
        currentValueUSD: Math.random() * 6000 + 1000,
        avgBuyPrice: Math.random() * 3000 + 1500,
        realizedPnL: 0,
        unrealizedPnL: 0,
        totalPnL: 0,
        firstBuyDate: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000),
        lastActivityDate: new Date(),
        logo: '/crypto/eth.png',
      },
    ];
    
    // Calculate P&L for new holdings
    newHoldings.forEach(holding => {
      holding.unrealizedPnL = holding.currentValueUSD - holding.totalInvestedUSD;
      holding.totalPnL = holding.realizedPnL + holding.unrealizedPnL;
    });
    
    setTokenHoldings(prev => [...prev, ...newHoldings]);
    setIsLoading(false);
  };

  const removeWallet = (address: string) => {
    setWallets(prev => prev.filter(w => w.address !== address));
    setTokenHoldings(prev => prev.filter(h => h.walletId !== address));
    setTransactions(prev => prev.filter(t => t.walletId !== address));
    if (selectedWallet === address) {
      setSelectedWallet(null);
    }
  };

  const selectWallet = (address: string | null) => {
    setSelectedWallet(address);
  };

  const unlockPremium = async () => {
    setIsLoading(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    setPremiumUnlocked(true);
    
    // Generate AI insights
    const newAlerts: Alert[] = [
      {
        userId: 'user-1',
        type: 'PATTERN',
        message: 'You sell ETH winners 23% too early on average. Last 5 trades averaged 4.2 days hold time. Best trades held 12+ days.',
        tokenSymbol: 'ETH',
        triggeredAt: new Date(),
        isSent: false,
        metadata: { pattern: 'early_sell', confidence: 0.87 }
      },
      {
        userId: 'user-1',
        type: 'PATTERN',
        message: 'Your SOL trades perform 2x better when held >7 days. Consider setting longer hold targets.',
        tokenSymbol: 'SOL',
        triggeredAt: new Date(),
        isSent: false,
        metadata: { pattern: 'hold_duration', confidence: 0.92 }
      },
    ];
    
    setAlerts(newAlerts);
    setIsLoading(false);
  };

  const refreshData = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    // Update last synced time for all wallets
    setWallets(prev => prev.map(w => ({ ...w, lastSynced: new Date() })));
    setIsLoading(false);
  };

  return (
    <AppContext.Provider value={{
      wallets,
      tokenHoldings,
      transactions,
      portfolioSummary,
      alerts,
      selectedWallet,
      premiumUnlocked,
      isLoading,
      addWallet,
      removeWallet,
      selectWallet,
      unlockPremium,
      refreshData,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}