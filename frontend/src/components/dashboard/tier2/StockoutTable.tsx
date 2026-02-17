import { stockoutItems } from '../../../data/mockData';
import StatusBadge from '../../common/StatusBadge';

export default function StockoutTable() {
  const totalLostRevenue = stockoutItems.reduce((a, i) => a + i.cumulativeLostRevenue, 0);

  return (
    <div className="panel-card">
      <div className="panel-card-header">
        <span className="panel-card-title">Stockout Alerts — A/B Class In-Season</span>
        <StatusBadge
          status="red"
          label={`$${totalLostRevenue.toFixed(0)} est. lost revenue`}
        />
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>SKU</th>
              <th>Description</th>
              <th>Class</th>
              <th>Family</th>
              <th>Avg/Wk</th>
              <th>Est. Lost/Wk</th>
              <th>Wks OOS</th>
              <th>Total Lost</th>
              <th>Season</th>
            </tr>
          </thead>
          <tbody>
            {stockoutItems.map(item => (
              <tr key={item.sku}>
                <td style={{ fontFamily: 'monospace', fontSize: '12px' }}>{item.sku}</td>
                <td>{item.description}</td>
                <td>
                  <StatusBadge
                    status={item.abcClass === 'A' ? 'red' : 'yellow'}
                    label={item.abcClass}
                  />
                </td>
                <td>{item.productFamily}</td>
                <td>{item.avgWeeklySales.toFixed(1)}</td>
                <td style={{ fontWeight: 600 }}>${item.estWeeklyLostRevenue.toFixed(2)}</td>
                <td>{item.weeksOutOfStock}</td>
                <td style={{ fontWeight: 700, color: 'var(--color-danger)' }}>
                  ${item.cumulativeLostRevenue.toFixed(2)}
                </td>
                <td style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                  {item.seasonalWindow}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
