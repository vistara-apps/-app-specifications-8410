import React from 'react';
import { useApp } from '../../context/AppContext';
import { WalletCard } from '../Wallet/WalletCard';
import { Button } from '../ui/Button';
import { Plus, Wallet as WalletIcon, TrendingUp, Bell, Settings } from 'lucide-react';
import { clsx } from 'clsx';

interface SidebarProps {
  onAddWallet: () => void;
}

export function Sidebar({ onAddWallet }: SidebarProps) {
  const { wallets, selectedWallet, selectWallet } = useApp();

  const menuItems = [
    { icon: TrendingUp, label: 'Portfolio', active: true },
    { icon: Bell, label: 'Alerts', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ];

  return (
    <div className="w-64 bg-surface border-r border-border h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-text">ChainTrace</h1>
            <p className="text-xs text-textMuted">Portfolio Tracker</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-3 py-4 border-b border-border">
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.label}
              className={clsx(
                'w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                item.active
                  ? 'bg-primary/10 text-primary'
                  : 'text-textMuted hover:text-text hover:bg-surfaceHover'
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Wallets Section */}
      <div className="flex-1 px-3 py-4 overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-text flex items-center gap-2">
            <WalletIcon className="w-4 h-4" />
            Wallets
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onAddWallet}
            className="h-6 w-6 p-0"
          >
            <Plus className="w-3 h-3" />
          </Button>
        </div>

        {/* All Wallets Option */}
        <button
          onClick={() => selectWallet(null)}
          className={clsx(
            'w-full p-3 rounded-lg border transition-colors mb-2 text-left',
            selectedWallet === null
              ? 'border-primary bg-primary/5'
              : 'border-border hover:border-border/50'
          )}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-surfaceHover rounded-full flex items-center justify-center">
              <WalletIcon className="w-4 h-4 text-text" />
            </div>
            <div>
              <p className="text-sm font-medium text-text">All Wallets</p>
              <p className="text-xs text-textMuted">{wallets.length} wallets</p>
            </div>
          </div>
        </button>

        {/* Individual Wallets */}
        <div className="space-y-2">
          {wallets.map((wallet) => (
            <WalletCard
              key={wallet.address}
              wallet={wallet}
              isSelected={selectedWallet === wallet.address}
              onClick={() => selectWallet(wallet.address)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}