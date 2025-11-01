import { TokenHolding, Transaction, Wallet } from '../types';

export const mockWallets: Wallet[] = [
  {
    address: '0x742d35cc2b7849d8b3b7c...f8a9b',
    chain: 'ETH',
    label: 'Main Wallet',
    lastSynced: new Date(),
    transactionCount: 156,
    userId: 'user-1',
  },
  {
    address: '0x8ba1f109551bd432...2c5a8',
    chain: 'BASE',
    label: 'Base Trading',
    lastSynced: new Date(),
    transactionCount: 89,
    userId: 'user-1',
  },
];

export const mockTokenHoldings: TokenHolding[] = [
  {
    walletId: '0x742d35cc2b7849d8b3b7c...f8a9b',
    tokenSymbol: 'ETH',
    tokenAddress: '0x...',
    currentBalance: 5.234,
    totalInvestedUSD: 12450,
    currentValueUSD: 16890.50,
    avgBuyPrice: 2379.45,
    realizedPnL: 0,
    unrealizedPnL: 4440.50,
    totalPnL: 4440.50,
    firstBuyDate: new Date('2024-01-15'),
    lastActivityDate: new Date('2024-12-20'),
    logo: '/crypto/eth.png',
  },
  {
    walletId: '0x742d35cc2b7849d8b3b7c...f8a9b',
    tokenSymbol: 'USDC',
    tokenAddress: '0x...',
    currentBalance: 8456.78,
    totalInvestedUSD: 8456.78,
    currentValueUSD: 8456.78,
    avgBuyPrice: 1.00,
    realizedPnL: 0,
    unrealizedPnL: 0,
    totalPnL: 0,
    firstBuyDate: new Date('2024-02-01'),
    lastActivityDate: new Date('2024-12-21'),
    logo: '/crypto/usdc.png',
  },
  {
    walletId: '0x742d35cc2b7849d8b3b7c...f8a9b',
    tokenSymbol: 'LINK',
    tokenAddress: '0x...',
    currentBalance: 234.67,
    totalInvestedUSD: 4200,
    currentValueUSD: 3890.12,
    avgBuyPrice: 17.89,
    realizedPnL: 0,
    unrealizedPnL: -309.88,
    totalPnL: -309.88,
    firstBuyDate: new Date('2024-03-10'),
    lastActivityDate: new Date('2024-12-18'),
    logo: '/crypto/link.png',
  },
  {
    walletId: '0x8ba1f109551bd432...2c5a8',
    tokenSymbol: 'DEGEN',
    tokenAddress: '0x...',
    currentBalance: 15678.9,
    totalInvestedUSD: 890,
    currentValueUSD: 2145.67,
    avgBuyPrice: 0.0567,
    realizedPnL: 0,
    unrealizedPnL: 1255.67,
    totalPnL: 1255.67,
    firstBuyDate: new Date('2024-11-01'),
    lastActivityDate: new Date('2024-12-22'),
    logo: '/crypto/degen.png',
  },
  {
    walletId: '0x8ba1f109551bd432...2c5a8',
    tokenSymbol: 'HIGHER',
    tokenAddress: '0x...',
    currentBalance: 5432.1,
    totalInvestedUSD: 1200,
    currentValueUSD: 945.33,
    avgBuyPrice: 0.221,
    realizedPnL: 0,
    unrealizedPnL: -254.67,
    totalPnL: -254.67,
    firstBuyDate: new Date('2024-11-15'),
    lastActivityDate: new Date('2024-12-19'),
    logo: '/crypto/higher.png',
  },
];

export const mockTransactions: Transaction[] = [
  {
    txHash: '0xabc123...',
    walletId: '0x742d35cc2b7849d8b3b7c...f8a9b',
    chain: 'ETH',
    type: 'BUY',
    tokenIn: 'USDC',
    tokenOut: 'ETH',
    amountIn: 3200,
    amountOut: 1.345,
    priceUSD: 2379.45,
    gasCost: 25.67,
    timestamp: new Date('2024-12-20T14:30:00Z'),
    blockNumber: 18950000,
  },
  {
    txHash: '0xdef456...',
    walletId: '0x742d35cc2b7849d8b3b7c...f8a9b',
    chain: 'ETH',
    type: 'SELL',
    tokenIn: 'LINK',
    tokenOut: 'USDC',
    amountIn: 45.2,
    amountOut: 750.89,
    priceUSD: 16.62,
    gasCost: 18.34,
    timestamp: new Date('2024-12-18T09:15:00Z'),
    blockNumber: 18945000,
  },
  {
    txHash: '0xghi789...',
    walletId: '0x8ba1f109551bd432...2c5a8',
    chain: 'BASE',
    type: 'BUY',
    tokenIn: 'ETH',
    tokenOut: 'DEGEN',
    amountIn: 0.1,
    amountOut: 2500,
    priceUSD: 0.134,
    gasCost: 2.45,
    timestamp: new Date('2024-12-22T16:45:00Z'),
    blockNumber: 8750000,
  },
];

// Generate historical price data for charts
export const generatePriceHistory = (symbol: string, days: number = 30) => {
  const data = [];
  const now = new Date();
  const basePrice = {
    'ETH': 3200,
    'LINK': 16.6,
    'DEGEN': 0.137,
    'HIGHER': 0.174,
    'USDC': 1.0,
  }[symbol] || 100;

  for (let i = days; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const volatility = Math.random() * 0.1 - 0.05; // ±5% daily volatility
    const price = basePrice * (1 + volatility * (days - i) / days);
    
    data.push({
      timestamp: date.getTime(),
      date: date.toISOString().split('T')[0],
      price: price,
      volume: Math.random() * 1000000,
    });
  }
  
  return data;
};