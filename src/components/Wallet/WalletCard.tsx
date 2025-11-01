import React from 'react';
import { Wallet } from '../../types';
import { useApp } from '../../context/AppContext';
import { Badge } from '../ui/Badge';
import { MoreVertical, Trash2 } from 'lucide-react';
import { clsx } from 'clsx';

interface WalletCardProps {
  wallet: Wallet;
  isSelected: boolean;
  onClick: () => void;
}

export function WalletCard({ wallet, isSelected, onClick }: WalletCardProps) {
  const { tokenHoldings, removeWallet } = useApp();

  const walletHoldings = tokenHoldings.filter(h => h.walletId === wallet.address);
  const totalValue = walletHoldings.reduce((sum, h) => sum + h.currentValueUSD, 0);

  const getChainColor = (chain: string) => {
    const colors = {
      ETH: 'bg-blue-500',
      BASE: 'bg-blue-600',
      BSC: 'bg-yellow-500',
      SOL: 'bg-purple-500',
      POLYGON: 'bg-purple-600',
    };
    return colors[chain as keyof typeof colors] || 'bg-gray-500';
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Remove this wallet from tracking?')) {
      removeWallet(wallet.address);
    }
  };

  return (
    <div
      onClick={onClick}
      className={clsx(
        'p-3 rounded-lg border transition-colors cursor-pointer group',
        isSelected
          ? 'border-primary bg-primary/5'
          : 'border-border hover:border-border/50'
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3 flex-1">
          <div className={clsx('w-8 h-8 rounded-full flex items-center justify-center', getChainColor(wallet.chain))}>
            <span className="text-xs font-bold text-white">
              {wallet.chain === 'ETH' ? 'Ξ' : wallet.chain[0]}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text truncate">
              {wallet.label || formatAddress(wallet.address)}
            </p>
            <p className="text-xs text-textMuted">
              {formatAddress(wallet.address)}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="neutral">
                {wallet.transactionCount} txs
              </Badge>
              <span className="text-xs text-textMuted">
                ${totalValue.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
        
        <button
          onClick={handleRemove}
          className="opacity-0 group-hover:opacity-100 p-1 rounded-md hover:bg-surfaceHover transition-opacity"
        >
          <Trash2 className="w-3 h-3 text-textMuted hover:text-danger" />
        </button>
      </div>
    </div>
  );
}