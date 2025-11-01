import React, { useState } from 'react';
import { Dialog, DialogHeader, DialogContent, DialogTitle } from '../ui/Dialog';
import { Button } from '../ui/Button';
import { useApp } from '../../context/AppContext';
import { usePaymentContext } from '../../hooks/usePaymentContext';
import { Zap, TrendingUp, Bell, Brain, Loader2, CheckCircle } from 'lucide-react';

interface PremiumDialogProps {
  open: boolean;
  onClose: () => void;
}

export function PremiumDialog({ open, onClose }: PremiumDialogProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { unlockPremium } = useApp();
  const { createSession } = usePaymentContext();

  const features = [
    {
      icon: Brain,
      title: 'AI Pattern Recognition',
      description: 'Detect trading patterns and behavioral biases in your transaction history'
    },
    {
      icon: Bell,
      title: 'Smart Alerts',
      description: 'Get notified when you\'re about to repeat past mistakes or miss opportunities'
    },
    {
      icon: TrendingUp,
      title: 'Performance Benchmarks',
      description: 'Compare your trades against market performance and optimize strategies'
    }
  ];

  const handleUnlock = async () => {
    setIsProcessing(true);
    
    try {
      // Process payment via X402
      await createSession();
      
      // Unlock premium features
      await unlockPremium();
      
      setIsSuccess(true);
      setTimeout(() => {
        onClose();
        setIsSuccess(false);
        setIsProcessing(false);
      }, 2000);
    } catch (error) {
      console.error('Payment failed:', error);
      setIsProcessing(false);
      alert('Payment failed. Please try again.');
    }
  };

  if (isSuccess) {
    return (
      <Dialog open={open} onClose={() => {}}>
        <DialogContent className="text-center">
          <div className="w-16 h-16 bg-profit/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-profit" />
          </div>
          <h2 className="text-xl font-bold text-text mb-2">Premium Unlocked!</h2>
          <p className="text-textMuted">AI is analyzing your trading patterns...</p>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-primary" />
          Unlock AI Insights
        </DialogTitle>
      </DialogHeader>
      
      <DialogContent>
        <div className="space-y-6">
          {/* Pricing */}
          <div className="text-center p-6 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg border border-primary/20">
            <div className="text-3xl font-bold text-text mb-2">$2 USD</div>
            <p className="text-textMuted">One-time unlock • Lifetime access</p>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <h3 className="font-semibold text-text">What you get:</h3>
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center mt-1">
                  <feature.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-text">{feature.title}</h4>
                  <p className="text-sm text-textMuted">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Example Insight */}
          <div className="p-4 bg-surface rounded-lg border border-border">
            <h4 className="font-medium text-text mb-2">Example AI Insight:</h4>
            <p className="text-sm text-textMuted italic">
              "You sell ETH winners 23% too early on average. Your best trades were held 12+ days. 
              Consider setting longer hold targets to maximize profits."
            </p>
          </div>

          {/* Payment Button */}
          <div className="flex gap-3 pt-4">
            <Button
              variant="secondary"
              onClick={onClose}
              disabled={isProcessing}
              className="flex-1"
            >
              Maybe Later
            </Button>
            <Button
              onClick={handleUnlock}
              disabled={isProcessing}
              className="flex-1 bg-gradient-to-r from-primary to-accent"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 mr-2" />
                  Unlock for $2
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}