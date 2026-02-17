import KPICard from '../../common/KPICard';
import WeeklyRevenueChart from './WeeklyRevenueChart';
import DayOfWeekChart from './DayOfWeekChart';
import {
  kpiSummary,
  revenueSparkline,
  transactionSparkline,
  marginSparkline,
  monthlyData,
} from '../../../data/mockData';

export default function DailyPulse() {
  const { todayRevenue, mtdRevenue, todayTransactions, avgBasket, aClassStockouts,
    totalAClassSKUs, currentSeasonalIndex, grossMargin } = kpiSummary;

  // Generate seasonal sparkline from monthly indices
  const seasonalSparkline = monthlyData.map(m => m.seasonalIndex);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Daily Pulse</h1>
        <p className="page-subtitle">Today's snapshot — revenue, traffic, and alerts</p>
      </div>

      {/* KPI Cards Row */}
      <div className="kpi-row">
        <KPICard
          label="Revenue"
          value={`$${todayRevenue.toLocaleString()}`}
          secondary={`$${mtdRevenue.toLocaleString()} MTD`}
          trend="up"
          trendValue="+7.3% vs 30d avg"
          sparklineData={revenueSparkline}
        />
        <KPICard
          label="Transactions"
          value={todayTransactions.toString()}
          secondary={`$${avgBasket.toFixed(2)} avg basket`}
          trend="up"
          trendValue="+4.1% vs avg"
          sparklineData={transactionSparkline}
        />
        <KPICard
          label="A-Class Stockouts"
          value={aClassStockouts.toString()}
          secondary={`of ${totalAClassSKUs.toLocaleString()} A-class SKUs`}
          trend="down"
          trendValue={`${((aClassStockouts / totalAClassSKUs) * 100).toFixed(1)}% rate`}
          sparklineData={[62, 58, 55, 51, 49, 52, 47]}
        />
        <KPICard
          label="Seasonal Index"
          value={currentSeasonalIndex.toFixed(2)}
          secondary="February — historically slow"
          trend="neutral"
          trendValue="Normal range"
          sparklineData={seasonalSparkline}
          accentColor="#5ac8fa"
        />
        <KPICard
          label="Gross Margin"
          value={`${grossMargin}%`}
          secondary="Trailing 30 days"
          trend="up"
          trendValue="+0.3pp vs avg"
          sparklineData={marginSparkline}
        />
      </div>

      {/* Charts Row */}
      <div style={{ marginBottom: '20px' }}>
        <WeeklyRevenueChart />
      </div>
      <DayOfWeekChart />
    </div>
  );
}
