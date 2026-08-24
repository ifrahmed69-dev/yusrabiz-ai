import { ChartIcon } from './Icons.jsx';

export default function Reports() {
  const downloadReport = (title, content, type = 'text/csv', ext = 'csv') => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]/g, '_')}.${ext}`;
    a.click();
  };

  return (
    <div className="page-enter">
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Analytics</div>
          <h1 className="page-title">Reports & Exports</h1>
          <p className="page-desc">Export your data for tax purposes or deep-dive analysis.</p>
        </div>
      </div>

      <div className="neu panel">
        <div className="panel-head">
          <div className="panel-title">
            <ChartIcon className="panel-title-icon" />
            Available Exports
          </div>
        </div>
        
        <table className="ledger-table">
          <thead>
            <tr>
              <th>Report Name</th>
              <th>Description</th>
              <th>Format</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Q3 2026 Sales Summary</td>
              <td>Aggregated units and revenue by product.</td>
              <td>.CSV</td>
              <td>
                <button 
                  className="btn btn-ghost" 
                  style={{ padding: '6px 12px' }}
                  onClick={() => downloadReport('Q3_2026_Sales_Summary', 'Product,Units,Revenue\nSugar (1kg),125,312.50\nCooking Oil (2L),64,448.00\nRice (5kg),210,1050.00\nBottled Water (12pk),88,264.00\nInstant Noodles (box),40,120.00')}
                >
                  Download
                </button>
              </td>
            </tr>
            <tr>
              <td>Tax Year Expense Log</td>
              <td>Categorized expense data for accounting.</td>
              <td>.CSV</td>
              <td>
                <button 
                  className="btn btn-ghost" 
                  style={{ padding: '6px 12px' }}
                  onClick={() => downloadReport('Tax_Year_Expense_Log', 'Category,Amount,Date\nInventory Restock,620.00,2026-08-12\nUtilities,145.00,2026-08-13\nStaff Wages,900.00,2026-08-15\nDelivery & Logistics,210.00,2026-08-17\nPackaging,78.00,2026-08-18')}
                >
                  Download
                </button>
              </td>
            </tr>
            <tr>
              <td>Inventory Valuation</td>
              <td>Current stock multiplied by unit cost.</td>
              <td>.CSV</td>
              <td>
                <button 
                  className="btn btn-ghost" 
                  style={{ padding: '6px 12px' }}
                  onClick={() => downloadReport('Inventory_Valuation_Report', 'Product,CurrentStock,ReorderLevel,Valuation\nSugar (1kg),20,40,$50.00\nCooking Oil (2L),55,30,$385.00\nRice (5kg),18,50,$90.00\nBottled Water (12pk),70,40,$210.00\nInstant Noodles (box),46,25,$138.00')}
                >
                  Download
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

