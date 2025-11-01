import React from 'react';
import { PortfolioSummary } from './PortfolioSummary';
import { TokenCard } from './TokenCard';
import { PerformanceChart } from './PerformanceChart';
import { RecentTransactions } from './RecentTransactions';
import { PremiumBanner } from './PremiumBanner';
import { mockTokens } from '../data/mockData';
import type { Token } from '../App';

interface DashboardProps {
  onTokenClick: (token: Token) => void;
  onUnlockPremium: () => void;
  premiumUnlocked: boolean;
}

export function Dashboard({ onTokenClick, onUnlockPremium, premiumUnlocked }: DashboardProps) {
  const totalValue = mockTokens.reduce((sum, token) => sum + token.currentValueUSD, 0);
  const totalInvested = mockTokens.reduce((sum, token) => sum + token.totalInvestedUSD, 0);
  const totalPnL = totalValue - totalInvested;
  const totalPnLPercentage = (totalPnL / totalInvested) * 100;

  return (
    <div className="space-y-6">
      {!premiumUnlocked && (
        <PremiumBanner onUnlock={onUnlockPremium} />
      )}

      <PortfolioSummary
        totalValue={totalValue}
        totalPnL={totalPnL}
        totalPnLPercentage={totalPnLPercentage}
        totalInvested={totalInvested}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PerformanceChart />
        </div>
        <div>
          <RecentTransactions />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Token Holdings</h2>
          <div className="flex items-center space-x-2">
            <select className="bg-surface border border-border rounded-lg px-3 py-2 text-sm">
              <option>Sort by P&L</option>
              <option>Sort by Value</option>
              <option>Sort by Hold Time</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {mockTokens.map((token) => (
            <TokenCard
              key={token.id}
              token={token}
              onClick={() => onTokenClick(token)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}