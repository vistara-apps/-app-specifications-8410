import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Button } from '../ui/Button';
import { useApp } from '../../context/AppContext';
import { RefreshCw, Zap } from 'lucide-react';

interface HeaderProps {
  onUnlockPremium: () => void;
}

export function Header({ onUnlockPremium }: HeaderProps) {
  const { isLoading, premiumUnlocked, refreshData } = useApp();

  return (
    <div className="h-16 bg-surface border-b border-border px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={refreshData}
          disabled={isLoading}
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      <div className="flex items-center gap-4">
        {!premiumUnlocked && (
          <Button
            variant="primary"
            size="sm"
            onClick={onUnlockPremium}
            className="bg-gradient-to-r from-primary to-accent"
          >
            <Zap className="w-4 h-4 mr-2" />
            Unlock AI Insights - $2
          </Button>
        )}
        <ConnectButton />
      </div>
    </div>
  );
}