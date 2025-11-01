import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { TrendingUp, TrendingDown, DollarSign, Wallet } from 'lucide-react';

export function PortfolioSummary() {
  const { portfolioSummary, selectedWallet, wallets } = useApp();
  const { totalValue, totalInvested, totalPnL, pnlPercentage } = portfolioSummary;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);
  };

  const formatPercentage = (value: number) => {
    const formatted = Math.abs(value).toFixed(2);
    return `${value >= 0 ? '+' : '-'}${formatted}%`;
  };

  const getWalletLabel = () => {
    if (!selectedWallet) return 'All Wallets';
    const wallet = wallets.find(w => w.address === selectedWallet);
    return wallet?.label || `${selectedWallet.slice(0, 6)}...${selectedWallet.slice(-4)}`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Portfolio Value */}
      <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-textMuted mb-1">Portfolio Value</p>
              <p className="text-2xl font-bold text-text">{formatCurrency(totalValue)}</p>
              <p className="text-xs text-textMuted mt-1">{getWalletLabel()}</p>
            </div>
            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Total Invested */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-textMuted mb-1">Total Invested</p>
              <p className="text-xl font-semibold text-text">{formatCurrency(totalInvested)}</p>
            </div>
            <div className="w-10 h-10 bg-surface rounded-lg flex items-center justify-center">
              <Wallet className="w-5 h-5 text-textMuted" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Unrealized P&L */}
      <Card className={totalPnL >= 0 ? 'border-profit/20' : 'border-loss/20'}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-textMuted mb-1">Unrealized P&L</p>
              <p className={`text-xl font-semibold ${totalPnL >= 0 ? 'text-profit' : 'text-loss'}`}>
                {formatCurrency(totalPnL)}
              </p>
              <Badge variant={totalPnL >= 0 ? 'profit' : 'loss'} className="mt-1">
                {formatPercentage(pnlPercentage)}
              </Badge>
            </div>
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              totalPnL >= 0 ? 'bg-profit/20' : 'bg-loss/20'
            }`}>
              {totalPnL >= 0 ? (
                <TrendingUp className="w-5 h-5 text-profit" />
              ) : (
                <TrendingDown className="w-5 h-5 text-loss" />
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Badge */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-textMuted mb-1">Performance</p>
              <Badge 
                variant={pnlPercentage >= 10 ? 'profit' : pnlPercentage <= -10 ? 'loss' : 'neutral'}
                className="text-sm px-3 py-1"
              >
                {pnlPercentage >= 10 ? '🚀 Outperforming' : 
                 pnlPercentage <= -10 ? '📉 Underperforming' : 
                 '📊 Stable'}
              </Badge>
              <p className="text-xs text-textMuted mt-2">
                vs. market average
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}