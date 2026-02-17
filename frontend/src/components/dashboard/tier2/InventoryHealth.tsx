import StockoutTable from './StockoutTable';
import DeadStockTable from './DeadStockTable';
import SeasonalReadiness from './SeasonalReadiness';

export default function InventoryHealth() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Inventory Health</h1>
        <p className="page-subtitle">Stockouts, dead stock, and seasonal readiness</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <StockoutTable />
        <DeadStockTable />
        <SeasonalReadiness />
      </div>
    </div>
  );
}
