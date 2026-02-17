import type {
  MonthlyData,
  WeeklyRevenue,
  DayOfWeekData,
  StockoutItem,
  DeadStockItem,
  SeasonalCategory,
  SKUProductivityTier,
  ABCXYZItem,
  AgingBucket,
  CloseoutBatch,
  ChatMessage,
} from '../types';

// ============================================
// Monthly Revenue & Transactions (2025 actuals from spec)
// ============================================
export const monthlyData: MonthlyData[] = [
  { month: 'Jan', revenue: 87627, transactions: 4295, seasonalIndex: 0.61 },
  { month: 'Feb', revenue: 89184, transactions: 4535, seasonalIndex: 0.62 },
  { month: 'Mar', revenue: 104645, transactions: 5121, seasonalIndex: 0.73 },
  { month: 'Apr', revenue: 128836, transactions: 5776, seasonalIndex: 0.90 },
  { month: 'May', revenue: 183645, transactions: 7097, seasonalIndex: 1.29 },
  { month: 'Jun', revenue: 178417, transactions: 7272, seasonalIndex: 1.25 },
  { month: 'Jul', revenue: 162539, transactions: 6641, seasonalIndex: 1.14 },
  { month: 'Aug', revenue: 155397, transactions: 6488, seasonalIndex: 1.09 },
  { month: 'Sep', revenue: 115834, transactions: 5255, seasonalIndex: 0.81 },
  { month: 'Oct', revenue: 128668, transactions: 5725, seasonalIndex: 0.90 },
  { month: 'Nov', revenue: 156632, transactions: 5981, seasonalIndex: 1.10 },
  { month: 'Dec', revenue: 223082, transactions: 7803, seasonalIndex: 1.56 },
];

// ============================================
// Simulated 52-week revenue (derived from monthly totals)
// ============================================
function generateWeeklyRevenue(): WeeklyRevenue[] {
  const weeks: WeeklyRevenue[] = [];
  const monthWeeks = [4, 4, 5, 4, 4, 5, 4, 5, 4, 4, 5, 4]; // ~52 weeks
  let weekNum = 1;
  for (let m = 0; m < 12; m++) {
    const weeklyAvg = monthlyData[m].revenue / monthWeeks[m];
    for (let w = 0; w < monthWeeks[m]; w++) {
      const variance = 0.85 + Math.random() * 0.30;
      weeks.push({
        week: weekNum,
        revenue: Math.round(weeklyAvg * variance),
        label: `W${weekNum}`,
      });
      weekNum++;
    }
  }
  return weeks;
}
export const weeklyRevenue: WeeklyRevenue[] = generateWeeklyRevenue();

// ============================================
// Day of Week Distribution (2025 actuals)
// ============================================
export const dayOfWeekData: DayOfWeekData[] = [
  { day: 'Mon', revenue: 216955, transactions: 9158, percent: 12.7 },
  { day: 'Tue', revenue: 218229, transactions: 9471, percent: 12.7 },
  { day: 'Wed', revenue: 225118, transactions: 9834, percent: 13.1 },
  { day: 'Thu', revenue: 217878, transactions: 9514, percent: 12.7 },
  { day: 'Fri', revenue: 262002, transactions: 11299, percent: 15.3 },
  { day: 'Sat', revenue: 341988, transactions: 13607, percent: 20.0 },
  { day: 'Sun', revenue: 232336, transactions: 9107, percent: 13.6 },
];

// ============================================
// KPI Summary Values (for Daily Pulse cards)
// ============================================
export const kpiSummary = {
  todayRevenue: 5247,
  mtdRevenue: 89431,
  trailing30DayAvg: 4891,
  todayTransactions: 214,
  avgBasket: 24.52,
  trailingBasketAvg: 23.82,
  aClassStockouts: 47,
  totalAClassSKUs: 4070,
  stockoutPercent: 1.2,
  currentSeasonalIndex: 0.62, // February
  grossMargin: 56.8,
  trailingMargin: 57.1,
  totalRevenue2025: 1714506,
  totalTransactions2025: 71990,
  totalSKUs: 13738,
  medianPrice: 2.99,
  avgPrice: 4.44,
};

