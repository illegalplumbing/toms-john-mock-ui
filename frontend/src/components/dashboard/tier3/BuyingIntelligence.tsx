import SKUProductivity from './SKUProductivity';
import CloseoutTracker from './CloseoutTracker';
import ABCXYZMatrix from './ABCXYZMatrix';
import InventoryAging from './InventoryAging';
import { productFamilyGMROI } from '../../../data/mockData';
import StatusBadge from '../../common/StatusBadge';

export default function BuyingIntelligence() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Buying Intelligence</h1>
        <p className="page-subtitle">SKU productivity, closeout performance, and classification</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <SKUProductivity />

        {/* GMROI by Product Family */}
        <div className="panel-card">
          <div className="panel-card-header">
            <span className="panel-card-title">GMROI by Product Family</span>
            <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
              &gt;3.0 = excellent &middot; 2.0–3.0 = good &middot; &lt;1.0 = losing money
            </span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Family</th>
                  <th>Revenue</th>
                  <th>Margin %</th>
                  <th>Turns</th>
                  <th>GMROI</th>
                  <th>Rating</th>
                </tr>
              </thead>
              <tbody>
                {productFamilyGMROI
                  .sort((a, b) => b.gmroi - a.gmroi)
                  .map(fam => (
                    <tr key={fam.family}>
                      <td style={{ fontWeight: 500 }}>{fam.family}</td>
                      <td>${fam.revenue.toLocaleString()}</td>
                      <td>{fam.margin}%</td>
                      <td>{fam.turns}x</td>
                      <td style={{ fontWeight: 700 }}>{fam.gmroi.toFixed(1)}</td>
                      <td>
                        <StatusBadge
                          status={fam.gmroi >= 3.0 ? 'green' : fam.gmroi >= 2.0 ? 'blue' : fam.gmroi >= 1.0 ? 'yellow' : 'red'}
                          label={fam.gmroi >= 3.0 ? 'Excellent' : fam.gmroi >= 2.0 ? 'Good' : fam.gmroi >= 1.0 ? 'Marginal' : 'Poor'}
                        />
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panels-grid panels-grid-2">
          <ABCXYZMatrix />
          <InventoryAging />
        </div>

        <CloseoutTracker />
      </div>
    </div>
  );
}
