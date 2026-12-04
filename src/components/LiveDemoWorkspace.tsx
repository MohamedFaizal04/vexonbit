'use client';

import { useState } from 'react';
import { useQuoteModal } from '@/components/QuoteModalContext';

type DemoTab = 'billing' | 'inventory' | 'crm' | 'erp';
type ErpBranch = 'all' | 'ngl' | 'mar';

const POS_CATALOG = [
  { name: 'Ponni Rice 5kg', price: 340 },
  { name: 'Filter Coffee 500g', price: 260 },
  { name: 'Cold-Pressed Oil 1L', price: 290 },
  { name: 'Cotton Shirt (M)', price: 850 },
  { name: 'Fresh Cake 1kg', price: 620 },
  { name: 'Masala Tea Pack', price: 140 }
];

const INITIAL_INV = [
  { sku: 'DEMO-101', name: 'Ponni Boiled Rice 25kg', cat: 'Grocery', qty: 42 },
  { sku: 'DEMO-102', name: 'Filter Coffee Powder 500g', cat: 'Beverages', qty: 6 },
  { sku: 'DEMO-103', name: 'Kanchipuram Silk Saree', cat: 'Textiles', qty: 19 },
  { sku: 'DEMO-104', name: 'Gingelly Oil 1L Bottle', cat: 'Grocery', qty: 4 },
  { sku: 'DEMO-105', name: 'Bakery Cake Box 1kg', cat: 'Packaging', qty: 58 }
];

const CRM_STAGES = ['New Enquiry', 'Demo Scheduled', 'Quote Sent', 'Confirmed'];

const INITIAL_LEADS = [
  { id: 1, name: 'Sample Retail Mart (Nagercoil)', biz: 'Supermarket', source: 'Website Form', stageIdx: 0 },
  { id: 2, name: 'Sample Silks & Textiles', biz: 'Textile Shop', source: 'WhatsApp', stageIdx: 1 },
  { id: 3, name: 'Sample Coastal Travels', biz: 'Travel Agency', source: 'Call Enquiry', stageIdx: 2 },
  { id: 4, name: 'Sample Builders & Co.', biz: 'Construction', source: 'Referral', stageIdx: 1 }
];

const ERP_DATA: Record<ErpBranch, { sales: string; orders: string; staff: string; note: string }> = {
  all: {
    sales: '₹1,42,800',
    orders: '14 POs',
    staff: '18 / 20',
    note: 'Viewing combined sample summary across Nagercoil Main and Marthandam Outlet. Real implementations are customized to your exact branches, godowns, and staff permissions.'
  },
  ngl: {
    sales: '₹94,200',
    orders: '9 POs',
    staff: '12 / 13',
    note: 'Sample preview for Nagercoil Main Branch — includes central godown inventory, billing counters, and supplier ledger tracking.'
  },
  mar: {
    sales: '₹48,600',
    orders: '5 POs',
    staff: '6 / 7',
    note: 'Sample preview for Marthandam Outlet — synced with Nagercoil head office for live stock transfer requests and daily closing totals.'
  }
};

