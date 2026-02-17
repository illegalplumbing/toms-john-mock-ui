import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { dayOfWeekData } from '../../../data/mockData';
import { useTheme } from '../../../context/ThemeContext';

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; payload: { transactions: number } }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{label}</div>
      <div className="chart-tooltip-value">
        ${payload[0].value.toLocaleString()}
      </div>
      <div className="chart-tooltip-value">
        {payload[0].payload.transactions.toLocaleString()} trans
      </div>
    </div>
  );
}

export default function DayOfWeekChart() {
  const { theme } = useTheme();
  const barColor = theme === 'dark' ? '#2997ff' : '#0071e3';
  const satColor = theme === 'dark' ? '#30d158' : '#34c759';
  const gridColor = theme === 'dark' ? '#38383a' : '#e8e8ed';
  const textColor = theme === 'dark' ? '#86868b' : '#6e6e73';

  return (
    <div className="panel-card">
      <div className="panel-card-header">
        <span className="panel-card-title">Revenue by Day of Week</span>
        <span className="status-badge green">Sat = 20%</span>
      </div>
      <div className="dow-chart-wrapper chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={dayOfWeekData} margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
            <XAxis
              dataKey="day"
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
            <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
              {dayOfWeekData.map((entry, idx) => (
                <Cell
                  key={idx}
                  fill={entry.day === 'Sat' ? satColor : barColor}
                  opacity={entry.day === 'Sat' ? 1 : 0.7}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
