import React from 'react';
import { 
  BarChart3, 
  Wallet, 
  TrendingUp, 
  Bell, 
  Settings, 
  PieChart,
  Activity,
  Target
} from 'lucide-react';

const menuItems = [
  { icon: PieChart, label: 'Portfolio', active: true },
  { icon: Wallet, label: 'Wallets' },
  { icon: Activity, label: 'Transactions' },
  { icon: TrendingUp, label: 'Analytics' },
  { icon: Target, label: 'Alerts' },
  { icon: BarChart3, label: 'Reports' },
  { icon: Settings, label: 'Settings' },
];

export function Sidebar() {
  return (
    <div className="w-64 bg-surface border-r border-border h-screen flex flex-col">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold">ChainTrace</span>
        </div>
      </div>

      <nav className="flex-1 px-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.label}>
              <button
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  item.active
                    ? 'bg-primary text-white'
                    : 'text-textMuted hover:text-text hover:bg-surfaceHover'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3 px-4 py-3">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full"></div>
          <div>
            <div className="text-sm font-medium">vitalik.eth</div>
            <div className="text-xs text-textMuted">Free Plan</div>
          </div>
        </div>
      </div>
    </div>
  );
}