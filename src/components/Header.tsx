import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Plus, Zap, Search, Bell } from 'lucide-react';

interface HeaderProps {
  onAddWallet: () => void;
  onUnlockPremium: () => void;
  premiumUnlocked: boolean;
}

export function Header({ onAddWallet, onUnlockPremium, premiumUnlocked }: HeaderProps) {
  return (
    <header className="bg-surface border-b border-border px-4 md:px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold">Portfolio Tracker</h1>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textMuted w-4 h-4" />
            <input
              type="text"
              placeholder="Search tokens..."
              className="pl-10 pr-4 py-2 bg-bg border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent w-64"
            />
          </div>

          <button className="p-2 text-textMuted hover:text-text transition-colors">
            <Bell className="w-5 h-5" />
          </button>

          <button
            onClick={onAddWallet}
            className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Wallet</span>
          </button>

          {!premiumUnlocked && (
            <button
              onClick={onUnlockPremium}
              className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-colors"
            >
              <Zap className="w-4 h-4" />
              <span>Unlock AI</span>
            </button>
          )}

          <ConnectButton />
        </div>
      </div>
    </header>
  );
}