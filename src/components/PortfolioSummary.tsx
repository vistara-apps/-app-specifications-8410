import React from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

interface PortfolioSummaryProps {
  totalValue: number;
  totalPnL: number;
  totalPnLPercentage: number;
  totalInvested: number;
}

export function PortfolioSummary({ totalValue, totalPnL, totalPnLPercentage, totalInvested }: PortfolioSummaryProps) {
  const isProfit = totalPnL >= 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-surface rounded-xl p-6 shadow-card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-textMuted text-sm">Portfolio Value</p>
            <p className="text-2xl font-bold">${totalValue.toLocaleString()}</p>
          </div>
          <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
            <DollarSign className="w-6 h-6 text-primary" />
          </div>
        </div>
      </div>

      <div className={`bg-surface rounded-xl p-6 shadow-card ${isProfit ? 'border-l-4 border-profit' : 'border-l-4 border-loss'}`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-textMuted text-sm">Total P&L</p>
            <p className={`text-2xl font-bold ${isProfit ? 'text-profit' : 'text-loss'}`}>
              {isProfit ? '+' : ''}${totalPnL.toLocaleString()}
            </p>
            <p className={`text-sm ${isProfit ? 'text-profit' : 'text-loss'}`}>
              {isProfit ? '+' : ''}{totalPnLPercentage.toFixed(2)}%
            </p>
          </div>
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
            isProfit ? 'bg-profit/20' : 'bg-loss/20'
          }`}>
            {isProfit ? (
              <TrendingUp className={`w-6 h-6 ${isProfit ? 'text-profit' : 'text-loss'}`} />
            ) : (
              <TrendingDown className={`w-6 h-6 ${isProfit ? 'text-profit' : 'text-loss'}`} />
            )}
          </div>
        </div>
      </div>

      <div className="bg-surface rounded-xl p-6 shadow-card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-textMuted text-sm">Total Invested</p>
            <p className="text-2xl font-bold">${totalInvested.toLocaleString()}</p>
          </div>
          <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-accent" />
          </div>
        </div>
      </div>
    </div>
  );
}