// 30-day revenue sparkline
export const revenueSparkline = [
  4200, 4800, 5100, 4600, 3900, 5800, 6200, 4300, 4700, 5000,
  4400, 4100, 5300, 5700, 4900, 4500, 5100, 5600, 4800, 4200,
  5900, 6400, 5200, 4700, 5000, 4300, 5100, 5500, 4900, 5247,
];

// 30-day margin sparkline
export const marginSparkline = [
  56.2, 57.1, 55.8, 56.5, 57.3, 56.9, 55.4, 56.8, 57.5, 56.1,
  55.9, 57.2, 56.4, 55.7, 57.0, 56.6, 55.3, 56.8, 57.4, 56.0,
  55.8, 57.1, 56.5, 55.6, 57.3, 56.9, 55.5, 56.8, 57.2, 56.8,
];

// 30-day transaction sparkline
export const transactionSparkline = [
  195, 210, 225, 198, 180, 245, 268, 192, 205, 218,
  190, 185, 230, 242, 210, 195, 220, 238, 205, 188,
  250, 272, 225, 202, 215, 190, 220, 235, 208, 214,
];

// ============================================
// ABC Classification
// ============================================
export const abcSummary = {
  a: { skus: 4070, pctSKUs: 29.6, revenue: 1371554, pctRevenue: 80.0, avgMargin: 55.8 },
  b: { skus: 4340, pctSKUs: 31.6, revenue: 257192, pctRevenue: 15.0, avgMargin: 54.2 },
  c: { skus: 5328, pctSKUs: 38.8, revenue: 85759, pctRevenue: 5.0, avgMargin: 50.0 },
};

// ============================================
// Stockout Alert Items (sample)
// ============================================
export const stockoutItems: StockoutItem[] = [
  { sku: 'STR-120Q', description: 'Sterilite 120 Qt Box Clear', abcClass: 'A', productFamily: 'Storage', avgWeeklySales: 5.0, estWeeklyLostRevenue: 149.95, weeksOutOfStock: 2, cumulativeLostRevenue: 299.90, seasonalWindow: 'Year-round' },
  { sku: 'COM-2CF', description: 'Coast of Maine Compost 2CF', abcClass: 'A', productFamily: 'Garden', avgWeeklySales: 12.0, estWeeklyLostRevenue: 107.88, weeksOutOfStock: 1, cumulativeLostRevenue: 107.88, seasonalWindow: 'Mar–Jun' },
  { sku: 'BAL-HBD', description: 'Happy Birthday Mylar 18"', abcClass: 'A', productFamily: 'Balloons', avgWeeklySales: 8.0, estWeeklyLostRevenue: 39.92, weeksOutOfStock: 3, cumulativeLostRevenue: 119.76, seasonalWindow: 'Year-round' },
  { sku: 'GC-BDAY', description: 'Birthday Card Assorted', abcClass: 'A', productFamily: 'Greeting Cards', avgWeeklySales: 15.0, estWeeklyLostRevenue: 14.85, weeksOutOfStock: 1, cumulativeLostRevenue: 14.85, seasonalWindow: 'Year-round' },
  { sku: 'STR-66Q', description: 'Sterilite 66 Qt Latch Box', abcClass: 'A', productFamily: 'Storage', avgWeeklySales: 4.0, estWeeklyLostRevenue: 79.96, weeksOutOfStock: 1, cumulativeLostRevenue: 79.96, seasonalWindow: 'Year-round' },
  { sku: 'ICE-50V', description: 'Vaporizer Ice Melt 50lb', abcClass: 'A', productFamily: 'Ice Melt', avgWeeklySales: 18.0, estWeeklyLostRevenue: 269.82, weeksOutOfStock: 1, cumulativeLostRevenue: 269.82, seasonalWindow: 'Nov–Feb' },
  { sku: 'EYE-200', description: 'Reading Glasses +2.00', abcClass: 'B', productFamily: 'Eyewear', avgWeeklySales: 2.0, estWeeklyLostRevenue: 19.98, weeksOutOfStock: 4, cumulativeLostRevenue: 79.92, seasonalWindow: 'Year-round' },
  { sku: 'CLN-409', description: 'Formula 409 Spray 32oz', abcClass: 'B', productFamily: 'Cleaning', avgWeeklySales: 3.0, estWeeklyLostRevenue: 14.97, weeksOutOfStock: 2, cumulativeLostRevenue: 29.94, seasonalWindow: 'Year-round' },
  { sku: 'BAT-AAP', description: 'AA Batteries 4-Pack', abcClass: 'B', productFamily: 'Batteries', avgWeeklySales: 6.0, estWeeklyLostRevenue: 23.94, weeksOutOfStock: 1, cumulativeLostRevenue: 23.94, seasonalWindow: 'Year-round' },
  { sku: 'BEV-TEA', description: 'Benner Iced Tea Gallon', abcClass: 'B', productFamily: 'Beverages', avgWeeklySales: 4.0, estWeeklyLostRevenue: 11.96, weeksOutOfStock: 2, cumulativeLostRevenue: 23.92, seasonalWindow: 'Year-round' },
];

