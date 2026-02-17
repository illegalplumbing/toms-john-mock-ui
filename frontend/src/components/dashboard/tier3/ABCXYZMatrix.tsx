import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ZAxis, ReferenceLine,
} from 'recharts';
import { abcxyzData } from '../../../data/mockData';
import { useTheme } from '../../../context/ThemeContext';

function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: { sku: string; annualRevenue: number; demandCV: number; abcClass: string; xyzClass: string } }> }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{d.sku} ({d.abcClass}-{d.xyzClass})</div>
      <div className="chart-tooltip-value">Revenue: ${d.annualRevenue.toFixed(0)}</div>
      <div className="chart-tooltip-value">Demand CV: {d.demandCV.toFixed(2)}</div>
    </div>
  );
}

export default function ABCXYZMatrix() {
  const { theme } = useTheme();
  const gridColor = theme === 'dark' ? '#38383a' : '#e8e8ed';
  const textColor = theme === 'dark' ? '#86868b' : '#6e6e73';

  const aColor = theme === 'dark' ? '#2997ff' : '#0071e3';
  const bColor = theme === 'dark' ? '#ff9f0a' : '#ff9f0a';
  const cColor = theme === 'dark' ? '#86868b' : '#6e6e73';

  const aData = abcxyzData.filter(d => d.abcClass === 'A');
  const bData = abcxyzData.filter(d => d.abcClass === 'B');
  const cData = abcxyzData.filter(d => d.abcClass === 'C');

  return (
    <div className="panel-card">
      <div className="panel-card-header">
        <span className="panel-card-title">ABC/XYZ Classification Matrix</span>
        <div style={{ display: 'flex', gap: '8px' }}>
          <span style={{ fontSize: '12px', color: aColor, fontWeight: 600 }}>A-class</span>
          <span style={{ fontSize: '12px', color: bColor, fontWeight: 600 }}>B-class</span>
          <span style={{ fontSize: '12px', color: cColor, fontWeight: 600 }}>C-class</span>
        </div>
      </div>

      <div className="scatter-wrapper chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 10, bottom: 20, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis
              type="number"
              dataKey="annualRevenue"
              name="Annual Revenue"
              tick={{ fontSize: 10, fill: textColor }}
              tickLine={false}
              axisLine={{ stroke: gridColor }}
              label={{ value: 'Annual Revenue ($)', position: 'bottom', fontSize: 11, fill: textColor }}
              scale="log"
              domain={[5, 10000]}
            />
            <YAxis
              type="number"
              dataKey="demandCV"
              name="Demand CV"
              tick={{ fontSize: 10, fill: textColor }}
              tickLine={false}
              axisLine={{ stroke: gridColor }}
              label={{ value: 'Demand CV', angle: -90, position: 'insideLeft', fontSize: 11, fill: textColor }}
              domain={[0, 3]}
            />
            <ZAxis range={[30, 30]} />
            <Tooltip content={<CustomTooltip />} cursor={false} />
            <ReferenceLine y={0.5} stroke={textColor} strokeDasharray="5 5" label={{ value: 'X/Y', fontSize: 10, fill: textColor }} />
            <ReferenceLine y={1.0} stroke={textColor} strokeDasharray="5 5" label={{ value: 'Y/Z', fontSize: 10, fill: textColor }} />
            <Scatter data={aData} fill={aColor} opacity={0.8} />
            <Scatter data={bData} fill={bColor} opacity={0.7} />
            <Scatter data={cData} fill={cColor} opacity={0.5} />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
