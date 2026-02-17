import { closeoutBatches, closeoutSummary } from '../../../data/mockData';
import StatusBadge from '../../common/StatusBadge';

function batchStatusColor(status: string): 'green' | 'red' | 'yellow' | 'blue' {
  switch (status) {
    case 'sold-through': return 'green';
    case 'on-track': return 'blue';
    case 'stalled': return 'yellow';
    case 'markdown': return 'red';
    default: return 'blue';
  }
}

export default function CloseoutTracker() {
  return (
    <div className="panel-card">
      <div className="panel-card-header">
        <span className="panel-card-title">Closeout Performance Tracker</span>
        <StatusBadge
          status="blue"
          label={`${closeoutSummary.battingAverage}% batting avg`}
        />
      </div>

      <div className="stat-summary">
        <div className="stat-item">
          <span className="stat-item-label">Total Batches</span>
          <span className="stat-item-value">{closeoutSummary.totalBatches2025}</span>
        </div>
        <div className="stat-item">
          <span className="stat-item-label">&gt;80% Sell-Through</span>
          <span className="stat-item-value">{closeoutSummary.above80PctSellThrough}</span>
        </div>
        <div className="stat-item">
          <span className="stat-item-label">Avg Margin</span>
          <span className="stat-item-value">{closeoutSummary.avgRealizedMargin}%</span>
        </div>
        <div className="stat-item">
          <span className="stat-item-label">Avg Days to 80%</span>
          <span className="stat-item-value">{closeoutSummary.avgDaysTo80Pct}d</span>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Batch</th>
              <th>Purchased</th>
              <th>Sold</th>
              <th>Sell-Through</th>
              <th>Days to 80%</th>
              <th>Margin</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {closeoutBatches.map(batch => (
              <tr key={batch.batchName}>
                <td style={{ fontWeight: 500 }}>{batch.batchName}</td>
                <td>{batch.unitsPurchased}</td>
                <td>{batch.unitsSold}</td>
                <td style={{
                  fontWeight: 600,
                  color: batch.sellThroughRate >= 80 ? 'var(--color-success)' :
                         batch.sellThroughRate >= 60 ? 'var(--color-warning)' :
                         'var(--color-danger)',
                }}>
                  {batch.sellThroughRate}%
                </td>
                <td>{batch.daysTo80Pct ?? '—'}</td>
                <td>{batch.realizedMargin}%</td>
                <td>
                  <StatusBadge
                    status={batchStatusColor(batch.status)}
                    label={batch.status.replace('-', ' ')}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
