export interface KPIData {
  label: string;
  value: string;
  secondary?: string;
  trend: 'up' | 'down' | 'neutral';
  trendValue: string;
  sparklineData?: number[];
}

export interface MonthlyData {
  month: string;
  revenue: number;
  transactions: number;
  seasonalIndex: number;
}

export interface WeeklyRevenue {
  week: number;
  revenue: number;
  label: string;
}

export interface DayOfWeekData {
  day: string;
  revenue: number;
  transactions: number;
  percent: number;
}

export interface StockoutItem {
  sku: string;
  description: string;
  abcClass: 'A' | 'B' | 'C';
  productFamily: string;
  avgWeeklySales: number;
  estWeeklyLostRevenue: number;
  weeksOutOfStock: number;
  cumulativeLostRevenue: number;
  seasonalWindow: string;
}

export interface DeadStockItem {
  sku: string;
  description: string;
  productFamily: string;
  likelyType: 'Staple' | 'Seasonal' | 'Closeout' | 'Unknown';
  lastSaleDate: string;
  daysSinceLastSale: number;
  qtyOnHand: number;
  inventoryValueAtCost: number;
  estHoldingCostMonth: number;
  recommendedAction: string;
}

export interface SeasonalCategory {
  name: string;
  icon: string;
  window: string;
  targetStockDate: string;
  lastYearRevenue: number;
  peakMonth: string;
  peakRevenue: number;
  status: 'on-track' | 'under-stocked' | 'over-stocked' | 'off-season';
  inventoryLevel: number;
}

export interface SKUProductivityTier {
  tier: string;
  revenuePerMonth: string;
  skuCount: number;
  totalRevenue: number;
  action: string;
}

export interface ABCXYZItem {
  sku: string;
  annualRevenue: number;
  demandCV: number;
  abcClass: 'A' | 'B' | 'C';
  xyzClass: 'X' | 'Y' | 'Z';
}

export interface AgingBucket {
  bucket: string;
  staple: number;
  seasonal: number;
  closeout: number;
}

export interface CloseoutBatch {
  batchName: string;
  purchaseDate: string;
  unitsPurchased: number;
  unitsSold: number;
  sellThroughRate: number;
  daysTo80Pct: number | null;
  realizedMargin: number;
  status: 'sold-through' | 'on-track' | 'stalled' | 'markdown';
}

export interface ChatMessage {
  id: string;
  role: 'ai' | 'user';
  content: string;
  timestamp: string;
}

export type Theme = 'light' | 'dark';

export type TierRoute = '/' | '/inventory' | '/buying';
