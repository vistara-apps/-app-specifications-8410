import React, { useState } from 'react';
import { X, Brain, Zap, TrendingUp, Check } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface PremiumModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

const features = [
  'AI Pattern Recognition',
  'Smart Trading Alerts',
  'Performance Benchmarks',
  'Advanced Analytics',
  'Custom Notifications',
  'Priority Support'
];

export function PremiumModal({ onClose, onSuccess }: PremiumModalProps) {
  const [loading, setLoading] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePayment = async () => {
    try {
      setLoading(true);
      await createSession();
      onSuccess();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-surface rounded-xl p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Unlock AI Insights</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-surfaceHover transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-lg font-semibold mb-2">AI Pattern Recognition</h3>
          <p className="text-textMuted">
            Unlock AI-powered insights to improve your trading decisions and maximize profits.
          </p>
        </div>

        <div className="space-y-3 mb-6">
          {features.map((feature) => (
            <div key={feature} className="flex items-center space-x-3">
              <div className="w-5 h-5 bg-profit rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm">{feature}</span>
            </div>
          ))}
        </div>

        <div className="bg-bg rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold">One-time Payment</span>
            <span className="text-2xl font-bold text-primary">$2.00</span>
          </div>
          <p className="text-textMuted text-sm mt-1">
            Lifetime access to all AI features
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onClose}
            className="flex-1 bg-bg border border-border px-4 py-2 rounded-lg hover:bg-surfaceHover transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handlePayment}
            disabled={loading}
            className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Zap className="w-4 h-4" />
                <span>Unlock for $2</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}