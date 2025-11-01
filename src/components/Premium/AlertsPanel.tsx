import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Brain, Bell, TrendingUp, Clock } from 'lucide-react';

export function AlertsPanel() {
  const { alerts, premiumUnlocked } = useApp();

  if (!premiumUnlocked) {
    return null;
  }

  if (alerts.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            AI Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Brain className="w-6 h-6 text-primary" />
            </div>
            <p className="text-textMuted">AI is analyzing your trading patterns...</p>
            <p className="text-xs text-textMuted mt-2">This may take a few minutes</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary" />
          AI Trading Insights
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {alerts.map((alert, index) => (
            <div key={index} className="p-4 bg-surface rounded-lg border border-border">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Badge variant="primary">{alert.type}</Badge>
                  {alert.tokenSymbol && (
                    <Badge variant="neutral">{alert.tokenSymbol}</Badge>
                  )}
                </div>
                <span className="text-xs text-textMuted">
                  {new Date(alert.triggeredAt).toLocaleDateString()}
                </span>
              </div>
              
              <p className="text-sm text-text mb-3">{alert.message}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-textMuted">
                  <TrendingUp className="w-3 h-3" />
                  Confidence: {Math.round((alert.metadata.confidence || 0.8) * 100)}%
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    Dismiss
                  </Button>
                  <Button variant="secondary" size="sm">
                    Set Reminder
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}