export function LiveDemoWorkspace() {
  const { openQuoteModal } = useQuoteModal();
  const [activeView, setActiveView] = useState<DemoTab>('billing');

  // 1. POS State
  const [cart, setCart] = useState<Record<string, { price: number; qty: number }>>({
    'Ponni Rice 5kg': { price: 340, qty: 1 },
    'Filter Coffee 500g': { price: 260, qty: 1 }
  });
  const [posFeedback, setPosFeedback] = useState(false);

  // 2. Inventory State
  const [invItems, setInvItems] = useState(INITIAL_INV);
  const [invFilter, setInvFilter] = useState<'all' | 'low'>('all');

  // 3. CRM State
  const [leads, setLeads] = useState(INITIAL_LEADS);

  // 4. ERP State
  const [erpBranch, setErpBranch] = useState<ErpBranch>('all');

  const cartEntries = Object.entries(cart);
  const subTotal = cartEntries.reduce((sum, [, item]) => sum + item.price * item.qty, 0);
  const gst = Math.round(subTotal * 0.05);
  const grandTotal = subTotal + gst;

  const addPosItem = (name: string, price: number) => {
    setPosFeedback(false);
    setCart((prev) => {
      const existing = prev[name];
      return { ...prev, [name]: { price, qty: existing ? existing.qty + 1 : 1 } };
    });
  };

  const visibleInv = invFilter === 'low' ? invItems.filter((i) => i.qty < 10) : invItems;
  const erpCurrent = ERP_DATA[erpBranch];

  return (
    <>
      <div className="demo-switcher" role="tablist" aria-label="Select software demo">
        {[
          { id: 'billing' as DemoTab, label: '1. Billing / POS Demo' },
          { id: 'inventory' as DemoTab, label: '2. Inventory Demo' },
          { id: 'crm' as DemoTab, label: '3. CRM Pipeline Demo' },
          { id: 'erp' as DemoTab, label: '4. ERP Overview Demo' }
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`industry-pill${activeView === tab.id ? ' active' : ''}`}
            role="tab"
            aria-selected={activeView === tab.id}
            onClick={() => setActiveView(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* VIEW 1: BILLING / POS */}
      {activeView === 'billing' && (
        <div className="demo-workspace">
          <div className="demo-bar">
            <div>
              <span className="sample-tag">Sample Data · Interactive POS</span>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginTop: '6px' }}>
                GST Billing &amp; Counter POS Preview
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setCart({});
                  setPosFeedback(false);
                }}
              >
                Reset Bill
              </button>
              <button
                type="button"
                className="btn btn-dark"
                onClick={() =>
                  openQuoteModal({
                    subject: 'Request Demo: Billing & POS Software',
                    service: 'Billing / POS Software'
                  })
                }
              >
                Request Custom POS Demo
              </button>
            </div>
          </div>

          <div className="demo-grid-2">
            <div>
              <h3 style={{ fontSize: '0.96rem', marginBottom: '12px', color: 'var(--slate-600)' }}>
                Click sample items to add to bill:
              </h3>
              <div className="pos-item-grid">
                {POS_CATALOG.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    className="pos-item-btn"
                    onClick={() => addPosItem(item.name, item.price)}
                  >
                    <strong>{item.name}</strong>
                    <span>Sample SKU · ₹{item.price} · 5% GST</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="demo-panel-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <strong style={{ fontSize: '0.98rem' }}>Sample GST Invoice</strong>
                <span className="status-chip chip-info">INV-DEMO-001</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px', fontSize: '0.86rem' }}>
                {cartEntries.length === 0 ? (
                  <span style={{ color: 'var(--slate-500)' }}>
                    Click any sample item on the left to add it to this preview bill.
                  </span>
                ) : (
                  cartEntries.map(([name, item]) => (
                    <div key={name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>
                        {name} × {item.qty}
                      </span>
                      <strong>₹{(item.price * item.qty).toLocaleString('en-IN')}</strong>
                    </div>
                  ))
                )}
              </div>

              <div
                style={{
                  borderTop: '1px dashed #c8dfef',
                  paddingTop: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  fontSize: '0.86rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Subtotal</span>
                  <strong>₹{subTotal.toLocaleString('en-IN')}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>CGST (2.5%) + SGST (2.5%)</span>
                  <strong>₹{gst.toLocaleString('en-IN')}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.05rem', marginTop: '4px' }}>
                  <span>Grand Total</span>
                  <strong style={{ color: 'var(--cyan-600)' }}>₹{grandTotal.toLocaleString('en-IN')}</strong>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-cyan btn-full"
                style={{ marginTop: '14px' }}
                onClick={() => {
                  if (cartEntries.length > 0) setPosFeedback(true);
                }}
              >
                Generate Sample Bill
              </button>

              {posFeedback && (
                <div className="form-feedback">
                  Sample GST receipt generated! In your live software, this prints directly to your thermal/A4 printer
                  and shares on WhatsApp.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: INVENTORY */}
      {activeView === 'inventory' && (
        <div className="demo-workspace">
          <div className="demo-bar">
            <div>
              <span className="sample-tag">Sample Data · Interactive Inventory</span>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginTop: '6px' }}>
                Live Stock &amp; Reorder Alert Preview
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`industry-pill${invFilter === 'all' ? ' active' : ''}`}
                onClick={() => setInvFilter('all')}
              >
                All Sample Items
              </button>
              <button
                type="button"
                className={`industry-pill${invFilter === 'low' ? ' active' : ''}`}
                onClick={() => setInvFilter('low')}
              >
                Low Stock Alerts
              </button>
              <button
                type="button"
                className="btn btn-dark"
                onClick={() =>
                  openQuoteModal({
                    subject: 'Request Demo: Inventory Management Software',
                    service: 'ERP System'
                  })
                }
              >
                Request Demo
              </button>
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="demo-table">
              <thead>
                <tr>
                  <th>Sample SKU</th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Stock Qty</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {visibleInv.map((item) => {
                  const low = item.qty < 10;
                  return (
                    <tr key={item.sku}>
                      <td>
                        <strong>{item.sku}</strong>
                      </td>
                      <td>{item.name}</td>
                      <td>{item.cat}</td>
                      <td>
                        <strong>{item.qty}</strong>
                      </td>
                      <td>
                        <span className={`status-chip ${low ? 'chip-warn' : 'chip-ok'}`}>
                          {low ? 'Low Stock' : 'In Stock'}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-outline"
                          style={{ padding: '5px 12px', fontSize: '0.78rem' }}
                          onClick={() =>
                            setInvItems((prev) =>
                              prev.map((row) => (row.sku === item.sku ? { ...row, qty: row.qty + 10 } : row))
                            )
                          }
                        >
                          +10 Restock
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 3: CRM */}
      {activeView === 'crm' && (
        <div className="demo-workspace">
          <div className="demo-bar">
            <div>
              <span className="sample-tag">Sample Data · Interactive CRM</span>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginTop: '6px' }}>
                Lead Pipeline &amp; Follow-Up Tracker Preview
              </h2>
            </div>
            <button
              type="button"
              className="btn btn-dark"
              onClick={() =>
                openQuoteModal({
                  subject: 'Request Demo: Custom CRM Software',
                  service: 'Custom CRM'
                })
              }
            >
              Request CRM Demo
            </button>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--slate-600)', marginBottom: '14px' }}>
            Click <strong>Advance Stage →</strong> on any sample lead below to test how your sales team moves enquiries
            from first call to closure.
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table className="demo-table">
              <thead>
                <tr>
                  <th>Sample Lead</th>
                  <th>Business Type</th>
                  <th>Source</th>
                  <th>Stage</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => {
                  const stage = CRM_STAGES[lead.stageIdx];
                  const chip = lead.stageIdx === 3 ? 'chip-ok' : 'chip-info';
                  return (
                    <tr key={lead.id}>
                      <td>
                        <strong>{lead.name}</strong>
                      </td>
                      <td>{lead.biz}</td>
                      <td>{lead.source}</td>
                      <td>
                        <span className={`status-chip ${chip}`}>{stage}</span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-outline"
                          style={{ padding: '5px 12px', fontSize: '0.78rem' }}
                          onClick={() =>
                            setLeads((prev) =>
                              prev.map((row) =>
                                row.id === lead.id
                                  ? { ...row, stageIdx: (row.stageIdx + 1) % CRM_STAGES.length }
                                  : row
                              )
                            )
                          }
                        >
                          Advance Stage →
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 4: ERP */}
      {activeView === 'erp' && (
        <div className="demo-workspace">
          <div className="demo-bar">
            <div>
              <span className="sample-tag">Sample Data · Interactive ERP</span>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginTop: '6px' }}>
                Multi-Branch ERP Command Center Preview
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {[
                { id: 'all' as ErpBranch, label: 'All Sample Branches' },
                { id: 'ngl' as ErpBranch, label: 'Nagercoil Main (Sample)' },
                { id: 'mar' as ErpBranch, label: 'Marthandam Outlet (Sample)' }
              ].map((b) => (
                <button
                  key={b.id}
                  type="button"
                  className={`industry-pill${erpBranch === b.id ? ' active' : ''}`}
                  onClick={() => setErpBranch(b.id)}
                >
                  {b.label}
                </button>
              ))}
              <button
                type="button"
                className="btn btn-dark"
                onClick={() =>
                  openQuoteModal({
                    subject: 'Request Demo: ERP Platform',
                    service: 'ERP System'
                  })
                }
              >
                Request ERP Demo
              </button>
            </div>
          </div>

          <div className="why-grid" style={{ marginBottom: '20px' }}>
            <div className="demo-panel-box">
              <span className="sample-tag">Sample Sales</span>
              <div style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '8px' }}>{erpCurrent.sales}</div>
              <span style={{ fontSize: '0.82rem', color: 'var(--slate-600)' }}>Daily Billing Summary</span>
            </div>
            <div className="demo-panel-box">
              <span className="sample-tag">Sample Purchase</span>
              <div style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '8px' }}>{erpCurrent.orders}</div>
              <span style={{ fontSize: '0.82rem', color: 'var(--slate-600)' }}>Active Supplier Orders</span>
            </div>
            <div className="demo-panel-box">
              <span className="sample-tag">Sample Staff</span>
              <div style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '8px' }}>{erpCurrent.staff}</div>
              <span style={{ fontSize: '0.82rem', color: 'var(--slate-600)' }}>Checked-in Employees</span>
            </div>
          </div>

          <div className="demo-panel-box">
            <strong style={{ display: 'block', marginBottom: '8px' }}>Branch Operations Note (Sample Preview):</strong>
            <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)' }}>{erpCurrent.note}</p>
          </div>
        </div>
      )}
    </>
  );
}
