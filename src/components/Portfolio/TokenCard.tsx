import React from 'react';
import { TokenHolding } from '../../types';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Share2, ExternalLink } from 'lucide-react';

interface TokenCardProps {
  token: TokenHolding;
  onClick: () => void;
}

export function TokenCard({ token, onClick }: TokenCardProps) {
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

  const pnlPercentage = token.totalInvestedUSD > 0 
    ? (token.totalPnL / token.totalInvestedUSD) * 100 
    : 0;

  const holdingDays = Math.floor((Date.now() - token.firstBuyDate.getTime()) / (1000 * 60 * 60 * 24));

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Simulate Farcaster sharing
    const shareText = `My ${token.tokenSymbol} trade: ${formatPercentage(pnlPercentage)} P&L 📈 Tracked with ChainTrace`;
    
    if (navigator.share) {
      navigator.share({
        title: `${token.tokenSymbol} Performance`,
        text: shareText,
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
      alert('Performance copied to clipboard!');
    }
  };

  return (
    <Card hover className="cursor-pointer group" onClick={onClick}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
              <span className="text-sm font-bold text-white">
                {token.tokenSymbol.slice(0, 2)}
              </span>
            </div>
            <div>
              <h3 className="font-semibold text-text">{token.tokenSymbol}</h3>
              <p className="text-sm text-textMuted">
                {token.currentBalance.toFixed(4)} tokens
              </p>
            </div>
          </div>
          
          <button
            onClick={handleShare}
            className="opacity-0 group-hover:opacity-100 p-1 rounded-md hover:bg-surfaceHover transition-opacity"
          >
            <Share2 className="w-4 h-4 text-textMuted hover:text-primary" />
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-textMuted">Current Value</span>
            <span className="font-medium text-text">{formatCurrency(token.currentValueUSD)}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-textMuted">Total Invested</span>
            <span className="font-medium text-text">{formatCurrency(token.totalInvestedUSD)}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-textMuted">P&L</span>
            <div className="flex items-center gap-2">
              <span className={`font-medium ${token.totalPnL >= 0 ? 'text-profit' : 'text-loss'}`}>
                {formatCurrency(token.totalPnL)}
              </span>
              <Badge variant={token.totalPnL >= 0 ? 'profit' : 'loss'}>
                {formatPercentage(pnlPercentage)}
              </Badge>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-textMuted">Avg Buy Price</span>
            <span className="text-sm text-text">{formatCurrency(token.avgBuyPrice)}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-textMuted">Hold Time</span>
            <span className="text-sm text-text">{holdingDays} days</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}