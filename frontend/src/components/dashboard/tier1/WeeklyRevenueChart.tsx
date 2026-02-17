import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { weeklyRevenue } from '../../../data/mockData';
import { useTheme } from '../../../context/ThemeContext';

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{label}</div>
      <div className="chart-tooltip-value">
        ${payload[0].value.toLocaleString()}
      </div>
    </div>
  );
}

export default function WeeklyRevenueChart() {
  const { theme } = useTheme();
  const barColor = theme === 'dark' ? '#2997ff' : '#0071e3';
  const gridColor = theme === 'dark' ? '#38383a' : '#e8e8ed';
  const textColor = theme === 'dark' ? '#86868b' : '#6e6e73';

  // Highlight the current week (last one)
  const currentWeek = weeklyRevenue.length;
  const data = weeklyRevenue.map(w => ({
    ...w,
    fill: w.week === currentWeek ? (theme === 'dark' ? '#64d2ff' : '#5ac8fa') : barColor,
  }));

  return (
    <div className="panel-card">
      <div className="panel-card-header">
        <span className="panel-card-title">Weekly Revenue — Last 52 Weeks</span>
        <span className="status-badge blue">
          ${weeklyRevenue.reduce((a, w) => a + w.revenue, 0).toLocaleString()} total
        </span>
      </div>
      <div className="weekly-chart-wrapper chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 10, fill: textColor }}
              tickLine={false}
              axisLine={{ stroke: gridColor }}
              interval={3}
            />
            <YAxis
              tick={{ fontSize: 10, fill: textColor }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} cursor={false} />
            <Bar dataKey="revenue" fill={barColor} radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
