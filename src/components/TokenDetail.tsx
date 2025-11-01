import React, { useState } from 'react';
import { ArrowLeft, Share2, ExternalLink } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import type { Token } from '../App';

interface TokenDetailProps {
  token: Token;
  onBack: () => void;
}

const priceData = [
  { time: '6M', price: 1800 },
  { time: '5M', price: 2100 },
  { time: '4M', price: 1950 },
  { time: '3M', price: 2400 },
  { time: '2M', price: 2200 },
  { time: '1M', price: 2650 },
  { time: 'Now', price: 2340 },
];

const transactions = [
  { type: 'buy', amount: 1.5, price: 1850, date: '2024-01-15', hash: '0x123...abc' },
  { type: 'buy', amount: 0.8, price: 2100, date: '2024-02-20', hash: '0x456...def' },
  { type: 'sell', amount: 0.3, price: 2400, date: '2024-03-10', hash: '0x789...ghi' },
];

export function TokenDetail({ token, onBack }: TokenDetailProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const isProfit = token.pnlUSD >= 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 rounded-lg bg-surface hover:bg-surfaceHover transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white font-bold">{token.symbol.slice(0, 2)}</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold">{token.name}</h1>
              <p className="text-textMuted">{token.symbol} • {token.chain}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 bg-surface px-4 py-2 rounded-lg hover:bg-surfaceHover transition-colors">
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
          <button className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
            <ExternalLink className="w-4 h-4" />
            <span>View on Explorer</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-surface rounded-xl p-6">
          <p className="text-textMuted text-sm mb-2">Current Balance</p>
          <p className="text-2xl font-bold">{token.balance.toFixed(4)}</p>
          <p className="text-textMuted text-sm">{token.symbol}</p>
        </div>

        <div className="bg-surface rounded-xl p-6">
          <p className="text-textMuted text-sm mb-2">Current Value</p>
          <p className="text-2xl font-bold">${token.currentValueUSD.toLocaleString()}</p>
          <p className="text-textMuted text-sm">${token.currentPrice.toFixed(2)} per {token.symbol}</p>
        </div>

        <div className="bg-surface rounded-xl p-6">
          <p className="text-textMuted text-sm mb-2">Total P&L</p>
          <p className={`text-2xl font-bold ${isProfit ? 'text-profit' : 'text-loss'}`}>
            {isProfit ? '+' : ''}${token.pnlUSD.toLocaleString()}
          </p>
          <p className={`text-sm ${isProfit ? 'text-profit' : 'text-loss'}`}>
            {isProfit ? '+' : ''}{token.pnlPercentage.toFixed(2)}%
          </p>
        </div>

        <div className="bg-surface rounded-xl p-6">
          <p className="text-textMuted text-sm mb-2">Avg Buy Price</p>
          <p className="text-2xl font-bold">${token.avgBuyPrice.toFixed(2)}</p>
          <p className="text-textMuted text-sm">Hold time: {token.holdTime}</p>
        </div>
      </div>

      <div className="bg-surface rounded-xl p-6">
        <div className="flex items-center space-x-6 mb-6">
          {['overview', 'transactions', 'chart'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 border-b-2 transition-colors capitalize ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-textMuted hover:text-text'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Performance Metrics</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-textMuted">Total Invested</span>
                  <span className="font-semibold">${token.totalInvestedUSD.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textMuted">Current Value</span>
                  <span className="font-semibold">${token.currentValueUSD.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textMuted">Realized P&L</span>
                  <span className="font-semibold text-profit">+$1,240</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textMuted">Unrealized P&L</span>
                  <span className={`font-semibold ${isProfit ? 'text-profit' : 'text-loss'}`}>
                    {isProfit ? '+' : ''}${token.pnlUSD.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Trade Statistics</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-textMuted">Total Trades</span>
                  <span className="font-semibold">7</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textMuted">Win Rate</span>
                  <span className="font-semibold text-profit">85.7%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textMuted">Best Trade</span>
                  <span className="font-semibold text-profit">+$2,100</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textMuted">Worst Trade</span>
                  <span className="font-semibold text-loss">-$320</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'chart' && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Price Chart</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={priceData}>
                  <XAxis dataKey="time" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="price"
                    stroke="hsl(217, 91%, 60%)"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'transactions' && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Transaction History</h3>
            <div className="space-y-3">
              {transactions.map((tx, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-bg rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      tx.type === 'buy' ? 'bg-profit/20 text-profit' : 'bg-loss/20 text-loss'
                    }`}>
                      {tx.type === 'buy' ? '↗' : '↙'}
                    </div>
                    <div>
                      <p className="font-semibold capitalize">{tx.type} {token.symbol}</p>
                      <p className="text-textMuted text-sm">{tx.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{tx.amount} {token.symbol}</p>
                    <p className="text-textMuted text-sm">${tx.price.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}