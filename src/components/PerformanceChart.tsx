import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const chartData = [
  { time: '6M', value: 45000 },
  { time: '5M', value: 52000 },
  { time: '4M', value: 48000 },
  { time: '3M', value: 61000 },
  { time: '2M', value: 55000 },
  { time: '1M', value: 67000 },
  { time: 'Now', value: 73500 },
];

const timeframes = ['7D', '30D', '3M', '6M', '1Y', 'All'];

export function PerformanceChart() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('6M');

  return (
    <div className="bg-surface rounded-xl p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Portfolio Performance</h3>
        <div className="flex items-center space-x-1 bg-bg rounded-lg p-1">
          {timeframes.map((timeframe) => (
            <button
              key={timeframe}
              onClick={() => setSelectedTimeframe(timeframe)}
              className={`px-3 py-1 rounded text-sm transition-colors ${
                selectedTimeframe === timeframe
                  ? 'bg-primary text-white'
                  : 'text-textMuted hover:text-text'
              }`}
            >
              {timeframe}
            </button>
          ))}
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B7280', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B7280', fontSize: 12 }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(217, 33%, 17%)',
                border: '1px solid hsl(217, 20%, 28%)',
                borderRadius: '8px',
                color: 'hsl(210, 40%, 98%)'
              }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, 'Value']}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="hsl(217, 91%, 60%)"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6, fill: 'hsl(217, 91%, 60%)' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <p className="text-textMuted text-sm">24h Change</p>
          <p className="text-profit font-semibold">+$2,340 (+3.2%)</p>
        </div>
        <div className="text-center">
          <p className="text-textMuted text-sm">7d Change</p>
          <p className="text-profit font-semibold">+$5,670 (+8.1%)</p>
        </div>
        <div className="text-center">
          <p className="text-textMuted text-sm">30d Change</p>
          <p className="text-profit font-semibold">+$12,500 (+20.5%)</p>
        </div>
      </div>
    </div>
  );
}