import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { useTheme } from '../../context/ThemeContext';

interface KPICardProps {
  label: string;
  value: string;
  secondary?: string;
  trend: 'up' | 'down' | 'neutral';
  trendValue: string;
  sparklineData?: number[];
  accentColor?: string;
}

export default function KPICard({
  label,
  value,
  secondary,
  trend,
  trendValue,
  sparklineData,
  accentColor,
}: KPICardProps) {
  const { theme } = useTheme();

  const TrendIcon = trend === 'up' ? ArrowUpRight : trend === 'down' ? ArrowDownRight : Minus;

  const sparkColor = accentColor
    ?? (trend === 'up'
      ? (theme === 'dark' ? '#30d158' : '#34c759')
      : trend === 'down'
        ? (theme === 'dark' ? '#ff453a' : '#ff3b30')
        : (theme === 'dark' ? '#86868b' : '#6e6e73'));

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <span className="kpi-card-label">{label}</span>
      <span className="kpi-card-value">{value}</span>
      {secondary && <span className="kpi-card-secondary">{secondary}</span>}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span className={`kpi-card-trend ${trend}`}>
          <TrendIcon size={14} />
          {trendValue}
        </span>
      </div>
      {sparklineData && sparklineData.length > 0 && (
        <div className="sparkline-wrapper">
          <ResponsiveContainer width="100%" height={40} minWidth={0}>
            <AreaChart data={sparklineData.map((v, i) => ({ i, v }))}>
              <defs>
                <linearGradient id={`spark-${label.replace(/\s/g, '')}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={sparkColor} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={sparkColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="v"
                stroke={sparkColor}
                strokeWidth={1.5}
                fill={`url(#spark-${label.replace(/\s/g, '')})`}
                dot={false}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
