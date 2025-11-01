export interface User {
  fid: string;
  username: string;
  walletAddresses: string[];
  createdAt: Date;
  premiumUnlocked: boolean;
  notificationPreferences: Record<string, boolean>;
}

export interface Wallet {
  address: string;
  chain: 'ETH' | 'BASE' | 'BSC' | 'SOL' | 'POLYGON';
  label?: string;
  lastSynced: Date;
  transactionCount: number;
  userId: string;
}

export interface Transaction {
  txHash: string;
  walletId: string;
  chain: string;
  type: 'BUY' | 'SELL' | 'SWAP' | 'TRANSFER' | 'STAKE' | 'AIRDROP';
  tokenIn?: string;
  tokenOut?: string;
  amountIn: number;
  amountOut: number;
  priceUSD: number;
  gasCost: number;
  timestamp: Date;
  blockNumber: number;
}

export interface TokenHolding {
  walletId: string;
  tokenSymbol: string;
  tokenAddress: string;
  currentBalance: number;
  totalInvestedUSD: number;
  currentValueUSD: number;
  avgBuyPrice: number;
  realizedPnL: number;
  unrealizedPnL: number;
  totalPnL: number;
  firstBuyDate: Date;
  lastActivityDate: Date;
  logo?: string;
}

export interface Alert {
  userId: string;
  type: 'PATTERN' | 'PRICE' | 'PERFORMANCE';
  message: string;
  tokenSymbol?: string;
  triggeredAt: Date;
  isSent: boolean;
  metadata: Record<string, any>;
}

export interface PortfolioSummary {
  totalValue: number;
  totalInvested: number;
  totalPnL: number;
  pnlPercentage: number;
  topGainer?: TokenHolding;
  topLoser?: TokenHolding;
}