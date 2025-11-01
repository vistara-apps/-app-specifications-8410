import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { Token } from '../App';

interface TokenCardProps {
  token: Token;
  onClick: () => void;
}

export function TokenCard({ token, onClick }: TokenCardProps) {
  const isProfit = token.pnlUSD >= 0;

  return (
    <div 
      className="bg-surface rounded-xl p-4 shadow-card hover:shadow-cardHover transition-all cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-white font-bold text-sm">{token.symbol.slice(0, 2)}</span>
          </div>
          <div>
            <h3 className="font-semibold">{token.symbol}</h3>
            <p className="text-textMuted text-sm">{token.name}</p>
          </div>
        </div>
        <ExternalLink className="w-4 h-4 text-textMuted group-hover:text-text transition-colors" />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-textMuted text-sm">Balance</span>
          <span className="font-medium">{token.balance.toFixed(4)} {token.symbol}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-textMuted text-sm">Value</span>
          <span className="font-semibold">${token.currentValueUSD.toLocaleString()}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-textMuted text-sm">P&L</span>
          <div className="text-right">
            <div className={`font-semibold ${isProfit ? 'text-profit' : 'text-loss'}`}>
              {isProfit ? '+' : ''}${token.pnlUSD.toLocaleString()}
            </div>
            <div className={`text-sm ${isProfit ? 'text-profit' : 'text-loss'}`}>
              {isProfit ? '+' : ''}{token.pnlPercentage.toFixed(2)}%
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-border">
          <div className="flex justify-between text-sm">
            <span className="text-textMuted">Avg Buy</span>
            <span>${token.avgBuyPrice.toFixed(4)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-textMuted">Hold Time</span>
            <span>{token.holdTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
}