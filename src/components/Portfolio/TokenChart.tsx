import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TokenHolding } from '../../types';
import { generatePriceHistory } from '../../data/mockData';
import { Button } from '../ui/Button';

interface TokenChartProps {
  token: TokenHolding;
}

export function TokenChart({ token }: TokenChartProps) {
  const [period, setPeriod] = useState<'7D' | '30D' | 'ALL'>('30D');
  
  const getDays = () => {
    switch (period) {
      case '7D': return 7;
      case '30D': return 30;
      case 'ALL': return 90;
      default: return 30;
    }
  };

  const data = generatePriceHistory(token.tokenSymbol, getDays());

  const formatPrice = (value: number) => {
    if (value >= 1) {
      return `$${value.toFixed(2)}`;
    } else {
      return `$${value.toFixed(4)}`;
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const currentPrice = data[data.length - 1]?.price || 0;
  const startPrice = data[0]?.price || 0;
  const priceChange = currentPrice - startPrice;
  const priceChangePercent = startPrice > 0 ? (priceChange / startPrice) * 100 : 0;

  return (
    <div className="space-y-4">
      {/* Period Selector */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text">{token.tokenSymbol} Price Chart</h3>
          <p className="text-sm text-textMuted">
            {formatPrice(currentPrice)} 
            <span className={`ml-2 ${priceChange >= 0 ? 'text-profit' : 'text-loss'}`}>
              {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(4)} ({priceChangePercent.toFixed(2)}%)
            </span>
          </p>
        </div>
        <div className="flex gap-1">
          {(['7D', '30D', 'ALL'] as const).map((p) => (
            <Button
              key={p}
              variant={period === p ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setPeriod(p)}
            >
              {p}
            </Button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 20%, 28%)" />
            <XAxis 
              dataKey="timestamp"
              tickFormatter={formatDate}
              stroke="hsl(217, 10%, 64%)"
              fontSize={12}
            />
            <YAxis 
              tickFormatter={formatPrice}
              stroke="hsl(217, 10%, 64%)"
              fontSize={12}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(217, 33%, 17%)',
                border: '1px solid hsl(217, 20%, 28%)',
                borderRadius: '8px',
                color: 'hsl(210, 40%, 98%)',
              }}
              labelFormatter={(timestamp) => formatDate(timestamp)}
              formatter={(value: number) => [formatPrice(value), 'Price']}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke="hsl(217, 91%, 60%)"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: 'hsl(217, 91%, 60%)' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Trading Markers Info */}
      <div className="p-3 bg-surface rounded-lg">
        <p className="text-xs text-textMuted">
          💡 Chart shows historical price data. Buy/sell markers available in premium version.
        </p>
      </div>
    </div>
  );
}