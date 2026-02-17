import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts';
import { skuProductivityHistogram, skuProductivityTiers } from '../../../data/mockData';
import { useTheme } from '../../../context/ThemeContext';
import StatusBadge from '../../common/StatusBadge';

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{label}/mo</div>
      <div className="chart-tooltip-value">
        {payload[0].value.toLocaleString()} SKUs
      </div>
    </div>
  );
}

export default function SKUProductivity() {
  const { theme } = useTheme();
  const gridColor = theme === 'dark' ? '#38383a' : '#e8e8ed';
  const textColor = theme === 'dark' ? '#86868b' : '#6e6e73';

  const colors = theme === 'dark'
    ? ['#ff453a', '#ff453a', '#ff9f0a', '#ff9f0a', '#86868b', '#86868b', '#2997ff', '#2997ff', '#30d158', '#30d158']
    : ['#ff3b30', '#ff3b30', '#ff9f0a', '#ff9f0a', '#6e6e73', '#6e6e73', '#0071e3', '#0071e3', '#34c759', '#34c759'];

  return (
    <div className="panel-card">
      <div className="panel-card-header">
        <span className="panel-card-title">SKU Productivity Distribution</span>
        <StatusBadge status="yellow" label="6,400 deadweight" />
      </div>

      {/* Summary tier cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '20px' }}>
        {skuProductivityTiers.map(tier => (
          <div key={tier.tier} style={{
            padding: '12px',
            borderRadius: '10px',
            backgroundColor: 'var(--color-bg-secondary)',
            border: '1px solid var(--color-border-subtle)',
          }}>
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>{tier.tier}</div>
            <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', margin: '2px 0' }}>{tier.revenuePerMonth}/mo</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-text-primary)' }}>
              {tier.skuCount.toLocaleString()}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>
              ${(tier.totalRevenue / 1000).toFixed(0)}K revenue
            </div>
          </div>
        ))}
      </div>

      {/* Histogram */}
      <div className="histogram-wrapper chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={skuProductivityHistogram} margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis
              dataKey="bucket"
              tick={{ fontSize: 10, fill: textColor }}
              tickLine={false}
              axisLine={{ stroke: gridColor }}
            />
            <YAxis
              tick={{ fontSize: 10, fill: textColor }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={false} />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {skuProductivityHistogram.map((_, idx) => (
                <Cell key={idx} fill={colors[idx] ?? colors[0]} opacity={0.85} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