// ============================================
// Dead Stock Items (sample)
// ============================================
export const deadStockItems: DeadStockItem[] = [
  { sku: 'APP-XMAS-S', description: 'Christmas Sweater Sz S', productFamily: 'Apparel', likelyType: 'Seasonal', lastSaleDate: '2025-12-28', daysSinceLastSale: 50, qtyOnHand: 8, inventoryValueAtCost: 48.00, estHoldingCostMonth: 1.00, recommendedAction: 'Hold — next Christmas' },
  { sku: 'PLT-MUM', description: 'Chrysanthemum 6" Pot', productFamily: 'Plants', likelyType: 'Seasonal', lastSaleDate: '2025-10-15', daysSinceLastSale: 124, qtyOnHand: 3, inventoryValueAtCost: 7.50, estHoldingCostMonth: 0.16, recommendedAction: 'Markdown 50% or donate' },
  { sku: 'CLO-TOY1', description: 'Closeout Toy Truck Set', productFamily: 'Closeout', likelyType: 'Closeout', lastSaleDate: '2025-11-20', daysSinceLastSale: 88, qtyOnHand: 24, inventoryValueAtCost: 36.00, estHoldingCostMonth: 0.75, recommendedAction: 'Markdown 30%' },
  { sku: 'CLO-FSET', description: 'Closeout Kitchen Utensil Set', productFamily: 'Closeout', likelyType: 'Closeout', lastSaleDate: '2025-09-05', daysSinceLastSale: 164, qtyOnHand: 15, inventoryValueAtCost: 22.50, estHoldingCostMonth: 0.47, recommendedAction: 'Markdown 50–75% or donate' },
  { sku: 'HW-CAPE', description: 'Halloween Cape Adult', productFamily: 'Seasonal', likelyType: 'Seasonal', lastSaleDate: '2025-10-31', daysSinceLastSale: 108, qtyOnHand: 5, inventoryValueAtCost: 15.00, estHoldingCostMonth: 0.31, recommendedAction: 'Hold — next Halloween' },
  { sku: 'STR-OLD', description: 'Sterilite Discontinued Model', productFamily: 'Storage', likelyType: 'Staple', lastSaleDate: '2025-08-12', daysSinceLastSale: 188, qtyOnHand: 6, inventoryValueAtCost: 42.00, estHoldingCostMonth: 0.88, recommendedAction: 'Liquidate — demand shifted' },
  { sku: 'CLO-PUZ', description: 'Closeout 500pc Puzzle Asst.', productFamily: 'Closeout', likelyType: 'Closeout', lastSaleDate: '2025-10-02', daysSinceLastSale: 137, qtyOnHand: 30, inventoryValueAtCost: 30.00, estHoldingCostMonth: 0.63, recommendedAction: 'Markdown 50–75% or donate' },
  { sku: 'GDN-HOSE', description: 'Garden Hose 50ft', productFamily: 'Garden', likelyType: 'Seasonal', lastSaleDate: '2025-09-15', daysSinceLastSale: 154, qtyOnHand: 4, inventoryValueAtCost: 28.00, estHoldingCostMonth: 0.58, recommendedAction: 'Hold — next spring' },
];

