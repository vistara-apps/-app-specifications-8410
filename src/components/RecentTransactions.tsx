import React from 'react';
import { ArrowUpRight, ArrowDownLeft, ArrowRightLeft } from 'lucide-react';

interface Transaction {
  id: string;
  type: 'buy' | 'sell' | 'swap';
  tokenSymbol: string;
  amount: number;
  priceUSD: number;
  timestamp: string;
  hash: string;
}

const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'buy',
    tokenSymbol: 'ETH',
    amount: 2.5,
    priceUSD: 2340,
    timestamp: '2 hours ago',
    hash: '0x123...abc'
  },
  {
    id: '2',
    type: 'sell',
    tokenSymbol: 'UNI',
    amount: 150,
    priceUSD: 8.45,
    timestamp: '5 hours ago',
    hash: '0x456...def'
  },
  {
    id: '3',
    type: 'swap',
    tokenSymbol: 'USDC',
    amount: 1000,
    priceUSD: 1.0,
    timestamp: '1 day ago',
    hash: '0x789...ghi'
  },
  {
    id: '4',
    type: 'buy',
    tokenSymbol: 'MATIC',
    amount: 500,
    priceUSD: 0.85,
    timestamp: '2 days ago',
    hash: '0xabc...123'
  }
];

export function RecentTransactions() {
  const getIcon = (type: string) => {
    switch (type) {
      case 'buy':
        return <ArrowUpRight className="w-4 h-4 text-profit" />;
      case 'sell':
        return <ArrowDownLeft className="w-4 h-4 text-loss" />;
      case 'swap':
        return <ArrowRightLeft className="w-4 h-4 text-primary" />;
      default:
        return <ArrowUpRight className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'buy':
        return 'text-profit';
      case 'sell':
        return 'text-loss';
      case 'swap':
        return 'text-primary';
      default:
        return 'text-text';
    }
  };

  return (
    <div className="bg-surface rounded-xl p-6 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Recent Transactions</h3>
        <button className="text-primary text-sm hover:underline">View All</button>
      </div>

      <div className="space-y-3">
        {mockTransactions.map((tx) => (
          <div key={tx.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-surfaceHover transition-colors">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-bg rounded-lg flex items-center justify-center">
                {getIcon(tx.type)}
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className={`font-medium capitalize ${getTypeColor(tx.type)}`}>
                    {tx.type}
                  </span>
                  <span className="font-semibold">{tx.tokenSymbol}</span>
                </div>
                <p className="text-textMuted text-sm">{tx.timestamp}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold">{tx.amount} {tx.tokenSymbol}</p>
              <p className="text-textMuted text-sm">${(tx.amount * tx.priceUSD).toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}