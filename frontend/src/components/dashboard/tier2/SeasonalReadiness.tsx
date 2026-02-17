import { seasonalCategories } from '../../../data/mockData';
import StatusBadge from '../../common/StatusBadge';

function statusToColor(status: string): 'green' | 'red' | 'yellow' | 'blue' {
  switch (status) {
    case 'on-track': return 'green';
    case 'under-stocked': return 'red';
    case 'over-stocked': return 'yellow';
    case 'off-season': return 'blue';
    default: return 'blue';
  }
}

function statusLabel(status: string): string {
  switch (status) {
    case 'on-track': return 'On Track';
    case 'under-stocked': return 'Under-Stocked';
    case 'over-stocked': return 'Over-Stocked';
    case 'off-season': return 'Off Season';
    default: return status;
  }
}

export default function SeasonalReadiness() {
  return (
    <div className="panel-card">
      <div className="panel-card-header">
        <span className="panel-card-title">Seasonal Readiness Monitor</span>
        <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>
          Feb 2026
        </span>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '12px',
      }}>
        {seasonalCategories.map(cat => (
          <div key={cat.name} className="seasonal-card">
            <div className="seasonal-card-icon">{cat.icon}</div>
            <div className="seasonal-card-title">{cat.name}</div>
            <div className="seasonal-card-window">{cat.window}</div>
            <StatusBadge status={statusToColor(cat.status)} label={statusLabel(cat.status)} />
            <div style={{ marginTop: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>
                <span>Inventory</span>
                <span>{cat.inventoryLevel}%</span>
              </div>
              <div className="gauge-bar">
                <div
                  className="gauge-fill"
                  style={{
                    width: `${cat.inventoryLevel}%`,
                    backgroundColor:
                      cat.status === 'on-track' ? 'var(--color-success)' :
                      cat.status === 'under-stocked' ? 'var(--color-danger)' :
                      cat.status === 'over-stocked' ? 'var(--color-warning)' :
                      'var(--color-text-tertiary)',
                  }}
                />
              </div>
            </div>
            <div className="seasonal-card-revenue" style={{ marginTop: '8px' }}>
              Last year: ${cat.lastYearRevenue.toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