// ============================================
// Seasonal Readiness (Feb 2026 — looking ahead)
// ============================================
export const seasonalCategories: SeasonalCategory[] = [
  { name: 'Valentine', icon: '💝', window: 'Jan–Feb', targetStockDate: 'Early January', lastYearRevenue: 8200, peakMonth: 'Feb', peakRevenue: 5100, status: 'on-track', inventoryLevel: 85 },
  { name: 'Easter', icon: '🐣', window: 'Feb–Apr', targetStockDate: 'Late January', lastYearRevenue: 4000, peakMonth: 'Apr', peakRevenue: 2000, status: 'under-stocked', inventoryLevel: 40 },
  { name: 'Garden', icon: '🌱', window: 'Apr–Jun', targetStockDate: 'Mid-March', lastYearRevenue: 128000, peakMonth: 'May', peakRevenue: 41000, status: 'off-season', inventoryLevel: 15 },
  { name: 'Summer', icon: '☀️', window: 'May–Aug', targetStockDate: 'Late April', lastYearRevenue: 22000, peakMonth: 'Jun', peakRevenue: 6000, status: 'off-season', inventoryLevel: 5 },
  { name: 'Back to School', icon: '📚', window: 'Aug–Sep', targetStockDate: 'Late July', lastYearRevenue: 12000, peakMonth: 'Aug', peakRevenue: 7000, status: 'off-season', inventoryLevel: 0 },
  { name: 'Halloween', icon: '🎃', window: 'Sep–Oct', targetStockDate: 'Late August', lastYearRevenue: 3000, peakMonth: 'Oct', peakRevenue: 2000, status: 'off-season', inventoryLevel: 0 },
  { name: 'Christmas', icon: '🎄', window: 'Nov–Dec', targetStockDate: 'Mid-October', lastYearRevenue: 40000, peakMonth: 'Dec', peakRevenue: 23000, status: 'off-season', inventoryLevel: 0 },
  { name: 'Ice Melt', icon: '❄️', window: 'Nov–Feb', targetStockDate: 'Late October', lastYearRevenue: 49000, peakMonth: 'Dec', peakRevenue: 28000, status: 'on-track', inventoryLevel: 70 },
];

// ============================================
// SKU Productivity Tiers
// ============================================
export const skuProductivityTiers: SKUProductivityTier[] = [
  { tier: 'Stars', revenuePerMonth: '>$100', skuCount: 800, totalRevenue: 700000, action: 'Protect — never stockout' },
  { tier: 'Solid', revenuePerMonth: '$25–100', skuCount: 2500, totalRevenue: 500000, action: 'Maintain — standard reorder' },
  { tier: 'Marginal', revenuePerMonth: '$5–25', skuCount: 4000, totalRevenue: 350000, action: 'Review — keep if traffic-driving' },
  { tier: 'Deadweight', revenuePerMonth: '<$5', skuCount: 6400, totalRevenue: 160000, action: 'Cut or don\'t reorder' },
];

// Histogram data for SKU productivity
export const skuProductivityHistogram = [
  { bucket: '$0–1', count: 2100 },
  { bucket: '$1–2', count: 1800 },
  { bucket: '$2–5', count: 2500 },
  { bucket: '$5–10', count: 2200 },
  { bucket: '$10–25', count: 1800 },
  { bucket: '$25–50', count: 1400 },
  { bucket: '$50–100', count: 1100 },
  { bucket: '$100–250', count: 520 },
  { bucket: '$250–500', count: 200 },
  { bucket: '$500+', count: 80 },
];

