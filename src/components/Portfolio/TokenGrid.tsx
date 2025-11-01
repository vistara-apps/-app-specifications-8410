import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TokenCard } from './TokenCard';
import { TokenDetailDialog } from './TokenDetailDialog';
import { TokenHolding } from '../../types';

export function TokenGrid() {
  const { tokenHoldings, selectedWallet } = useApp();
  const [selectedToken, setSelectedToken] = useState<TokenHolding | null>(null);

  const filteredHoldings = selectedWallet 
    ? tokenHoldings.filter(h => h.walletId === selectedWallet)
    : tokenHoldings;

  const sortedHoldings = [...filteredHoldings].sort((a, b) => b.currentValueUSD - a.currentValueUSD);

  if (sortedHoldings.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">💼</span>
        </div>
        <h3 className="text-lg font-semibold text-text mb-2">No tokens found</h3>
        <p className="text-textMuted">
          {selectedWallet 
            ? 'This wallet has no token holdings yet.' 
            : 'Add a wallet to start tracking your portfolio.'
          }
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedHoldings.map((token) => (
          <TokenCard
            key={`${token.walletId}-${token.tokenSymbol}`}
            token={token}
            onClick={() => setSelectedToken(token)}
          />
        ))}
      </div>

      {selectedToken && (
        <TokenDetailDialog
          token={selectedToken}
          open={!!selectedToken}
          onClose={() => setSelectedToken(null)}
        />
      )}
    </>
  );
}