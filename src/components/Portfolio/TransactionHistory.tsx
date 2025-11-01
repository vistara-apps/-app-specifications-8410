import React from 'react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../ui/Badge';
import { ExternalLink, ArrowUpRight, ArrowDownLeft, RefreshCw } from 'lucide-react';

interface TransactionHistoryProps {
  tokenSymbol: string;
  walletId: string;
}

export function TransactionHistory({ tokenSymbol, walletId }: TransactionHistoryProps) {
  const { transactions } = useApp();

  const filteredTransactions = transactions.filter(
    tx => (tx.tokenIn === tokenSymbol || tx.tokenOut === tokenSymbol) && tx.walletId === walletId
  ).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'BUY':
        return <ArrowDownLeft className="w-4 h-4 text-profit" />;
      case 'SELL':
        return <ArrowUpRight className="w-4 h-4 text-loss" />;
      case 'SWAP':
        return <RefreshCw className="w-4 h-4 text-primary" />;
      default:
        return <RefreshCw className="w-4 h-4 text-textMuted" />;
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'BUY':
        return 'profit';
      case 'SELL':
        return 'loss';
      default:
        return 'primary';
    }
  };

  if (filteredTransactions.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center mx-auto mb-3">
          <RefreshCw className="w-6 h-6 text-textMuted" />
        </div>
        <p className="text-textMuted">No transactions found for {tokenSymbol}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-text mb-4">Transaction History</h3>
      
      {filteredTransactions.map((transaction, index) => (
        <div key={transaction.txHash} className="p-4 bg-surface rounded-lg border border-border">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              {getTransactionIcon(transaction.type)}
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant={getTransactionColor(transaction.type) as any}>
                    {transaction.type}
                  </Badge>
                  <span className="text-sm text-textMuted">
                    {new Date(transaction.timestamp).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-xs text-textMuted mt-1">
                  {transaction.chain} • Block {transaction.blockNumber.toLocaleString()}
                </p>
              </div>
            </div>
            
            <button className="p-1 rounded-md hover:bg-surfaceHover group">
              <ExternalLink className="w-4 h-4 text-textMuted group-hover:text-primary" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-textMuted mb-1">Amount</p>
              <p className="text-text font-medium">
                {transaction.tokenIn === tokenSymbol 
                  ? `${transaction.amountIn.toFixed(4)} ${transaction.tokenIn}`
                  : `${transaction.amountOut.toFixed(4)} ${transaction.tokenOut}`
                }
              </p>
            </div>
            <div>
              <p className="text-textMuted mb-1">Price</p>
              <p className="text-text font-medium">{formatCurrency(transaction.priceUSD)}</p>
            </div>
            <div>
              <p className="text-textMuted mb-1">Value</p>
              <p className="text-text font-medium">
                {formatCurrency(transaction.priceUSD * (
                  transaction.tokenIn === tokenSymbol ? transaction.amountIn : transaction.amountOut
                ))}
              </p>
            </div>
            <div>
              <p className="text-textMuted mb-1">Gas Fee</p>
              <p className="text-text font-medium">{formatCurrency(transaction.gasCost)}</p>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-xs text-textMuted font-mono">
              Tx: {transaction.txHash}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}