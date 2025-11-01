import React from 'react';
import { TokenHolding } from '../../types';
import { Dialog, DialogHeader, DialogContent, DialogTitle } from '../ui/Dialog';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/Tabs';
import { Badge } from '../ui/Badge';
import { TokenChart } from './TokenChart';
import { TransactionHistory } from './TransactionHistory';
import { Button } from '../ui/Button';
import { Share2, ExternalLink } from 'lucide-react';

interface TokenDetailDialogProps {
  token: TokenHolding;
  open: boolean;
  onClose: () => void;
}

export function TokenDetailDialog({ token, open, onClose }: TokenDetailDialogProps) {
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

  const handleShare = () => {
    const shareText = `My ${token.tokenSymbol} performance: ${formatPercentage(pnlPercentage)} P&L 📈 Tracked with ChainTrace`;
    
    if (navigator.share) {
      navigator.share({
        title: `${token.tokenSymbol} Performance`,
        text: shareText,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
      alert('Performance copied to clipboard!');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} className="max-w-4xl">
      <DialogHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
              <span className="text-sm font-bold text-white">
                {token.tokenSymbol.slice(0, 2)}
              </span>
            </div>
            <div>
              <DialogTitle>{token.tokenSymbol} Performance</DialogTitle>
              <p className="text-sm text-textMuted">{token.currentBalance.toFixed(4)} tokens</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={handleShare}>
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </DialogHeader>
      
      <DialogContent className="max-h-[80vh] overflow-y-auto">
        {/* Overview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center p-3 bg-surface rounded-lg">
            <p className="text-xs text-textMuted mb-1">Current Value</p>
            <p className="font-semibold text-text">{formatCurrency(token.currentValueUSD)}</p>
          </div>
          <div className="text-center p-3 bg-surface rounded-lg">
            <p className="text-xs text-textMuted mb-1">Total Invested</p>
            <p className="font-semibold text-text">{formatCurrency(token.totalInvestedUSD)}</p>
          </div>
          <div className="text-center p-3 bg-surface rounded-lg">
            <p className="text-xs text-textMuted mb-1">P&L</p>
            <p className={`font-semibold ${token.totalPnL >= 0 ? 'text-profit' : 'text-loss'}`}>
              {formatCurrency(token.totalPnL)}
            </p>
            <Badge variant={token.totalPnL >= 0 ? 'profit' : 'loss'} className="mt-1">
              {formatPercentage(pnlPercentage)}
            </Badge>
          </div>
          <div className="text-center p-3 bg-surface rounded-lg">
            <p className="text-xs text-textMuted mb-1">Hold Time</p>
            <p className="font-semibold text-text">{holdingDays} days</p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="chart">
          <TabsList>
            <TabsTrigger value="chart">Chart</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
          </TabsList>
          
          <TabsContent value="chart">
            <TokenChart token={token} />
          </TabsContent>
          
          <TabsContent value="transactions">
            <TransactionHistory tokenSymbol={token.tokenSymbol} walletId={token.walletId} />
          </TabsContent>
          
          <TabsContent value="insights">
            <div className="space-y-4">
              <div className="p-4 bg-surface rounded-lg">
                <h4 className="font-medium text-text mb-2">Performance Analysis</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-textMuted">Average Buy Price:</span>
                    <span className="text-text">{formatCurrency(token.avgBuyPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-textMuted">Current Price:</span>
                    <span className="text-text">{formatCurrency(token.currentValueUSD / token.currentBalance)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-textMuted">Price Change:</span>
                    <span className={token.totalPnL >= 0 ? 'text-profit' : 'text-loss'}>
                      {formatPercentage(((token.currentValueUSD / token.currentBalance) - token.avgBuyPrice) / token.avgBuyPrice * 100)}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-surface rounded-lg">
                <h4 className="font-medium text-text mb-2">Trading Summary</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-textMuted">First Purchase:</span>
                    <span className="text-text">{token.firstBuyDate.toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-textMuted">Last Activity:</span>
                    <span className="text-text">{token.lastActivityDate.toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-textMuted">Holding Period:</span>
                    <span className="text-text">{holdingDays} days</span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}