// ============================================
// ABC/XYZ Scatter Data (sample of 100 items)
// ============================================
function generateABCXYZData(): ABCXYZItem[] {
  const items: ABCXYZItem[] = [];
  // A-class items
  for (let i = 0; i < 30; i++) {
    const cv = Math.random() * 1.5;
    items.push({
      sku: `A-${i + 1}`,
      annualRevenue: 500 + Math.random() * 9500,
      demandCV: cv,
      abcClass: 'A',
      xyzClass: cv < 0.5 ? 'X' : cv < 1.0 ? 'Y' : 'Z',
    });
  }
  // B-class items
  for (let i = 0; i < 35; i++) {
    const cv = Math.random() * 2.0;
    items.push({
      sku: `B-${i + 1}`,
      annualRevenue: 50 + Math.random() * 450,
      demandCV: cv,
      abcClass: 'B',
      xyzClass: cv < 0.5 ? 'X' : cv < 1.0 ? 'Y' : 'Z',
    });
  }
  // C-class items
  for (let i = 0; i < 35; i++) {
    const cv = 0.3 + Math.random() * 2.5;
    items.push({
      sku: `C-${i + 1}`,
      annualRevenue: 5 + Math.random() * 45,
      demandCV: cv,
      abcClass: 'C',
      xyzClass: cv < 0.5 ? 'X' : cv < 1.0 ? 'Y' : 'Z',
    });
  }
  return items;
}
export const abcxyzData: ABCXYZItem[] = generateABCXYZData();

// ============================================
// Inventory Aging
// ============================================
export const inventoryAging: AgingBucket[] = [
  { bucket: '0–30d', staple: 85000, seasonal: 35000, closeout: 25000 },
  { bucket: '31–60d', staple: 42000, seasonal: 28000, closeout: 18000 },
  { bucket: '61–90d', staple: 18000, seasonal: 22000, closeout: 12000 },
  { bucket: '91–180d', staple: 8000, seasonal: 15000, closeout: 8000 },
  { bucket: '180d+', staple: 3000, seasonal: 6000, closeout: 4000 },
];

// ============================================
// Closeout Performance
// ============================================
export const closeoutBatches: CloseoutBatch[] = [
  { batchName: 'Holiday Gift Sets Lot', purchaseDate: '2025-10-15', unitsPurchased: 240, unitsSold: 218, sellThroughRate: 90.8, daysTo80Pct: 52, realizedMargin: 58.2, status: 'sold-through' },
  { batchName: 'Garden Tool Clearance', purchaseDate: '2025-03-01', unitsPurchased: 180, unitsSold: 165, sellThroughRate: 91.7, daysTo80Pct: 38, realizedMargin: 62.1, status: 'sold-through' },
  { batchName: 'Summer Toy Assortment', purchaseDate: '2025-05-10', unitsPurchased: 320, unitsSold: 272, sellThroughRate: 85.0, daysTo80Pct: 67, realizedMargin: 54.8, status: 'sold-through' },
  { batchName: 'Craft Supplies Lot', purchaseDate: '2025-09-20', unitsPurchased: 150, unitsSold: 98, sellThroughRate: 65.3, daysTo80Pct: null, realizedMargin: 42.1, status: 'stalled' },
  { batchName: 'Winter Accessories', purchaseDate: '2025-11-01', unitsPurchased: 200, unitsSold: 156, sellThroughRate: 78.0, daysTo80Pct: null, realizedMargin: 51.3, status: 'on-track' },
  { batchName: 'Kitchen Gadgets Closeout', purchaseDate: '2025-08-15', unitsPurchased: 100, unitsSold: 45, sellThroughRate: 45.0, daysTo80Pct: null, realizedMargin: 28.5, status: 'markdown' },
];

// Overall closeout batting average
export const closeoutSummary = {
  totalBatches2025: 18,
  above80PctSellThrough: 12,
  battingAverage: 66.7,
  avgRealizedMargin: 52.4,
  avgDaysTo80Pct: 54,
};

// ============================================
// Product Family GMROI
// ============================================
export const productFamilyGMROI = [
  { family: 'Greeting Cards', revenue: 34192, margin: 50, turns: 15, gmroi: 7.5 },
  { family: 'Storage Containers', revenue: 82123, margin: 52, turns: 6, gmroi: 3.1 },
  { family: 'Balloons/Party', revenue: 32482, margin: 55, turns: 10, gmroi: 5.5 },
  { family: 'Eyewear', revenue: 21753, margin: 60, turns: 5, gmroi: 3.0 },
  { family: 'Garden Soil', revenue: 108378, margin: 45, turns: 4, gmroi: 1.8 },
  { family: 'Ice Melt', revenue: 31435, margin: 55, turns: 3, gmroi: 1.7 },
  { family: 'Pool Chemicals', revenue: 20051, margin: 48, turns: 3, gmroi: 1.4 },
  { family: 'Beverages', revenue: 12176, margin: 42, turns: 12, gmroi: 5.0 },
  { family: 'Apparel', revenue: 19961, margin: 50, turns: 2, gmroi: 1.0 },
];

