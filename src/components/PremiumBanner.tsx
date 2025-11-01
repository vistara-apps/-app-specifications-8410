import React from 'react';
import { Zap, Brain, TrendingUp } from 'lucide-react';

interface PremiumBannerProps {
  onUnlock: () => void;
}

export function PremiumBanner({ onUnlock }: PremiumBannerProps) {
  return (
    <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Unlock AI Pattern Recognition</h3>
            <p className="text-white/80">
              Discover your trading patterns and get alerts to improve your decisions
            </p>
          </div>
        </div>
        <button
          onClick={onUnlock}
          className="flex items-center space-x-2 bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          <Zap className="w-4 h-4" />
          <span>Unlock for $2</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/20">
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-4 h-4 text-white/80" />
          <span className="text-sm">Pattern Detection</span>
        </div>
        <div className="flex items-center space-x-2">
          <Zap className="w-4 h-4 text-white/80" />
          <span className="text-sm">Smart Alerts</span>
        </div>
        <div className="flex items-center space-x-2">
          <Brain className="w-4 h-4 text-white/80" />
          <span className="text-sm">AI Insights</span>
        </div>
      </div>
    </div>
  );
}