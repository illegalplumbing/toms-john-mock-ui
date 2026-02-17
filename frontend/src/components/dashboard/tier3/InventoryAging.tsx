import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer,
} from 'recharts';
import { inventoryAging } from '../../../data/mockData';
import { useTheme } from '../../../context/ThemeContext';

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{label}</div>
      {payload.map(p => (
        <div key={p.name} className="chart-tooltip-value" style={{ color: p.color }}>
          {p.name}: ${(p.value / 1000).toFixed(0)}K
        </div>
      ))}
    </div>
  );
}

export default function InventoryAging() {
  const { theme } = useTheme();
  const gridColor = theme === 'dark' ? '#38383a' : '#e8e8ed';
  const textColor = theme === 'dark' ? '#86868b' : '#6e6e73';

  const stapleColor = theme === 'dark' ? '#2997ff' : '#0071e3';
  const seasonalColor = theme === 'dark' ? '#30d158' : '#34c759';
  const closeoutColor = theme === 'dark' ? '#ff9f0a' : '#ff9f0a';

  const totalValue = inventoryAging.reduce((a, b) => a + b.staple + b.seasonal + b.closeout, 0);
  const oldValue = inventoryAging
    .filter(b => b.bucket === '91–180d' || b.bucket === '180d+')
    .reduce((a, b) => a + b.staple + b.seasonal + b.closeout, 0);

  return (
    <div className="panel-card">
      <div className="panel-card-header">
        <span className="panel-card-title">Inventory Aging</span>
        <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
          ${(totalValue / 1000).toFixed(0)}K total · ${(oldValue / 1000).toFixed(0)}K aged 90d+
        </span>
      </div>

      <div className="aging-chart-wrapper chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={inventoryAging} margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis
              dataKey="bucket"
              tick={{ fontSize: 11, fill: textColor }}
              tickLine={false}
              axisLine={{ stroke: gridColor }}
            />
            <YAxis
              tick={{ fontSize: 10, fill: textColor }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} cursor={false} />
            <Legend
              wrapperStyle={{ fontSize: '12px' }}
              iconType="circle"
            />
            <Bar dataKey="staple" name="Staple" stackId="a" fill={stapleColor} radius={[0, 0, 0, 0]} />
            <Bar dataKey="seasonal" name="Seasonal" stackId="a" fill={seasonalColor} />
            <Bar dataKey="closeout" name="Closeout" stackId="a" fill={closeoutColor} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