// ============================================
// Chat Messages (contextual per tier)
// ============================================
export const chatMessagesByTier: Record<string, ChatMessage[]> = {
  '/': [
    { id: '1', role: 'ai', content: 'Good morning! Here\'s your daily pulse. Revenue is tracking 7.3% above the 30-day average — solid start to the week.', timestamp: '8:02 AM' },
    { id: '2', role: 'ai', content: 'I noticed 47 A-class items are out of stock (1.2%). The biggest impact is Vaporizer Ice Melt 50lb — estimated $270/week in lost revenue. It\'s peak ice melt season.', timestamp: '8:02 AM' },
    { id: '3', role: 'ai', content: 'February seasonal index is 0.62 — this is historically your slowest period. You\'re actually tracking slightly above expectation at $89K MTD vs the $89K target.', timestamp: '8:03 AM' },
    { id: '4', role: 'ai', content: 'Saturday is coming — your biggest sales day (20% of weekly revenue). I\'d recommend checking A-class inventory levels before Friday EOD.', timestamp: '8:03 AM' },
  ],
  '/inventory': [
    { id: '5', role: 'ai', content: 'Looking at your inventory health: 47 A-class stockouts, but the good news is most are replenishable staples, not closeouts.', timestamp: '8:15 AM' },
    { id: '6', role: 'ai', content: 'Your dead stock value is ~$229 across 8 flagged items. The biggest concern is the Sterilite discontinued model ($42 trapped capital, 188 days no sale). That\'s a staple gone wrong — recommend liquidating.', timestamp: '8:15 AM' },
    { id: '7', role: 'ai', content: 'Seasonal readiness: Easter is at 40% inventory vs last year. Target stock date was late January — you may want to order soon to avoid gaps in March.', timestamp: '8:16 AM' },
    { id: '8', role: 'ai', content: 'Ice melt is at 70% inventory, which is good for February. Valentine\'s at 85% — well positioned for the final push.', timestamp: '8:16 AM' },
  ],
  '/buying': [
    { id: '9', role: 'ai', content: 'Your buying intelligence summary: 6,400 SKUs (47%) are in the "deadweight" tier (<$5/month revenue). That\'s nearly half your assortment earning almost nothing.', timestamp: '9:00 AM' },
    { id: '10', role: 'ai', content: 'Closeout batting average this year: 66.7% of batches achieved >80% sell-through within 90 days. That\'s decent, but the Craft Supplies and Kitchen Gadgets lots are dragging the average down.', timestamp: '9:01 AM' },
    { id: '11', role: 'ai', content: 'Best performing product family by GMROI: Greeting Cards at 7.5 — extraordinary. $1 cards at 50% margin with 15x turns. This is your shelf-space champion.', timestamp: '9:01 AM' },
    { id: '12', role: 'ai', content: 'The ABC/XYZ matrix shows ~3,200 SKUs in the C-Z quadrant (low revenue, erratic demand). Each of these occupies shelf space that a better item could use. Consider a quarterly cull.', timestamp: '9:02 AM' },
  ],
};

// Canned AI responses for user messages
export const cannedResponses: string[] = [
  'That\'s a great question. Based on the current data, I\'d recommend focusing on A-class items first — they drive 80% of revenue.',
  'Looking at the seasonal patterns, the optimal time to action this would be about 4-6 weeks before the season peaks.',
  'I can pull up more detail on that. The key metric to watch here is GMROI — it tells you if the margin advantage holds after accounting for how long items sit.',
  'The data suggests your closeout buying is generally strong (66.7% batting average), but the stalled lots are pulling margins down. Consider faster markdowns on low-velocity closeouts.',
  'Good instinct. The 30-day trend shows improving velocity on that category. I\'d monitor for another week before making a reorder decision.',
  'Based on the newsvendor model, with your typical 57% margins, the math favors buying slightly aggressively on closeouts. The cost of buying too few exceeds the cost of buying too many.',
];
