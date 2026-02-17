import { deadStockItems } from '../../../data/mockData';
import StatusBadge from '../../common/StatusBadge';

export default function DeadStockTable() {
  const totalValue = deadStockItems.reduce((a, i) => a + i.inventoryValueAtCost, 0);
  const totalHoldingCost = deadStockItems.reduce((a, i) => a + i.estHoldingCostMonth, 0);

  return (
    <div className="panel-card">
      <div className="panel-card-header">
        <span className="panel-card-title">Dead & Slow-Moving Inventory</span>
        <StatusBadge
          status="yellow"
          label={`$${totalValue.toFixed(0)} trapped capital`}
        />
      </div>

      <div className="stat-summary">
        <div className="stat-item">
          <span className="stat-item-label">Total Value</span>
          <span className="stat-item-value">${totalValue.toFixed(0)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-item-label">Holding Cost/Mo</span>
          <span className="stat-item-value">${totalHoldingCost.toFixed(2)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-item-label">Items Flagged</span>
          <span className="stat-item-value">{deadStockItems.length}</span>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Type</th>
              <th>Days Dormant</th>
              <th>Qty</th>
              <th>Value</th>
              <th>Holding $/Mo</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {deadStockItems.map(item => (
              <tr key={item.sku}>
                <td>{item.description}</td>
                <td>
                  <StatusBadge
                    status={
                      item.likelyType === 'Closeout' ? 'yellow'
                      : item.likelyType === 'Seasonal' ? 'blue'
                      : item.likelyType === 'Staple' ? 'red'
                      : 'yellow'
                    }
                    label={item.likelyType}
                  />
                </td>
                <td style={{
                  fontWeight: 600,
                  color: item.daysSinceLastSale > 150 ? 'var(--color-danger)' :
                         item.daysSinceLastSale > 90 ? 'var(--color-warning)' :
                         'var(--color-text-primary)',
                }}>
                  {item.daysSinceLastSale}d
                </td>
                <td>{item.qtyOnHand}</td>
                <td>${item.inventoryValueAtCost.toFixed(0)}</td>
                <td>${item.estHoldingCostMonth.toFixed(2)}</td>
                <td style={{ fontSize: '12px', maxWidth: '180px' }}>
                  {item.recommendedAction}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
